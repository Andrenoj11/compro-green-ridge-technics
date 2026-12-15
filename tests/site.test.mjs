import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';

const origin = process.env.TEST_URL || 'http://localhost:3000';
const indexable = process.env.TEST_INDEXABLE === 'true';
const get = path => fetch(new URL(path, origin));
const paths = ['', 'about', 'services', 'insights', 'gallery', 'tools', 'certifications', 'careers', 'contact', 'privacy', 'services/testing', 'services/inspection', 'services/commissioning', 'services/management', 'insights/commissioning-from-the-start', 'insights/understanding-tab', 'insights/efficient-building-systems'];
const routes = new Set(paths.flatMap(path => ['id', 'en', 'ar', 'zh'].map(locale => `/${locale}${path ? `/${path}` : ''}`)));

test('entry redirects to the Indonesian homepage', async () => {
  const response = await fetch(origin, { redirect: 'manual' });
  assert.ok([307, 308].includes(response.status));
  assert.equal(response.headers.get('location'), '/id');
});

test('all 68 pages render meaningful, localized HTML and valid internal links', async () => {
  for (const path of routes) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    const locale = path.split('/')[1];
    assert.match(html, new RegExp(`<html[^>]*lang="${locale}"`), path);
    assert.match(html, new RegExp(`<html[^>]*dir="${locale === 'ar' ? 'rtl' : 'ltr'}"`), path);
    assert.equal((html.match(/<h1\b/g) || []).length, 1, `${path}: one h1`);
    assert.match(html, /Green Ridge Technics/, path);
    assert.match(html, /<title>[^<]+Green Ridge Technics<\/title>/, path);
    assert.match(html, /rel="canonical"/, path);
    assert.match(html, /hrefLang="id-ID"/i, path);
    assert.match(html, /hrefLang="en"/i, path);
    assert.match(html, /hrefLang="ar"/i, path);
    assert.match(html, /hrefLang="zh-CN"/i, path);
    assert.doesNotMatch(html, /href="\/(id|en|ar|zh)\/projects(?:\/|")/, path);
    assert.match(html, indexable ? /name="robots" content="index, follow"/ : /name="robots" content="noindex, nofollow"/, path);
    assert.match(html, /property="og:image"/, path);
    assert.doesNotMatch(html, /class="(?:footer-draft|footer-wordmark|about-image-note|photo-note|form-note)"/, path);
    assert.doesNotMatch(html, /Presentation version|Presentation mode|Illustrative photography|INFORMATION IN PREPARATION|coming here soon|Versi presentasi|Mode presentasi|Foto ilustrasi|INFORMASI DALAM PERSIAPAN|صور توضيحية|النسخة التعريفية|المعلومات قيد الإعداد|示意图片|展示版本|信息准备中/i, path);
    const schema = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(schema, `${path}: structured data`);
    const graph = JSON.parse(schema[1])['@graph'];
    assert.equal(graph.find(item => item['@type'] === 'WebPage').inLanguage, locale);
    const websites = graph.filter(item => item['@type'] === 'WebSite');
    assert.equal(websites.length, 1, `${path}: one site identity`);
    assert.equal(websites[0].name, 'PT Green Ridge Technics', path);
    assert.equal(websites[0].alternateName, 'Green Ridge Technics', path);
    assert.equal(new URL(websites[0].url).pathname, '/', `${path}: site identity uses the domain root`);
    assert.equal(graph.find(item => item['@type'] === 'Organization').name, 'Green Ridge Technics', path);
    assert.match(html, /property="og:site_name" content="Green Ridge Technics"/, path);
    assert.match(html, /name="application-name" content="Green Ridge Technics"/, path);
    for (const [, href] of html.matchAll(/href="(\/[^"?#]*)"/g)) {
      if (/^\/(id|en|ar|zh)(\/|$)/.test(href)) assert.ok(routes.has(href), `${path}: broken internal link ${href}`);
    }
  }
});

test('sitemap lists all four locales and robots follow the runtime indexing policy', async () => {
  const sitemapResponse = await get('/sitemap.xml');
  assert.equal(sitemapResponse.status, 200);
  const sitemap = await sitemapResponse.text();
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
  assert.deepEqual(new Set(locations), routes);
  assert.match(sitemap, /hreflang="id-ID"/);
  assert.match(sitemap, /hreflang="en"/);
  assert.match(sitemap, /hreflang="ar"/);
  assert.match(sitemap, /hreflang="zh-CN"/);
  assert.doesNotMatch(sitemap, /\/projects/);
  const robots = await (await get('/robots.txt')).text();
  if (indexable) {
    assert.match(robots, /^Allow: \/$/m);
    assert.match(robots, /^Disallow: \/api\/$/m);
    assert.doesNotMatch(robots, /^Disallow: \/$/m);
  } else assert.match(robots, /^Disallow: \/$/m);
  assert.match(robots, /Sitemap: http/);
});

