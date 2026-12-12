// Site-wide JSON-LD entities. Defined once (rendered in the root layout) and
// referenced from every page by @id, so the business is one entity, not many.
// Rules: matches visible content; no review/aggregateRating (self-serving);
// no prices. Opening hours (once confirmed) mirror his Google Business Profile.
import { SITE } from "./site";
import { AREAS } from "./areas";

export const BUSINESS_ID = `${SITE.url}/#business`;
export const WEBSITE_ID = `${SITE.url}/#website`;
export const businessRef = { "@id": BUSINESS_ID };

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE.url}/`,
        name: SITE.name,
        publisher: businessRef,
        inLanguage: "en-US",
      },
      {
        // Service-area business: no address (mobile, owner 2026-12-11).
        "@type": "Locksmith",
        "@id": BUSINESS_ID,
        name: SITE.name,
        legalName: SITE.legalName,
        url: `${SITE.url}/`,
        telephone: SITE.phone.display,
        email: SITE.email,
        logo: `${SITE.url}/brand/logo.svg`,
        image: `${SITE.url}/photos/jobs/mobile-locksmith-van-workbench.webp`,
        areaServed: AREAS.map((a) => ({ "@type": "City", name: `${a.name}, MD` })),
        ...(SITE.hours.length
          ? {
              openingHoursSpecification: SITE.hours.map((h) => ({
                "@type": "OpeningHoursSpecification",
                dayOfWeek: h.days,
                opens: h.opens,
                closes: h.closes,
              })),
            }
          : {}),
      },
    ],
  };
}

// Small helper for a page-level node that belongs to the site and business.
export function webPage(opts: { type?: string; path: string; name: string; description?: string; extra?: Record<string, unknown> }) {
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${SITE.url}${opts.path}#webpage`,
    url: `${SITE.url}${opts.path}`,
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    isPartOf: { "@id": WEBSITE_ID },
    about: businessRef,
    ...(opts.extra ?? {}),
  };
}
