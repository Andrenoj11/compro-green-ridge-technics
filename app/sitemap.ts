import type { MetadataRoute } from "next";
import { url } from "@/lib/content";
import { getContent } from "@/lib/cms";
import { locales, languageTags } from "@/lib/i18n";
import { siteOrigin } from "@/lib/seo";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await siteOrigin();
  const { paths } = await getContent();
  return paths.flatMap(path => locales.map(locale => ({ url: `${origin}${url(locale,path)}`, changeFrequency: "monthly" as const, priority: path ? .7 : 1, alternates: { languages: Object.fromEntries(locales.map(language => [languageTags[language], `${origin}${url(language,path)}`])) } })));
}