test('service SEO targets the approved areas and preserves the four company-profile service groups', async () => {
  for (const path of ['', 'services', 'services/management', 'services/inspection', 'services/testing', 'services/commissioning']) {
    const html = await (await get(`/id${path ? `/${path}` : ''}`)).text();
    const description = html.match(/<meta name="description" content="([^"]+)"/)[1];
    assert.match(description, /Jabodetabek/);
    assert.match(description, /Batam/);
    assert.match(html, /name="robots"/);
    const visibleContent = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
    assert.match(visibleContent, /Jabodetabek/);
    assert.match(visibleContent, /Batam/);
    const heading = visibleContent.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1];
    if (!path) {
      assert.match(heading, /Sebelum beroperasi/);
      assert.match(visibleContent, /Jasa MEP|Jasa Inspeksi|Jasa Pengujian/);
    } else assert.match(heading, /MEP|Commissioning/);
    if (path.startsWith('services/')) {
      assert.match(visibleContent, /Proses pelaksanaan/);
      assert.match(visibleContent, /Persiapan sebelum membahas penawaran/);
      assert.match(visibleContent, /<details class="faq-item">/);
      assert.match(visibleContent, /href="\/id\/certifications"/);
    }
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    const organization = graph.find(item => item['@type'] === 'Organization');
    assert.deepEqual(organization.areaServed, ['Jabodetabek', 'Batam']);
    assert.equal(organization.address.addressLocality, 'Jakarta Selatan');
    assert.equal(organization.telephone, undefined);
    assert.equal(organization.legalName, 'PT Green Ridge Technics');
    if (path.startsWith('services/')) {
      const service = graph.find(item => item['@type'] === 'Service');
      assert.ok(service);
      assert.deepEqual(service.areaServed, ['Jabodetabek', 'Batam']);
      assert.equal(service.provider['@id'], organization['@id']);
    }
  }
});

test('unknown pages and unsupported languages return 404', async () => {
  for (const path of ['/id/not-a-page', '/en/services/not-a-service', '/fr', '/id/projects/data-center/extra']) {
    const response = await get(path);
    assert.equal(response.status, 404, path);
  }
});

test('image assets and accurate contact form instructions are available', async () => {
  for (const path of ['/icon.png', '/icon.svg', '/images/logo-grt.svg', '/images/profile-about.png', '/og.png', '/images/data-center.jpg', '/images/building.jpg', '/images/engineering.jpg', '/images/industrial.jpg']) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('content-type'), /^image\//, path);
  }
  const contact = await (await get('/en/contact')).text();
  assert.match(contact, /does not send a message/);
  const certificates = await (await get('/en/certifications')).text();
  assert.match(certificates, /Quality and professional standards/);
  assert.match(certificates, /Discuss the documentation and competency requirements/);
  assert.match(certificates, /<h1>Quality &amp; Competency for MEP Services<\/h1>/);
  assert.match(certificates, /Company documents/);
  assert.match(certificates, /Personnel competency/);
  assert.match(certificates, /Test traceability/);
  const graph = JSON.parse(certificates.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  assert.equal(graph.find(item => item['@type'] === 'Organization').hasCredential, undefined);
  assert.doesNotMatch(certificates, /will be shown after|does not currently claim any certification/);
});


test('all language JSON files have complete matching keys', async () => {
  const languages = ['id', 'en', 'ar', 'zh'];
  const catalogs = await Promise.all(languages.map(async locale => JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), 'utf8'))));
  const keys = Object.keys(catalogs[1]).sort();
  for (const [i, catalog] of catalogs.entries()) {
    assert.deepEqual(Object.keys(catalog).sort(), keys, languages[i]);
    for (const [key, value] of Object.entries(catalog)) assert.ok(typeof value === 'string' && value.trim(), `${languages[i]}: ${key}`);
  }
  assert.match(catalogs[2]['content.pt_green_ridge_technics_is_a_company'], /[\u0600-\u06ff]/);
  assert.match(catalogs[3]['content.pt_green_ridge_technics_is_a_company'], /[\u4e00-\u9fff]/);
});

