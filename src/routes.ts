import type { ActiveTab } from './types';

export const PAGE_PATHS: Record<ActiveTab, string> = {
  home: '/',
  pricing: '/bang-gia',
  supplies: '/bang-gia-vat-tu',
  articles: '/goc-kien-thuc',
  booking: '/dat-lich',
  purchasing: '/thu-mua',
  history: '/lich-su',
  account: '/tai-khoan',
  reviews: '/danh-gia',
  auth: '/dang-nhap',
  onboarding: '/onboarding',
  admin: '/admin',
};

export const ROUTE_ALIASES: Readonly<Record<string, string>> = {
  '/index.html': '/',
  '/pricing': PAGE_PATHS.pricing,
  '/supplies': PAGE_PATHS.supplies,
  '/articles': PAGE_PATHS.articles,
  '/booking': PAGE_PATHS.booking,
  '/purchasing': PAGE_PATHS.purchasing,
  '/history': PAGE_PATHS.history,
  '/account': PAGE_PATHS.account,
  '/auth': PAGE_PATHS.auth,
};

const tabsByPath = new Map(
  (Object.keys(PAGE_PATHS) as ActiveTab[]).map((tab) => [PAGE_PATHS[tab], tab])
);

export function articlePath(slug: string) {
  return `${PAGE_PATHS.articles}/${encodeURIComponent(slug)}`;
}

export function resolvePage(pathname: string) {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const lower = normalized.toLowerCase();
  const pagePath = ROUTE_ALIASES[lower] ?? lower;
  const tab = tabsByPath.get(pagePath);
  if (tab && tab !== 'reviews') return { tab, path: pagePath, slug: undefined };

  const match = /^\/(?:goc-kien-thuc|articles)\/([^/]+)$/i.exec(normalized);
  if (!match) return null;

  try {
    const slug = decodeURIComponent(match[1]);
    if (!slug || /[\\/]/.test(slug) || slug === '.' || slug === '..') return null;
    return { tab: 'articles' as const, path: articlePath(slug), slug };
  } catch {
    return null;
  }
}
