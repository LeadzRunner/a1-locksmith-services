import type { Metadata } from "next";
import { webPage } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { JOB_PHOTOS } from "@/data/jobPhotos";
import { photo } from "@/data/photos";
import { CtaBand, PageHero, PhoneButton } from "@/components/ui";

// "Our work": the client's own job photos only (Google Business Profile). Stock never appears here.
export const metadata: Metadata = {
  title: { absolute: "Our Work: Job Photos | A1 Locksmith Services" },
  description:
    "Photos from A1 Locksmith Services jobs: lock changes, door frame repairs, French door handlesets, panic bars, car keys and our mobile workshop.",
  alternates: { canonical: "/gallery/" },
};

const REAL = Object.fromEntries(Object.entries(JOB_PHOTOS).map(([k, v]) => [k, v.filter((p) => !p.stock)]));
const GROUPS = SERVICES.filter((s) => REAL[s.slug]?.length).map((s) => ({ id: s.slug, title: s.name, href: `/services/${s.slug}/` }));

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Our Work", href: "/gallery/" }]}
        eyebrow="Real jobs, real photos"
        title="Our work"
        description="Photos from our jobs and our mobile workshop. Pick a category to jump to it."
        photo={photo("french-double-door-handlesets")}
      >
        <div className="mt-7">
          <PhoneButton label="Call" />
        </div>
      </PageHero>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <nav aria-label="Photo categories" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {GROUPS.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="inline-block rounded-full border border-slate-300 px-4 py-2 text-sm hover:border-brand-500">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {GROUPS.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="mt-14 scroll-mt-24">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id={`${g.id}-h`} className="text-2xl font-bold text-brand-900">
                {g.title}
              </h2>
              <Link href={g.href} className="font-semibold text-brand-500 underline">
                About this service
              </Link>
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {REAL[g.id].map((ph) => (
                <li key={ph.src}>
                  <figure>
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      width={ph.width}
                      height={ph.height}
                      sizes="(min-width: 1024px) 270px, (min-width: 640px) 33vw, 50vw"
                      className="aspect-square w-full rounded-xl object-cover"
                    />
                    <figcaption className="mt-1.5 text-sm text-muted">{ph.alt}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <CtaBand />
      <JsonLd data={webPage({ type: "CollectionPage", path: "/gallery/", name: "Our Work: Job Photos" })} />
    </>
  );
}
