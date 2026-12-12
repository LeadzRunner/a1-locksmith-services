import type { Metadata } from "next";
import { webPage } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AREAS } from "@/data/areas";
import { AREA_PHOTOS } from "@/data/areaPhotos";
import { SERVICES } from "@/data/services";
import { photo } from "@/data/photos";
import { CtaBand, PageHero, PhoneButton } from "@/components/ui";

export const metadata: Metadata = {
  title: { absolute: "Service Areas: Montgomery County & College Park, MD" },
  description:
    "Mobile locksmith in Silver Spring, Bethesda, Potomac, North Potomac, Rockville, Gaithersburg, Germantown, Wheaton, Olney and College Park, MD.",
  alternates: { canonical: "/service-areas/" },
};

// One factual note per town (research/town-facts.md: Census ACS 2020-2024).
const NOTES: Record<string, string> = {
  "silver-spring": "About 62% of homes are rented and most are in multi-unit buildings, plus a busy downtown business district.",
  bethesda: "Downtown offices, shops and condo towers around Bethesda Row and Woodmont Triangle, and older single-family streets.",
  potomac: "Mostly owner-occupied detached homes, many built from the 1950s through the 1970s.",
  "north-potomac": "Two-thirds of homes were built in the 1980s and 1990s, most owner-occupied.",
  rockville: "The county seat, with offices along Rockville Pike and about half of homes rented.",
  gaithersburg: "Office parks along I-270, planned communities like Kentlands, and many townhouses.",
  germantown: "About four in ten homes are townhouses, most built in the 1980s and 1990s.",
  "college-park": "The highest share of renters of any town we serve, next to the University of Maryland.",
  wheaton: "The oldest homes of the towns we serve: the median house was built in 1960.",
  olney: "Nearly nine in ten homes are owner-occupied, mostly detached houses and townhouses.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Service Areas", href: "/service-areas/" }]}
        eyebrow="Montgomery County & College Park"
        title="Where we work"
        description="A1 Locksmith Services is a mobile locksmith. We come to your home, business or car in these 10 communities in Montgomery County and in College Park."
        photo={photo("locksmith-van-side-door-open")}
      >
        <div className="mt-7">
          <PhoneButton label="Call for a quote" />
        </div>
      </PageHero>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <ul className="grid gap-4 sm:grid-cols-2">
          {AREAS.map((a) => (
            <li key={a.slug} id={a.slug} className="scroll-mt-24">
              <Link
                href={`/service-areas/${a.slug}/`}
                className="group block h-full rounded-xl border border-ink-200 bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift"
              >
                <h2 className="text-xl font-bold text-brand-900 group-hover:text-brand-500">{a.name}, MD</h2>
                <p className="mt-1 text-sm text-muted">
                  {a.county} · ZIP {a.zips.join(", ")}
                </p>
                <p className="mt-3">{NOTES[a.slug]}</p>
                {AREA_PHOTOS[a.slug]?.length > 0 && (
                  <ul className="mt-4 grid grid-cols-3 gap-2">
                    {AREA_PHOTOS[a.slug].map((ph) => (
                      <li key={ph.src}>
                        <Image
                          src={ph.src}
                          alt=""
                          width={ph.width}
                          height={ph.height}
                          sizes="(min-width: 640px) 160px, 30vw"
                          className="aspect-square w-full rounded-lg object-cover"
                        />
                      </li>
                    ))}
                  </ul>
                )}
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-brand-500">
                  Locksmith in {a.name}
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <section aria-labelledby="svc-heading" className="mt-12">
          <h2 id="svc-heading" className="text-2xl font-bold text-brand-900">Services in every area</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className="inline-block rounded-full border border-slate-300 px-4 py-2 hover:border-brand-500">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <CtaBand />
      <JsonLd data={webPage({ type: "CollectionPage", path: "/service-areas/", name: "Service Areas: Montgomery County & College Park, MD" })} />
    </>
  );
}
