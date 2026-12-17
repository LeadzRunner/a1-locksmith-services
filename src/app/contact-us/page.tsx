import type { Metadata } from "next";
import { webPage } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { SITE } from "@/data/site";
import { AREAS } from "@/data/areas";
import { photo } from "@/data/photos";
import { CallButton } from "@/components/CallButton";
import { CtaBand, PageHero, PhoneButton } from "@/components/ui";

// Mobile business: no address or map (owner, 2026-12-11). Email is a placeholder.
export const metadata: Metadata = {
  title: { absolute: `Contact A1 Locksmith Services | ${SITE.phone.display}` },
  description:
    `Call A1 Locksmith Services at ${SITE.phone.display}, every day 6 AM to 11 PM, for lockouts, locks, keys and car keys in Montgomery County and College Park, MD.`,
  alternates: { canonical: "/contact-us/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", href: "/contact-us/" }]}
        eyebrow="Montgomery County & College Park"
        title="Contact us"
        description="Calling is the quickest way to reach us. Tell us where you are, what's locked or broken, and the type of lock or vehicle."
        photo={photo("van-workshop-at-night")}
      >
        <div className="mt-7">
          <PhoneButton label="Call" />
        </div>
      </PageHero>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-brand-900 p-6 text-white">
            <h2 className="text-lg font-semibold text-gold-300">Phone</h2>
            <p className="mt-2 text-2xl font-bold">
              <a href={SITE.phone.href} className="underline">
                {SITE.phone.display}
              </a>
            </p>
            <CallButton className="mt-4 w-full" label="Call" />
          </div>
          <div className="rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-brand-900">Email</h2>
            <p className="mt-2 break-all">
              <a href={`mailto:${SITE.email}`} className="text-brand-500 underline">
                {SITE.email}
              </a>
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-brand-900">Hours</h2>
            <dl className="mt-2 space-y-1">
              {SITE.hours.map((h) => (
                <div key={h.label} className="flex justify-between gap-4">
                  <dt>{h.label}</dt>
                  <dd className="font-medium">{h.display}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <section aria-labelledby="call-heading" className="mt-12 rounded-xl bg-surface p-8">
          <h2 id="call-heading" className="text-2xl font-bold text-brand-900">When you call, it helps to know</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>The address or where the car is parked</li>
            <li>The door or vehicle (year, make and model for cars)</li>
            <li>The type of lock, if you know it, or a photo</li>
          </ul>
          <p className="mt-4">You get the price before any work starts.</p>
        </section>

        <section aria-labelledby="area-heading" className="mt-12">
          <h2 id="area-heading" className="text-2xl font-bold text-brand-900">Where we work</h2>
          <p className="mt-3 text-lg">
            {AREAS.map((a) => a.name).join(", ")}.{" "}
            <Link href="/service-areas/" className="font-semibold text-brand-500 underline">
              Service area details
            </Link>
          </p>
        </section>
      </div>
      <CtaBand />
      <JsonLd data={webPage({ type: "ContactPage", path: "/contact-us/", name: "Contact A1 Locksmith Services" })} />
    </>
  );
}
