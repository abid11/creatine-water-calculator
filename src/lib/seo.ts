export const SITE_URL = 'https://creatine-water-calculator.vercel.app';
export const SITE_NAME = 'Creatine Water Calculator';
export const CONTACT_EMAIL = 'm.huzaifa1abid@gmail.com';

export interface RouteMeta {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  robots?: string;
  jsonLd?: Record<string, unknown>[];
}

function setMetaTag(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(schemas: Record<string, unknown>[]) {
  document.head.querySelectorAll('script[data-route-schema="true"]').forEach((node) => node.remove());
  for (const schema of schemas) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-route-schema', 'true');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}

export function applyRouteMeta(meta: RouteMeta) {
  const canonicalUrl = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
  const ogType = meta.ogType ?? 'website';

  document.title = meta.title;
  setCanonical(canonicalUrl);
  setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  setMetaTag('meta[name="robots"]', 'name', 'robots', meta.robots ?? 'index, follow');

  setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
  setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);

  setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  setJsonLd(meta.jsonLd ?? []);
}
