import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Car, Clock, ClipboardCheck, FileText, MapPin, Truck } from "lucide-react";
import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { SERVICE_COPY, HOW_IT_WORKS } from "@/data/content";
import { AREAS } from "@/data/areas";
import { JOB_PHOTOS } from "@/data/jobPhotos";
import { photo } from "@/data/photos";
import { JsonLd } from "@/components/JsonLd";
import { webPage } from "@/data/schema";
import { Reveal } from "@/components/Reveal";
import {
  CheckList,
  CtaBand,
  PhoneButton,
  ProjectCard,
  SecondaryButton,
  SectionHeading,
  ServiceCard,
} from "@/components/ui";

export const metadata: Metadata = {
  title: { absolute: "Locksmith in Montgomery County, MD | A1 Locksmith Services" },
  description:
    "Mobile locksmith for homes, cars and businesses in Silver Spring, Bethesda, Rockville, Gaithersburg and nearby. Open daily 6 AM-11 PM. Quoted first.",
  alternates: { canonical: "/" },
};

const HERO = photo("technician-drilling-apartment-door-lock");

// Only approved claims (client-rules memory): MD license #297, 10+ years, price before work,
// 30 days on labor, hours 6 AM-11 PM daily, mobile.
const STATS = [
  { value: `${SITE.yearsInBusiness}`, label: "Years in business" },
  { value: `${SERVICES.length}`, label: "Locksmith services" },
  { value: `${AREAS.length}`, label: "Communities served" },
  { value: `${SITE.laborWarrantyDays} days`, label: "On labor" },
];

const PROMISES = [
  { icon: ClipboardCheck, title: "The price before any work", body: "Tell us about the job and you hear the price first. Work starts only after you say yes." },
  { icon: BadgeCheck, title: "30 days on labor", body: "If something we did isn't right within 30 days, call us and we'll come back to fix it." },
  { icon: Clock, title: "Open every day", body: "6 AM to 11 PM, seven days a week." },
  { icon: Truck, title: "A workshop on wheels", body: "Our van carries key-cutting machines, key blanks and car key programming equipment." },
  { icon: Car, title: "Homes, cars and businesses", body: "Lockouts, rekeying, new locks, car keys and fobs, panic bars and master key systems." },
  { icon: FileText, title: "An itemized invoice", body: "Lock type, the price we quoted and what you paid, as Maryland requires." },
];

// Real job photos only (never stock) for the "our work" grid.
const SHOWCASE = [
  "french-double-door-handlesets",
  "damaged-strike-plate-mobile-home-door",
  "storefront-door-exit-device",
  "ram-key-fob-steering-wheel",
  "sentry-wall-safe-dial",
  "interchangeable-core-removed",
].map(photo);

const FEATURED = ["house-lockout", "rekeying", "car-key-replacement", "key-fob-programming", "commercial-locksmith", "door-frame-strike-repair"];

export default function HomePage() {
  return (
    <>
      {/* Hero: real job photo behind a navy gradient */}
      <section className="relative isolate overflow-hidden bg-brand-950">
        <Image
          src={HERO.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-950/95 via-brand-900/90 to-brand-900/70" />
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:py-28">
          <div className="max-w-3xl">
            <span className="eyebrow-invert">
              <MapPin className="h-3.5 w-3.5 text-accent-400" aria-hidden="true" />
              Montgomery County &amp; College Park, MD
            </span>
            <h1 className="mt-5 text-4xl leading-[1.1] font-extrabold text-white md:text-5xl lg:text-[3.4rem]">
              Mobile locksmith for homes, cars{" "}
              <span className="text-accent-400">and businesses</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-100">
              Lockouts, rekeying, new locks, car keys and fobs, and commercial hardware in Silver Spring, Bethesda,
              Rockville, Gaithersburg and nearby. Open every day, 6 AM to 11 PM. You get the price before any work starts.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PhoneButton label="Call" className="text-base" />
              <SecondaryButton href="/gallery/" invert>
                See our work
              </SecondaryButton>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-brand-100">
              {["Licensed Maryland locksmith", "Quoted before we start", `${SITE.laborWarrantyDays} days on labor`, `${SITE.yearsInBusiness} years in business`].map(
                (item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <BadgeCheck className="h-4 w-4 text-accent-400" aria-hidden="true" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <div className="border-b border-ink-200 bg-brand-50">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4 md:py-10">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-heading text-2xl font-extrabold text-brand-800 md:text-3xl">{s.value}</dd>
              <dd className="mt-1 text-[13px] font-medium text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Services */}
      <section className="section" aria-labelledby="services-heading">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <SectionHeading
              id="services-heading"
              eyebrow="What we do"
              title="Locksmith services"
              description={`${SERVICES.length} services for homes, cars and businesses. A few of the most common:`}
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.filter((s) => FEATURED.includes(s.slug)).map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.06}>
                <ServiceCard
                  slug={s.slug}
                  name={s.name}
                  summary={SERVICE_COPY[s.slug]?.cardSummary}
                  photo={JOB_PHOTOS[s.slug]?.[0]}
                />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <SecondaryButton href="/services/">All {SERVICES.length} services</SecondaryButton>
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="section bg-ink-50" aria-labelledby="promise-heading">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <SectionHeading
              id="promise-heading"
              eyebrow="Why customers call us"
              title="What you can expect"
              description="The specific things we do on every job."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROMISES.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.06}>
                <div className="h-full rounded-xl border border-ink-200 bg-white p-6 shadow-card">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent-100 text-accent-800">
                    <p.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-brand-900">{p.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-brand-gradient" aria-labelledby="process-heading">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <SectionHeading
              id="process-heading"
              invert
              eyebrow="How it works"
              title="Four steps, price first"
              description="You know what happens next at every stage."
            />
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-white/15 bg-white/5 p-6">
                <span className="font-heading text-3xl font-extrabold text-accent-400">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-brand-200">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Projects */}
      <section className="section" aria-labelledby="work-heading">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <SectionHeading
              id="work-heading"
              eyebrow="Our work"
              title="From our jobs"
              description="French door handlesets, door frame repairs, panic bars, car keys and more."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SHOWCASE.map((ph, i) => (
              <Reveal key={ph.src} delay={(i % 3) * 0.06}>
                <ProjectCard photo={ph} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <SecondaryButton href="/gallery/">See more of our work</SecondaryButton>
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="section-tight bg-ink-50" aria-labelledby="areas-heading">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              id="areas-heading"
              align="left"
              eyebrow="Where we work"
              title="Serving Montgomery County and College Park"
              description={`A mobile locksmith covering ${AREAS.length} communities. We come to you.`}
            />
            <div className="mt-7">
              <CheckList
                items={[
                  "We come to you",
                  "Licensed Maryland locksmith",
                  "Quoted before we start",
                  "30 days on labor",
                  `${SITE.yearsInBusiness} years in business`,
                ]}
              />
            </div>
            <div className="mt-8">
              <SecondaryButton href="/service-areas/">View all service areas</SecondaryButton>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {AREAS.map((a) => (
              <Link
                key={a.slug}
                href={`/service-areas/${a.slug}/`}
                className="group flex items-center gap-2 rounded-xl border border-ink-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card"
              >
                <MapPin className="h-4 w-4 text-accent-700" aria-hidden="true" />
                <span className="font-bold text-brand-900 group-hover:text-brand-500">{a.name}, MD</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />

      <JsonLd data={webPage({ path: "/", name: "Locksmith in Montgomery County, MD" })} />
    </>
  );
}
