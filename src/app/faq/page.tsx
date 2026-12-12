import type { Metadata } from "next";
import Link from "next/link";
import { webPage } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/data/site";
import { AREAS } from "@/data/areas";
import { SRC } from "@/data/sources";
import { photo } from "@/data/photos";
import { CtaBand, PageHero, PhoneButton } from "@/components/ui";

// Answers use only facts the owner confirmed or official Maryland sources.
// No FAQPage schema: Google no longer shows FAQ rich results (owner-rules §5).
export const metadata: Metadata = {
  title: { absolute: "Locksmith FAQ | A1 Locksmith Services, Maryland" },
  description:
    "Answers about hours, prices, ID, rekeying, car keys, invoices and our 30 days on labor, from A1 Locksmith Services in Montgomery County, MD.",
  alternates: { canonical: "/faq/" },
};

type QA = { q: string; a: React.ReactNode };

const FAQS: { group: string; items: QA[] }[] = [
  {
    group: "Hours, area and price",
    items: [
      { q: "What are your hours?", a: <>Every day, {SITE.hours[0]?.display}.</> },
      {
        q: "Where do you work?",
        a: (
          <>
            We&rsquo;re a mobile locksmith serving {AREAS.map((a) => a.name).join(", ")}. See the{" "}
            <Link href="/service-areas/">service areas</Link> for ZIP codes.
          </>
        ),
      },
      {
        q: "How much will it cost?",
        a: "It depends on the lock, the door or vehicle, and the job. Call and describe it: you get the price before any work starts, and work starts only after you say yes.",
      },
      {
        q: "Is your work guaranteed?",
        a: `Our labor is covered for ${SITE.laborWarrantyDays} days. If something we did isn't right within ${SITE.laborWarrantyDays} days, call us and we'll come back to fix it.`,
      },
    ],
  },
  {
    group: "Lockouts and ID",
    items: [
      {
        q: "Will you ask for ID?",
        a: "Expect to. Maryland's locksmith consumer advisory tells customers to expect to identify themselves so the locksmith can confirm they have the right to enter a home, business or vehicle.",
      },
      {
        q: "What will my invoice show?",
        a: "Maryland law requires an itemized invoice with the address where the work was done, the type of lock, the VIN for vehicle work, the price quoted before the job, and the amount you paid.",
      },
      {
        q: "A child or pet is locked in a car. What should I do?",
        a: "Call 911 first.",
      },
    ],
  },
  {
    group: "Locks and keys",
    items: [
      {
        q: "Should I rekey or replace my locks?",
        a: (
          <>
            If the locks work and you like them, rekeying is usually enough: old keys stop working and the hardware stays.
            Replace a lock that&rsquo;s worn or damaged, or when you want a different style or more security. More in our{" "}
            <Link href="/blogs/rekey-or-replace-locks-after-moving/">rekey or replace guide</Link>.
          </>
        ),
      },
      {
        q: "Can all my doors use one key?",
        a: "Usually, yes, if the locks share a compatible keyway. Rekeying sets them to one key.",
      },
      {
        q: "Can you cut keys on site?",
        a: "Yes. Our van carries key-cutting machines and key blanks.",
      },
      {
        q: "Can I change my locks because of a protective order?",
        a: (
          <>
            Maryland Real Property §8-5A-05 lets a tenant with a protective or peace order ask the landlord in writing to change
            the locks by the close of the next business day. Read our{" "}
            <Link href="/blogs/change-locks-protective-order-maryland/">guide to the law</Link>.
          </>
        ),
      },
    ],
  },
  {
    group: "Cars",
    items: [
      {
        q: "I lost my only car key. Can you make a new one?",
        a: "In many cases, yes; it depends on the vehicle. Call with the year, make and model. Have the VIN, your ID and proof the car is yours ready.",
      },
      {
        q: "My push-start car won't start. Is it the fob?",
        a: (
          <>
            A low fob battery is a common cause. Try a new battery first. See{" "}
            <Link href="/blogs/push-to-start-car-wont-start-key-fob/">what to check</Link>.
          </>
        ),
      },
    ],
  },
  {
    group: "Businesses",
    items: [
      {
        q: "Do you work on commercial doors?",
        a: (
          <>
            Yes: storefront locks, steel doors, <Link href="/services/panic-bars-exit-devices/">panic bars</Link>,{" "}
            <Link href="/services/interchangeable-cores-master-keys/">interchangeable cores and master key systems</Link>.
          </>
        ),
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "FAQ", href: "/faq/" }]}
        eyebrow="Questions"
        showLocation={false}
        title="Frequently asked questions"
        description="Quick answers about hours, prices, lockouts, keys and Maryland's locksmith rules."
        photo={photo("key-cutting-machines-speedex")}
      >
        <div className="mt-7">
          <PhoneButton label="Call" />
        </div>
      </PageHero>
      <div className="mx-auto max-w-4xl px-4 py-10">
        {FAQS.map((g) => (
          <section key={g.group} aria-labelledby={`faq-${g.group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="mt-10 first:mt-0">
            <h2 id={`faq-${g.group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="text-2xl font-bold text-brand-900">
              {g.group}
            </h2>
            <div className="mt-4 divide-y divide-ink-200 rounded-xl border border-ink-200">
              {g.items.map((item) => (
                <details key={item.q} className="group p-5">
                  <summary className="cursor-pointer list-none font-semibold text-brand-900 marker:hidden">
                    <span className="flex items-start justify-between gap-4">
                      {item.q}
                      <span aria-hidden="true" className="text-accent-700 transition-transform group-open:rotate-45">
                        +
                      </span>
                    </span>
                  </summary>
                  <div className="prose-brand mt-3 text-muted">
                    <p>{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
        <p className="mt-10 text-sm text-muted">
          Sources:{" "}
          {[SRC.mdAdvisory, SRC.mdLaw, SRC.dvLocks].map((s, i) => (
            <span key={s.url}>
              {i > 0 && "; "}
              <a href={s.url} className="underline" rel="noopener">
                {s.label}
              </a>
            </span>
          ))}
        </p>
      </div>
      <CtaBand />
      <JsonLd data={webPage({ path: "/faq/", name: "Locksmith FAQ" })} />
    </>
  );
}
