import type { Metadata } from "next";
import { webPage } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import { SERVICES, type ServiceGroup } from "@/data/services";
import { SERVICE_COPY } from "@/data/content";
import { JOB_PHOTOS } from "@/data/jobPhotos";
import { photo } from "@/data/photos";
import { CtaBand, PageHero, PhoneButton, ServiceCard } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: { absolute: "Locksmith Services | Montgomery County, MD" },
  description:
    "Home, car and business locksmith services in Montgomery County and College Park, MD: lockouts, rekeying, locks, car keys, fobs and panic bars.",
  alternates: { canonical: "/services/" },
};

const GROUPS: { group: ServiceGroup; title: string; intro: string }[] = [
  { group: "Residential", title: "Home locksmith services", intro: "Houses, townhomes, condos and apartments." },
  { group: "Automotive", title: "Car locksmith services", intro: "Cars, trucks, vans and SUVs, at your vehicle." },
  { group: "Commercial", title: "Business locksmith services", intro: "Offices, storefronts and buildings." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", href: "/services/" }]}
        eyebrow="Montgomery County & College Park"
        title="Locksmith services"
        description={`${SERVICES.length} services for homes, cars and businesses, from a mobile workshop. Pick one to see what's included.`}
        photo={photo("technician-replacing-apartment-lock")}
      >
        <div className="mt-7">
          <PhoneButton label="Call for a quote" />
        </div>
      </PageHero>

      {GROUPS.map((g) => (
        <section key={g.group} className="section-tight" aria-labelledby={`${g.group}-h`}>
          <div className="mx-auto max-w-6xl px-4">
            <h2 id={`${g.group}-h`} className="text-3xl font-bold text-brand-900">
              {g.title}
            </h2>
            <p className="mt-2 text-muted">{g.intro}</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.filter((s) => s.group === g.group).map((s, i) => (
                <Reveal key={s.slug} delay={(i % 3) * 0.06}>
                  <ServiceCard slug={s.slug} name={s.name} summary={SERVICE_COPY[s.slug]?.cardSummary} photo={JOB_PHOTOS[s.slug]?.[0]} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CtaBand />
      <JsonLd data={webPage({ type: "CollectionPage", path: "/services/", name: "Locksmith Services" })} />
    </>
  );
}
