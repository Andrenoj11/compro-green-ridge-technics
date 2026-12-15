// Site content comes from the Green Ridge CMS (Go API) when CMS_API_URL is set.
// The response is cached under the "cms" tag; the CMS calls /api/revalidate after
// every publish. When the CMS is unset or unreachable, the last good response
// is used, and before any response the bundled content in lib/content.ts.
import { cache } from "react";
import * as base from "./content";
import { locales, type Localized } from "./i18n";

export type Service = {
  slug: string; number: string; icon: string;
  name: Localized; heading: Localized; tagline: Localized; description: Localized; seoDescription: Localized;
  image: string; scope: Localized[]; deliverable: Localized;
  guide: Record<"overview" | "when" | "process" | "outputs" | "prepare" | "question" | "answer", Localized>;
};
export type Article = { slug: string; title: Localized; excerpt: Localized; category: Localized; image: string; read: number; paragraphs: Localized[] };
export type Job = {
  slug: string; title: string; summary: Localized; experience: Localized; monthsOfExperience: number;
  tags: Localized[]; responsibilities: Localized[]; qualifications: Localized[]; advantages: Localized[];
};
export type PageInfo = { eyebrow: Localized; title: Localized; description: Localized; seoTitle?: Localized; seoDescription?: Localized };
export type GalleryPhoto = { image: string; title: Localized; category: string };
export type EquipmentItem = { icon: string; name: Localized; detail: Localized; examples: Localized };

export type SiteContent = {
  company: { name: string; legalName: string; email: string; phone: string; address: Localized; serviceAreas: string[] };
  profile: typeof base.profile & { image: string };
  home: { heroImage: string; faq: { question: Localized; answer: Localized }[] };
  services: Service[];
  articles: Article[];
  careers: { applyUrl: string; datePosted: string; validThrough: string; jobs: Job[] };
  gallery: GalleryPhoto[];
  equipment: EquipmentItem[];
  /** Hero text per page key (about, services, …) and SEO for "home". */
  pages: Record<string, PageInfo>;
  /** Alt text by image URL. */
  alt: Record<string, Localized>;
  /** Every routable path, e.g. "", "about", "services/testing". */
  paths: string[];
  source: "cms" | "bundled";
};

const emptyLocalized = (): Localized => Object.fromEntries(locales.map(l => [l, ""])) as Localized;

function withPaths(c: Omit<SiteContent, "paths">): SiteContent {
  const pages = Object.keys(base.pageInfo).filter(p => p !== "projects");
  return { ...c, paths: ["", ...pages, ...c.services.map(s => `services/${s.slug}`), ...c.articles.map(a => `insights/${a.slug}`)] };
}

const bundled: SiteContent = withPaths({
  source: "bundled",
  company: { ...base.company, legalName: "PT Green Ridge Technics" },
  profile: { ...base.profile, image: base.profileImage },
  home: { heroImage: base.heroImage, faq: base.faq },
  services: base.services.map(s => ({ ...s, seoDescription: base.seoText.service(s.slug).description })),
  articles: base.articles,
  careers: base.careers,
  gallery: base.gallery,
  equipment: base.equipment,
  pages: {
    ...base.pageInfo,
    home: { eyebrow: emptyLocalized(), title: base.seoText.home.title, description: base.seoText.home.description, seoTitle: base.seoText.home.title, seoDescription: base.seoText.home.description },
    services: { ...base.pageInfo.services, title: base.seoText.services.title, description: base.seoText.services.description },
  },
  alt: base.imageAlt,
});

type Bundle = {
  singletons: Record<string, Record<string, unknown> | undefined>;
  collections: Record<string, Record<string, unknown>[] | undefined>;
  media: Record<string, { alt: Localized }>;
};

/** Maps the CMS bundle to the site's content shape, keeping bundled sections the CMS has not published. */
function fromBundle(b: Bundle): SiteContent {
  const s = b.singletons ?? {};
  const c = b.collections ?? {};
  const list = <T,>(key: string, fallback: T[]): T[] => (Array.isArray(c[key]) ? (c[key] as T[]) : fallback);
  const careers = s.careers as Omit<SiteContent["careers"], "jobs"> | undefined;
  const pages = s.pages as Record<string, PageInfo> | undefined;
  const alt: Record<string, Localized> = { ...bundled.alt };
  for (const [url, m] of Object.entries(b.media ?? {})) alt[url] = m.alt;
  return withPaths({
    source: "cms",
    company: (s.company as SiteContent["company"]) ?? bundled.company,
    profile: s.profile ? { ...bundled.profile, ...(s.profile as SiteContent["profile"]), image: (s.profile.image as string) || bundled.profile.image } : bundled.profile,
    home: (s.home as SiteContent["home"]) ?? bundled.home,
    services: list("services", bundled.services),
    articles: list("articles", bundled.articles),
    careers: { ...(careers ?? bundled.careers), jobs: list("jobs", bundled.careers.jobs) },
    gallery: list("gallery", bundled.gallery),
    equipment: list("equipment", bundled.equipment),
    pages: pages ? { ...bundled.pages, ...pages } : bundled.pages,
    alt,
  });
}

let lastGood: SiteContent | null = null;

export const getContent = cache(async (): Promise<SiteContent> => {
  const api = process.env.CMS_API_URL?.replace(/\/$/, "");
  if (!api) return bundled;
  try {
    const res = await fetch(`${api}/api/public/content`, {
      cache: "force-cache",
      next: { tags: ["cms"], revalidate: 900 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`CMS responded ${res.status}`);
    lastGood = fromBundle(await res.json());
    return lastGood;
  } catch (error) {
    console.error("[cms] using", lastGood ? "last good content" : "bundled content", "—", error instanceof Error ? error.message : error);
    return lastGood ?? bundled;
  }
});

/** Title and description of a route, for metadata and structured data. */
export function routeInfo(content: SiteContent, path: string): { title: Localized; description: Localized } | null {
  if (!content.paths.includes(path)) return null;
  const has = (v?: Localized) => !!v && Object.values(v).some(Boolean);
  const page = content.pages[path || "home"];
  if (page) return { title: has(page.seoTitle) ? page.seoTitle! : page.title, description: has(page.seoDescription) ? page.seoDescription! : page.description };
  const [section, slug] = path.split("/");
  if (section === "services") {
    const s = content.services.find(x => x.slug === slug);
    if (s) return { title: has(s.heading) ? s.heading : s.name, description: has(s.seoDescription) ? s.seoDescription : s.description };
  }
  if (section === "insights") {
    const a = content.articles.find(x => x.slug === slug);
    if (a) return { title: a.title, description: a.excerpt };
  }
  return null;
}

export const altFor = (content: SiteContent, src: string): Localized | undefined => content.alt[src];
