import { SITE_NAME } from '../pageMetadata';

export function setPageMetadata(heading: string, description: string, path: string | null, noindex = false) {
  const head = document.head;
  const title = `${heading} | ${SITE_NAME}`;
  const origin = head.querySelector<HTMLMetaElement>('meta[name="site-origin"]')?.content;
  const canonical = path && new URL(path, origin?.startsWith('http') ? origin : location.origin).href;
  document.title = title;

  function setMeta(attribute: 'name' | 'property', key: string, value: string | null) {
    const existing = head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
    if (!value) {
      existing?.remove();
      return;
    }

    const meta = existing ?? document.createElement('meta');
    meta.setAttribute(attribute, key);
    meta.content = value;
    if (!existing) head.append(meta);
  }

  const existingCanonical = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    const link = existingCanonical ?? document.createElement('link');
    link.rel = 'canonical';
    link.href = canonical;
    if (!existingCanonical) head.append(link);
  } else {
    existingCanonical?.remove();
  }

  setMeta('name', 'description', description);
  setMeta('name', 'robots', noindex ? 'noindex' : null);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:url', canonical);
}
