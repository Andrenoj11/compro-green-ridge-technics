import { t, locales, languageTags, openGraphLocales } from "./i18n";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { text, url, type Locale } from "./content";
import { getContent, routeInfo } from "./cms";

export const indexable = process.env.SITE_INDEXABLE === "true";

export async function siteOrigin() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host")?.split(",")[0].trim() || requestHeaders.get("host") || "localhost:3000";
  const protocol = host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https";
  return `${protocol}://${host}`;
}

export async function pageMetadata(locale: Locale, path: string): Promise<Metadata> {
  const info = routeInfo(await getContent(), path);
  if (!info) return { title: t(locale,"ui.not_found"), robots: { index: false, follow: false } };
  const origin = await siteOrigin();
  const title = `${text(info.title, locale).replace(/\n/g, " ")} | Green Ridge Technics`;
  const description = text(info.description, locale);
  return {
    metadataBase: new URL(origin), title, description,
    applicationName: "Green Ridge Technics",
    alternates: { canonical: url(locale, path), languages: { ...Object.fromEntries(locales.map(language=>[languageTags[language],url(language,path)])), "x-default":url("id",path) } },
    robots: { index: indexable, follow: indexable },
    openGraph: { type: "website", siteName: "Green Ridge Technics", title, description, locale: openGraphLocales[locale], alternateLocale: locales.filter(language=>language!==locale).map(language=>openGraphLocales[language]), url: `${origin}${url(locale, path)}`, images: [{ url: `${origin}/og.png`, width: 1736, height: 906, alt: "Green Ridge Technics — Engineered for confidence." }] },
    twitter: { card: "summary_large_image", title, description, images: [`${origin}/og.png`] },
    icons: { icon: [{url:"/icon.svg",type:"image/svg+xml"},{url:"/icon.png",type:"image/png"}], apple: "/icon.png" },
  };
}
