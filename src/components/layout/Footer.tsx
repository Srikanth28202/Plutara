import Link from "next/link";
import { MAIN_NAVIGATION } from "@/lib/navigation";
import { Button } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer className="border-t border-beige-300 bg-sage-900 text-beige-100">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 pt-16 pb-12">
        {/* Top Row: Brand statement & quick actions */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-14 border-b border-sage-700/60">
          <div className="max-w-md">
            <Link
              href="/"
              className="font-display text-3xl tracking-[0.2em] text-beige-50"
            >
              PLUTARA
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-beige-200/80 font-light">
              [Brand positioning placeholder — A sanctuary for integrated,
              modern holistic wellness connecting mind, movement, nourishment,
              and community across international life stages.]
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              href="/programmes"
              variant="champagne"
              size="sm"
              className="!bg-gold-300/15 !text-beige-50 !border-gold-300/40 hover:!bg-gold-300/25"
            >
              Explore Programmes
            </Button>
            <Button
              href="/community#join-community"
              variant="outline"
              size="sm"
              className="!border-beige-200/30 !text-beige-100 hover:!bg-sage-700/60 hover:!border-beige-200/60"
            >
              Join PLUTARA
            </Button>
            <Button
              href="/contact#book-a-session"
              variant="outline"
              size="sm"
              className="!border-beige-200/30 !text-beige-100 hover:!bg-sage-700/60 hover:!border-beige-200/60"
            >
              Book a Session
            </Button>
          </div>
        </div>

        {/* Navigation Sitemap Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-10 py-14 border-b border-sage-700/60">
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-300 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-beige-200/80 font-light">
              {MAIN_NAVIGATION.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-beige-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-300 mb-4">
              Ecosystem
            </h3>
            <ul className="space-y-2.5 text-sm text-beige-200/80 font-light">
              {MAIN_NAVIGATION.slice(4).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-beige-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-300 mb-4">
              Wellness Pillars
            </h3>
            <ul className="space-y-2.5 text-sm text-beige-200/80 font-light">
              <li>
                <Link href="/wellness#mind" className="hover:text-beige-50">
                  Mind
                </Link>
              </li>
              <li>
                <Link href="/wellness#move" className="hover:text-beige-50">
                  Move
                </Link>
              </li>
              <li>
                <Link href="/wellness#nourish" className="hover:text-beige-50">
                  Nourish
                </Link>
              </li>
              <li>
                <Link href="/wellness#women" className="hover:text-beige-50">
                  Women &amp; Life Stages
                </Link>
              </li>
              <li>
                <Link href="/wellness#corporate" className="hover:text-beige-50">
                  Corporate
                </Link>
              </li>
              <li>
                <Link href="/portal" className="text-gold-300 hover:text-beige-50">
                  Role Demo Portals
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-4 lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-300 mb-4">
              Contact Placeholders
            </h3>
            <dl className="space-y-3 text-sm text-beige-200/80 font-light">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-beige-300/60">
                  General Enquiries
                </dt>
                <dd className="mt-0.5">[email@plutara.placeholder]</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-beige-300/60">
                  Studio / Regional Office
                </dt>
                <dd className="mt-0.5">[Street Address, City, Country]</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-beige-300/60">
                  Telephone
                </dt>
                <dd className="mt-0.5">[+00 0000 000 000]</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-beige-300/60">
                  Social Channels
                </dt>
                <dd className="mt-1 flex flex-wrap gap-4 text-xs uppercase tracking-[0.12em] text-beige-200/75">
                  <span>[Instagram]</span>
                  <span>[LinkedIn]</span>
                  <span>[YouTube]</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Legal & Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-beige-200/60">
          <p>&copy; {new Date().getFullYear()} PLUTARA. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <span>[Privacy Policy Placeholder]</span>
            <span>[Terms of Service Placeholder]</span>
            <span>[Cookie Preferences Placeholder]</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

