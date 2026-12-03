import { PAGE_PATHS, ROUTE_ALIASES } from '../src/routes';
import { NOT_FOUND_TITLE, PRIVATE_PAGE_TITLES, PUBLIC_PAGES, SITE_NAME } from '../src/pageMetadata';
import type { ActiveTab } from '../src/types';

const DEFAULT_ORIGIN = 'https://dienlanhcongthuong.work.gd';

export function siteOrigin() {
  const url = new URL(process.env.SITE_URL?.trim() || DEFAULT_ORIGIN);
  if (!['http:', 'https:'].includes(url.protocol) || url.pathname !== '/' ||
      url.search || url.hash || url.username || url.password) {
    throw new Error('SITE_URL phải là địa chỉ gốc của website, ví dụ https://example.com');
  }
  return url.origin;
}

const publicTabs = Object.keys(PUBLIC_PAGES) as ActiveTab[];
const privateTabs = Object.keys(PRIVATE_PAGE_TITLES) as ActiveTab[];

export function htmlFile(tab: ActiveTab) {
  return tab === 'home' ? 'index.html' : `_pages${PAGE_PATHS[tab]}.html`;
}

export const ARTICLE_HTML = '_pages/article.html';

const escapeHtml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

export function buildSeoFiles(template: string, origin: string) {
  const markers = ['<!-- page-metadata -->', '__SITE_ORIGIN__', '<!-- site-navigation -->'];
  if (markers.some((marker) => !template.includes(marker))) {
    throw new Error('Thiếu vị trí chèn SEO trong index.html. Hãy chạy vite build trước.');
  }

  const files: Record<string, string> = {};
  const links = publicTabs.map((tab) => {
    const label = tab === 'home' ? 'Trang chủ' : PUBLIC_PAGES[tab]!.heading;
    return `<li><a href="${PAGE_PATHS[tab]}">${escapeHtml(label)}</a></li>`;
  }).join('\n');
  const nav = `<nav aria-label="Trang công khai"><ul>${links}</ul></nav>`;

  function render(tab: ActiveTab | 'article' | '404') {
    const page = tab === '404' || tab === 'article' ? undefined : PUBLIC_PAGES[tab];
    const heading = page?.heading ?? (tab === '404' ? NOT_FOUND_TITLE
      : tab === 'article' ? 'Góc kiến thức điện lạnh' : PRIVATE_PAGE_TITLES[tab] ?? NOT_FOUND_TITLE);
    const title = escapeHtml(`${heading} | ${SITE_NAME}`);
    const canonical = page ? escapeHtml(origin + PAGE_PATHS[tab as ActiveTab]) : null;
    const description = page && escapeHtml(page.description);
    const metadata = [
      `<title>${title}</title>`,
      `<meta property="og:title" content="${title}" />`,
      '<meta property="og:type" content="website" />',
      ...(description ? [
        `<meta name="description" content="${description}" />`,
        `<meta property="og:description" content="${description}" />`,
      ] : []),
      ...(canonical ? [
        `<link rel="canonical" href="${canonical}" />`,
        `<meta property="og:url" content="${canonical}" />`,
      ] : []),
      ...(canonical || tab === 'article' ? [] : ['<meta name="robots" content="noindex" />']),
    ].join('\n    ');

    let html = template
      .replace('<!-- page-metadata -->', () => metadata)
      .replace('<!-- site-navigation -->', () => nav)
      .replaceAll('__SITE_ORIGIN__', () => escapeHtml(origin));
    if (tab === 'home') return html;

    const content = `<main><h1>${escapeHtml(heading)}</h1>${description ? `<p>${description}</p>` : ''}${nav}</main>`;
    return html
      .replace(/<!-- home-data:start -->[\s\S]*?<!-- home-data:end -->/, '')
      .replace(/<!-- home-content:start -->[\s\S]*?<!-- home-content:end -->/, () => content);
  }

  for (const tab of [...publicTabs, ...privateTabs]) files[htmlFile(tab)] = render(tab);
  files[ARTICLE_HTML] = render('article');
  files['404.html'] = render('404').replace(/<script\b[^>]*type="module"[^>]*><\/script>/g, '');

  const urls = publicTabs.map((tab) => `  <url><loc>${escapeHtml(origin + PAGE_PATHS[tab])}</loc></url>`);
  files['sitemap.xml'] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
  files['robots.txt'] = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;

  files['_redirects'] = [
    ...Object.entries(ROUTE_ALIASES).map(([from, to]) => `${from}  ${to}  301!`),
    `/articles/:slug  ${PAGE_PATHS.articles}/:slug  301`,
    ...[...publicTabs, ...privateTabs]
      .filter((tab) => tab !== 'home')
      .map((tab) => `${PAGE_PATHS[tab]}  /${htmlFile(tab)}  200`),
    `${PAGE_PATHS.articles}/:slug  /${ARTICLE_HTML}  200`,
    '/*  /404.html  404',
    '',
  ].join('\n');
  return files;
}
