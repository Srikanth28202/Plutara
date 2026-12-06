import Link from "next/link";
import { Button } from "./Button";

export interface AnchorPill {
  label: string;
  href: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  anchors?: AnchorPill[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  surface?: "beige" | "sage" | "lavender" | "rose";
}

const HEADER_SURFACE = {
  beige: "bg-beige-100 border-beige-300/70",
  sage: "bg-sage-50 border-sage-100",
  lavender: "bg-lavender-50 border-lavender-100",
  rose: "bg-rose-50 border-rose-100",
};

export function PageHeader({
  eyebrow,
  title,
  description,
  anchors,
  primaryCta,
  secondaryCta,
  surface = "beige",
}: PageHeaderProps) {
  return (
    <header
      className={`border-b pt-28 pb-16 md:pt-36 md:pb-20 ${HEADER_SURFACE[surface]}`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl animate-fade-up">
          <div className="mb-4 flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-700">
            <Link href="/" className="transition-colors hover:text-ink-900">
              PLUTARA
            </Link>
            <span className="text-gold-500" aria-hidden="true">
              /
            </span>
            <span>{eyebrow}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] tracking-tight text-ink-900">
            {title}
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-ink-500 font-light">
            {description}
          </p>

          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {primaryCta && (
                <Button href={primaryCta.href} variant="primary" withArrow>
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button href={secondaryCta.href} variant="outline">
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          )}
        </div>

        {anchors && anchors.length > 0 && (
          <nav
            aria-label="Page sections"
            className="mt-10 flex flex-wrap items-center gap-2 border-t border-beige-300/70 pt-6 animate-fade-up-delay-1"
          >
            <span className="mr-2 text-[11px] uppercase tracking-[0.18em] text-ink-400">
              Sections
            </span>
            {anchors.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="rounded-full border border-beige-300 bg-beige-50/80 px-3.5 py-1.5 text-xs tracking-wide text-ink-700 transition-all duration-200 hover:border-sage-500 hover:bg-sage-50 hover:text-ink-900"
              >
                {anchor.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

