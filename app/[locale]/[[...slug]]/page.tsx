import { notFound } from "next/navigation";
import { HomePage } from "@/components/home";
import { ContentPage, ServiceDetail, ArticleDetail } from "@/components/pages";
import { isLocale, locales, t, text, url, type Locale, type Localized } from "@/lib/content";
import { getContent, routeInfo, type SiteContent } from "@/lib/cms";
import { pageMetadata, siteOrigin } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug?: string[] }> };

const postalAddress = { "@type": "PostalAddress", streetAddress: "Jl. Bintaro Raya Selatan No. 8, RT 012/RW 10, Kebayoran Lama Utara, Kebayoran Lama", addressLocality: "Jakarta Selatan", addressRegion: "DKI Jakarta", postalCode: "12240", addressCountry: "ID" };
const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function jobPostings(locale: Locale, origin: string, { careers, company }: SiteContent) {
  const list = (items: Localized[]) => `<ul>${items.map(item => `<li>${escapeHtml(text(item, locale))}</li>`).join("")}</ul>`;
  return careers.jobs.map(job => ({
    "@type": "JobPosting",
    "@id": `${origin}${url(locale, "careers")}#${job.slug}`,
    url: `${origin}${url(locale, "careers")}#${job.slug}`,
    title: job.title,
    description: `<p>${escapeHtml(text(job.summary, locale))}</p><p><strong>${escapeHtml(t(locale, "careers.responsibilities"))}</strong></p>${list(job.responsibilities)}<p><strong>${escapeHtml(t(locale, "careers.qualifications"))}</strong></p>${list(job.qualifications)}<p><strong>${escapeHtml(t(locale, "careers.added_advantages"))}</strong></p>${list(job.advantages)}`,
    identifier: { "@type": "PropertyValue", name: company.legalName, value: job.slug },
    datePosted: careers.datePosted,
    validThrough: `${careers.validThrough}T23:59:59+07:00`,
    hiringOrganization: { "@type": "Organization", name: company.legalName, sameAs: origin, logo: `${origin}/images/logo-grt.svg` },
    jobLocation: { "@type": "Place", address: postalAddress },
    educationRequirements: [{ "@type": "EducationalOccupationalCredential", credentialCategory: "associate degree" }, { "@type": "EducationalOccupationalCredential", credentialCategory: "bachelor degree" }],
    experienceRequirements: job.monthsOfExperience ? { "@type": "OccupationalExperienceRequirements", monthsOfExperience: job.monthsOfExperience } : "no requirements",
    directApply: false,
    inLanguage: locale,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug = [] } = await params;
  if (!isLocale(locale) || !(await getContent()).paths.includes(slug.join("/"))) notFound();
  return pageMetadata(locale, slug.join("/"));
}

export default async function Page({ params }: Props) {
  const { locale, slug = [] } = await params;
  const path = slug.join("/");
  const content = await getContent();
  if (!isLocale(locale) || !content.paths.includes(path)) notFound();
  const { company, services } = content;
  const info = routeInfo(content, path)!;
  const origin = await siteOrigin();
  const service = path.startsWith("services/") ? services.find(item => item.slug === slug[1]) : undefined;
  const structuredData = {
    "@context": "https://schema.org", "@graph": [
      { "@type": "Organization", "@id": `${origin}/#organization`, name: company.name, legalName: company.legalName, url: origin, logo: `${origin}/images/logo-grt.svg`, email: company.email, ...(company.phone ? { telephone: company.phone } : {}), areaServed: company.serviceAreas,
        address: postalAddress },
      { "@type": "WebSite", "@id": `${origin}/#website`, name: company.legalName, alternateName: company.name, url: origin, inLanguage: [...locales], publisher: { "@id": `${origin}/#organization` } },
      { "@type": "WebPage", name: text(info.title, locale).replace(/\n/g, " "), description: text(info.description, locale), url: `${origin}${url(locale, path)}`, inLanguage: locale, isPartOf: { "@id": `${origin}/#website` } },
      ...(service ? [{ "@type": "Service", "@id": `${origin}${url(locale, path)}#service`, name: text(service.name, locale), description: text(info.description, locale), serviceType: text(service.name, locale), areaServed: company.serviceAreas, provider: { "@id": `${origin}/#organization` }, url: `${origin}${url(locale, path)}` }] : []),
      ...(path === "careers" ? jobPostings(locale, origin, content) : []),
      ...(path ? [{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t(locale,"content.home"), item: `${origin}${url(locale)}` }, { "@type": "ListItem", position: 2, name: text(info.title, locale).replace(/\n/g, " "), item: `${origin}${url(locale, path)}` }] }] : []),
    ],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />{!path ? <HomePage locale={locale} /> : slug.length === 1 ? <ContentPage locale={locale} path={path} /> : slug[0] === "services" ? <ServiceDetail locale={locale} slug={slug[1]} /> : <ArticleDetail locale={locale} slug={slug[1]} />}</>;
}