test('animation enhancement preserves visible server content and native controls', async () => {
  for (const path of ['/id', '/en/services/testing', '/ar/certifications', '/zh/privacy']) {
    const html = (await (await get(path)).text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/);
    assert.ok(heading, path);
    assert.doesNotMatch(heading[0], /opacity:\s*0(?:;|"|\s)|visibility:\s*hidden|display:\s*none/, path);
    const menu = html.match(/<dialog\b[^>]*class="mobile-menu"[^>]*>/)[0];
    assert.doesNotMatch(menu, /\sopen(?:[\s=>])/, path);
  }
  const gallery = (await (await get('/id/gallery')).text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
  const photos = [...gallery.matchAll(/<button\b[^>]*class="gallery-item"[^>]*>/g)];
  assert.equal(photos.length, 4);
  for (const [photo] of photos) assert.doesNotMatch(photo, /opacity:\s*0(?:;|"|\s)|visibility:\s*hidden|display:\s*none/);
  assert.match(gallery, /aria-label="Foto sebelumnya"/);
  assert.match(gallery, /aria-label="Foto berikutnya"/);
  assert.doesNotMatch(gallery.match(/<dialog\b[^>]*class="lightbox"[^>]*>/)[0], /\sopen(?:[\s=>])/);
});

test('contact sending stays disabled without production configuration and never claims delivery', async () => {
  const response = await fetch(new URL('/api/contact', origin), {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}',
  });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { ok: false, code: 'unavailable' });
  const html = await (await get('/en/contact')).text();
  assert.doesNotMatch(html, /challenges\.cloudflare\.com|private-secret/);
});

test('production image optimizer serves local images and rejects remote URLs', async () => {
  const image = await get('/_next/image?url=%2Fimages%2Fdata-center.jpg&w=640&q=75');
  assert.equal(image.status, 200);
  assert.match(image.headers.get('content-type'), /^image\//);
  assert.ok((await image.arrayBuffer()).byteLength > 0);
  const blocked = await get('/_next/image?url=https%3A%2F%2Fexample.com%2Fimage.jpg&w=640&q=75');
  assert.equal(blocked.status, 400);
});

test('about page includes the company profile, four missions, and director statement', async () => {
  const html = await (await get('/en/about')).text();
  for (const phrase of ['Mechanical, Electrical, and Plumbing (MEP)', 'Muhammad Zikri Pratama', 'Creating meaningful value.', 'To become a professional, reliable, and trusted company', 'Delivering the Best and Most Trusted Services', 'Developing and Empowering High-Quality Human Resources', 'Creating Broad Employment Opportunities', 'Upholding a Strong Commitment']) assert.ok(html.includes(phrase), phrase);
  assert.doesNotMatch(html, /OUR DRAFT VISION|initial presentation concept/);
});

test('careers page lists the open positions with an apply link and JobPosting data in every locale', async () => {
  for (const locale of ['id', 'en', 'ar', 'zh']) {
    const html = await (await get(`/${locale}/careers`)).text();
    for (const phrase of ['Proposal Engineer', 'Junior Commissioning Engineer', 'id="proposal-engineer"', 'id="junior-commissioning-engineer"']) assert.ok(html.includes(phrase), `${locale}: ${phrase}`);
    // Each job card carries its own apply link.
    for (const slug of ['proposal-engineer', 'junior-commissioning-engineer']) {
      const card = html.match(new RegExp(`<article[^>]*id="${slug}"[\\s\\S]*?</article>`))?.[0] ?? '';
      assert.ok(card.includes('href="https://bit.ly/KandidatJuniorComissioningEngineer_ProposalEngineer"'), `${locale} ${slug}: apply link`);
    }
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'];
    const postings = graph.filter(item => item['@type'] === 'JobPosting');
    assert.deepEqual(postings.map(item => item.title), ['Proposal Engineer', 'Junior Commissioning Engineer'], locale);
    for (const posting of postings) for (const field of ['description', 'datePosted', 'validThrough', 'hiringOrganization', 'jobLocation']) assert.ok(posting[field], `${locale} ${posting.title}: ${field}`);
  }
});

test('the service catalog matches all four Services groups in the PDF', async () => {
  const expected = { management: ['Management Services', 'Project Management Handling', 'MEP Assessment'], inspection: ['Inspection Services', 'Welding Inspection', 'Equipment Fire Inspection'], testing: ['System Test Services', 'Pressure Test for Piping System', 'Indoor Air Quality', 'Testing, Adjusting and Balancing', 'Breaker Test', 'Room Integrity Test', 'Duct Air Leakage Pressure Test', 'Transmitter Verification'], commissioning: ['Commissioning Services', 'Commissioning for Mechanical System', 'Commissioning for Plumbing System', 'Commissioning for BMS System'] };
  for (const [slug, phrases] of Object.entries(expected)) {
    const html = await (await get(`/en/services/${slug}`)).text();
    for (const phrase of phrases) assert.ok(html.includes(phrase), `${slug}: ${phrase}`);
  }
  assert.equal((await get('/en/services/energy-efficiency')).status, 404);
});

test('projects and project details are temporarily unavailable in every locale', async () => {
  for (const locale of ['id', 'en', 'ar', 'zh']) {
    for (const path of ['projects', 'projects/data-center', 'projects/commercial-building', 'projects/industrial-facility']) assert.equal((await get(`/${locale}/${path}`)).status, 404, `${locale}/${path}`);
  }
});

test('the new logo is a transparent SVG containing actual vector paths', async () => {
  const svg = await (await get('/images/logo-grt.svg')).text();
  assert.match(svg, /<svg[^>]*viewBox=/);
  assert.match(svg, /<path\b/);
  assert.doesNotMatch(svg, /<image\b|<rect\b|data:image|<script\b/);
});
