import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

interface CtaBannerProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function CtaBanner({
  id = "cta",
  eyebrow = "Begin Your Practice",
  title = "A calm invitation to explore PLUTARA.",
  description = "[Call-to-action placeholder — Whether you are seeking personal mentorship, seasonal programmes, or organisational partnerships, begin with a conversation.]",
}: CtaBannerProps) {
  return (
    <section
      id={id}
      className="relative border-t border-beige-300/80 bg-beige-100 py-20 md:py-28"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
        <Reveal>
          <div className="rounded-3xl border border-gold-300/80 bg-beige-50/90 px-7 py-12 sm:px-12 sm:py-16 text-center">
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
              <Button href="/programmes" variant="primary" size="lg" withArrow>
                Explore Programmes
              </Button>
              <Button href="/community#join-community" variant="champagne" size="lg">
                Join PLUTARA
              </Button>
              <Button href="/contact#book-a-session" variant="outline" size="lg">
                Book a Session
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

