import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

interface CtaBannerProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function CtaBanner({
  id = "cta",
  eyebrow = "PLUTARA – Wellness Beyond Limits.",
  title = "Your wellness journey can start today.",
  description = "You don't need a perfect routine or a big transformation to get started. Sometimes, one small decision is enough. Explore the programmes, find what feels right and take your first step towards a healthier, more balanced lifestyle.",
  primaryCta = { label: "Explore Our Programmes", href: "/programmes" },
  secondaryCta = { label: "Get in Touch", href: "/contact" },
}: CtaBannerProps) {
  return (
    <section
      id={id}
      className="relative border-t border-beige-300/80 bg-beige-100 py-20 md:py-28"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
        <Reveal>
          <div className="rounded-3xl border border-gold-300/80 bg-beige-50/95 px-7 py-12 sm:px-12 sm:py-16 text-center">
            <div className="inline-flex items-center justify-center gap-2.5 mb-4">
              <span className="h-px w-6 bg-gold-500" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-700">
                {eyebrow}
              </span>
              <span className="h-px w-6 bg-gold-500" aria-hidden="true" />
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-normal leading-tight text-ink-900 max-w-2xl mx-auto">
              {title}
            </h2>

            <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-ink-500 font-light">
              {description}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Button href={primaryCta.href} variant="primary" size="lg" withArrow>
                {primaryCta.label}
              </Button>
              <Button href={secondaryCta.href} variant="outline" size="lg">
                {secondaryCta.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
