import { useEffect } from 'react';
import { FaqItem, PagePath, ROUTE_SEO, SERVICES, SITE } from '../data/siteData';

interface SeoHeadProps {
  path: PagePath;
  faqs?: FaqItem[];
}

function setMetaTag(selector: string, attribute: 'content' | 'href', value: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attribute, value);
  }
}

function injectJsonLd(id: string, data: object) {
  const existing = document.getElementById(id);
  if (existing) existing.remove();
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = id;
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

export function SeoHead({ path, faqs }: SeoHeadProps) {
  const meta = ROUTE_SEO[path];

  useEffect(() => {
    const origin = SITE.origin;
    const fullUrl = `${origin}${meta.path}`;
    const logoUrl = `${origin}/iceland-logo.jpg`;
    const businessId = `${origin}/#localbusiness`;
    const orgId = `${origin}/#organization`;
    const websiteId = `${origin}/#website`;

    document.title = meta.title;
    setMetaTag('meta[name="description"]', 'content', meta.description);
    setMetaTag('meta[property="og:title"]', 'content', meta.title);
    setMetaTag('meta[property="og:description"]', 'content', meta.description);
    setMetaTag('meta[property="og:url"]', 'content', fullUrl);
    setMetaTag('meta[property="og:image"]', 'content', logoUrl);
    setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'content', meta.description);
    setMetaTag('meta[name="twitter:image"]', 'content', logoUrl);
    setMetaTag('link[rel="canonical"]', 'href', fullUrl);

    // Unified structured data graph (zero fabricated address, ratings, prices, or hours)
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: SITE.name,
        url: `${origin}/`,
        logo: `${origin}/iceland-logo.jpg`,
        telephone: '+917042954877',
        areaServed: {
          '@type': 'City',
          name: 'Delhi',
        },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${origin}/`,
        name: SITE.name,
        inLanguage: 'en-IN',
        publisher: { '@id': orgId },
      },
      {
        '@type': 'LocalBusiness',
        '@id': businessId,
        name: SITE.name,
        url: `${origin}/`,
        image: `${origin}/iceland-logo.jpg`,
        telephone: '+917042954877',
        description:
          'Independent refrigerator repair and maintenance provider in Delhi, India covering cooling problems, compressor repair, gas filling, electrical faults, and routine upkeep for all major residential and commercial cooling units.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Delhi',
          addressRegion: 'Delhi',
          addressCountry: 'IN',
        },
        areaServed: {
          '@type': 'City',
          name: 'Delhi',
          containedInPlace: {
            '@type': 'Country',
            name: 'India',
          },
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${fullUrl}#webpage`,
        url: fullUrl,
        name: meta.title,
        description: meta.description,
        isPartOf: { '@id': websiteId },
        about: { '@id': businessId },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement:
          path === '/'
            ? [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${origin}/`,
                },
              ]
            : [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${origin}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: meta.breadcrumbLabel,
                  item: fullUrl,
                },
              ],
      },
    ];

    if (path === '/refrigerator-repair-services/') {
      SERVICES.forEach((service) => {
        graph.push({
          '@type': 'Service',
          name: service.title,
          description: service.summary,
          serviceType: service.title,
          provider: { '@id': businessId },
          areaServed: {
            '@type': 'City',
            name: 'Delhi',
          },
          url: `${fullUrl}#${service.id}`,
        });
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    injectJsonLd('dynamic-seo-graph', {
      '@context': 'https://schema.org',
      '@graph': graph,
    });

    // Remove static fallback schemas once dynamic graph mounts to prevent duplicate entities
    const baseScript = document.getElementById('base-local-business-schema');
    if (baseScript) {
      baseScript.remove();
    }
    const staticBreadcrumb = document.getElementById('static-breadcrumb-schema');
    if (staticBreadcrumb) {
      staticBreadcrumb.remove();
    }
  }, [path, meta, faqs]);

  return null;
}
