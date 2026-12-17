import { useEffect } from 'react';
import { business } from '../config/business';
import { env } from '../config/env';
import { visibleProducts, isOrderable } from '../catalog';

/**
 * Datos estructurados (schema.org). Solo se publican con datos reales:
 * sin dominio no se genera nada, sin precio no se publica la oferta,
 * y en modo demostración no se publica ningún precio.
 */
export function StructuredData() {
  useEffect(() => {
    const site = business.siteUrl;
    if (!site) return;
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Bakery',
        '@id': `${site}/#negocio`,
        name: business.brandName,
        slogan: 'Una miga bendita',
        url: site,
        logo: `${site}/brand/logo-horizontal-claro.svg`,
        image: `${site}/og-blesscrumb.jpg`,
        ...(business.city ? { address: { '@type': 'PostalAddress', addressLocality: business.city, addressCountry: 'CO' } } : {}),
        ...(business.legal.address ? { location: business.legal.address } : {}),
        ...(business.contact.phoneDisplay ? { telephone: business.contact.phoneDisplay } : {}),
        ...(business.contact.email ? { email: business.contact.email } : {}),
        sameAs: Object.values(business.socials).filter(Boolean),
        currenciesAccepted: 'COP',
      },
      ...visibleProducts().map((p) => ({
        '@type': 'Product',
        name: p.name,
        description: p.description,
        ...(p.images.length ? { image: p.images.map((i) => `${site}${i.base}-720.webp`) } : {}),
        brand: { '@type': 'Brand', name: business.brandName },
        ...(isOrderable(p) && !env.demoMode
          ? {
              offers: {
                '@type': 'Offer',
                price: p.priceCOP,
                priceCurrency: 'COP',
                availability: 'https://schema.org/InStock',
                url: `${site}/#galletas`,
                seller: { '@id': `${site}/#negocio` },
              },
            }
          : {}),
      })),
    ];
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
    document.head.appendChild(s);
    return () => s.remove();
  }, []);
  return null;
}
