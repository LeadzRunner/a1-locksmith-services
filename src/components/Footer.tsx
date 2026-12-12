import Link from "next/link";
import { Logo } from "./Logo";
import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { AREAS } from "@/data/areas";

// Mobile business: no street address (owner, 2026-12-11).
export function Footer() {
  return (
    <footer className="bg-brand-900 pb-24 text-slate-100 lg:pb-0">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo invert className="h-14 w-auto" />
          <p className="mt-3 leading-relaxed">Mobile locksmith serving {SITE.region} and College Park.</p>
          <p className="mt-3">
            <a href={SITE.phone.href} className="font-semibold text-white underline">
              {SITE.phone.display}
            </a>
          </p>
          <p className="mt-1">
            <a href={`mailto:${SITE.email}`} className="break-all underline">
              {SITE.email}
            </a>
          </p>
          {SITE.hours.length > 0 && (
            <dl className="mt-3 space-y-0.5 text-sm">
              {SITE.hours.map((h) => (
                <div key={h.label} className="flex gap-2">
                  <dt className="text-slate-300">{h.label}:</dt>
                  <dd>{h.display}</dd>
                </div>
              ))}
            </dl>
          )}
          {SITE.licenseNumber && (
            <p className="mt-3 text-sm text-slate-300">
              Maryland Locksmith License #{SITE.licenseNumber} · {SITE.legalName}, d/b/a {SITE.name}
            </p>
          )}
        </div>

        <nav aria-label="Services">
          <p className="font-semibold text-white">Services</p>
          <ul className="mt-3 space-y-1.5">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className="hover:underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Service areas">
          <p className="font-semibold text-white">Service areas</p>
          <ul className="mt-3 space-y-1.5">
            {AREAS.map((a) => (
              <li key={a.slug}>
                <Link href={`/service-areas/${a.slug}/`} className="hover:underline">
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <p className="font-semibold text-white">Company</p>
          <ul className="mt-3 space-y-1.5">
            <li><Link href="/about-us/" className="hover:underline">About</Link></li>
            <li><Link href="/gallery/" className="hover:underline">Our Work</Link></li>
            <li><Link href="/blogs/" className="hover:underline">Blog</Link></li>
            <li><Link href="/faq/" className="hover:underline">FAQ</Link></li>
            <li><Link href="/contact-us/" className="hover:underline">Contact</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-4 text-sm text-slate-300">© {SITE.name}</p>
      </div>
    </footer>
  );
}
