import { useEffect } from 'react';
import { siteConfig } from '../config/site';

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path = '/',
  image = '/images/hero-warehouse.jpg',
}: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes(siteConfig.companyName)
      ? title
      : `${title} | ${siteConfig.companyName}`;
    const canonicalUrl = `${siteConfig.domain}${path === '/' ? '/' : path}`;
    const fullImage = image.startsWith('http') ? image : `${siteConfig.domain}${image}`;

    document.title = fullTitle;
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', fullImage);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', fullImage);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Lightweight JSON-LD Organization schema without invented details
    const scriptId = 'warda-org-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: siteConfig.companyName,
      description: `${siteConfig.tagline} Professional food storage and warehousing solutions in the United Arab Emirates.`,
      url: siteConfig.domain,
      areaServed: {
        '@type': 'Country',
        name: 'United Arab Emirates',
      },
    });
  }, [title, description, path, image]);

  return null;
}
