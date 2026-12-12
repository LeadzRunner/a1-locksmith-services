import type { Metadata } from "next";
import { webPage } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { photo } from "@/data/photos";
import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { HOW_IT_WORKS } from "@/data/content";
import { CtaBand, PageHero, PhoneButton } from "@/components/ui";

// DRAFT. Only confirmed facts: MD license #297, 10+ years, mobile (no address), the services,
// price before work, 30 days on labor, hours.
// [NEED from client: owner first name / short story, if he wants one]
export const metadata: Metadata = {
  title: { absolute: "About A1 Locksmith Services | Montgomery County, MD" },
  description:
    "A1 Locksmith Services is a mobile locksmith with 10+ years of work on homes, cars and businesses in Montgomery County and College Park, MD.",
  alternates: { canonical: "/about-us/" },
};

const VAN = ["mobile-locksmith-van-workbench", "key-cutting-machines-speedex", "van-key-machines-and-tool-chests"].map(photo);

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", href: "/about-us/" }]}
        eyebrow="Montgomery County, MD"
        title="About A1 Locksmith Services"
        photo={photo("locksmith-van-side-door-open")}
      >
        <div className="mt-7">
          <PhoneButton label="Call" />
        </div>
      </PageHero>
      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="mt-6 space-y-5 text-lg leading-relaxed">
          <p>
            A1 Locksmith Services has been working on locks and keys for more than {SITE.yearsInBusiness?.replace("+", "")} years,
            for homes, cars and businesses across Montgomery County and in College Park.
          </p>
          <p>
            We&rsquo;re a mobile locksmith: the workshop is in the van. It carries key-cutting machines, a stock of key
            blanks and car key programming equipment, so keys can be cut and programmed on site, at your door, your
            car or your business.
          </p>
          <p>
            We&rsquo;re available every day, {SITE.hours[0]?.display}. You get the price before any work starts, and
            our labor is covered for {SITE.laborWarrantyDays} days.
          </p>
          <p>
            We&rsquo;re a licensed Maryland locksmith: {SITE.legalName}, doing business as {SITE.name}, holds
            Maryland locksmith license #{SITE.licenseNumber}.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
          {VAN.map((ph) => (
            <Image
              key={ph.src}
              src={ph.src}
              alt={ph.alt}
              width={ph.width}
              height={ph.height}
              sizes="(min-width: 896px) 280px, 33vw"
              className="aspect-[3/4] w-full rounded-xl object-cover"
            />
          ))}
        </div>

        <section aria-labelledby="promise-heading" className="mt-12 rounded-xl bg-surface p-8">
          <h2 id="promise-heading" className="text-2xl font-bold text-brand-900">What you can expect</h2>
          <ul className="mt-5 space-y-4">
            {HOW_IT_WORKS.map((s) => (
              <li key={s.title}>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-muted">{s.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="services-heading" className="mt-12">
          <h2 id="services-heading" className="text-2xl font-bold text-brand-900">Our services</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className="text-brand-500 underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            See photos from our jobs on the{" "}
            <Link href="/gallery/" className="font-semibold text-brand-500 underline">
              Our Work
            </Link>{" "}
            page.
          </p>
        </section>
      </div>
      <CtaBand />
      <JsonLd data={webPage({ type: "AboutPage", path: "/about-us/", name: "About A1 Locksmith Services" })} />
    </>
  );
}
