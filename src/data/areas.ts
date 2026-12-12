// Service area: the 10 towns the owner listed (2026-12-11). ZIPs = standard USPS
// ZIPs whose default or accepted city is the town; PO-box, single-organization
// and wrong-town ZIPs removed (research/zip-verification.md).

export type Area = {
  slug: string;
  name: string;
  county: "Montgomery County" | "Prince George's County";
  zips: string[];
};

export const AREAS: Area[] = [
  { slug: "silver-spring", name: "Silver Spring", county: "Montgomery County", zips: ["20901", "20902", "20903", "20910", "20912"] },
  { slug: "bethesda", name: "Bethesda", county: "Montgomery County", zips: ["20814", "20815", "20816", "20817"] },
  { slug: "potomac", name: "Potomac", county: "Montgomery County", zips: ["20854"] },
  { slug: "north-potomac", name: "North Potomac", county: "Montgomery County", zips: ["20878"] },
  { slug: "rockville", name: "Rockville", county: "Montgomery County", zips: ["20850", "20851", "20852", "20853"] },
  { slug: "gaithersburg", name: "Gaithersburg", county: "Montgomery County", zips: ["20877", "20878", "20879"] },
  { slug: "germantown", name: "Germantown", county: "Montgomery County", zips: ["20874", "20876"] },
  { slug: "college-park", name: "College Park", county: "Prince George's County", zips: ["20740"] },
  { slug: "wheaton", name: "Wheaton", county: "Montgomery County", zips: ["20902"] },
  { slug: "olney", name: "Olney", county: "Montgomery County", zips: ["20832"] },
];

export function getArea(slug: string) {
  return AREAS.find((a) => a.slug === slug);
}
