import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { MediaFrame } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { WELLNESS_CATEGORIES } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Our Wellness",
  description:
    "Explore PLUTARA's seven holistic wellness dimensions: Mind, Move, Nourish, Kids, Student, Women, and Corporate.",
};

const WELLNESS_ANCHORS = WELLNESS_CATEGORIES.map((cat) => ({
  label: cat.title,
  href: `#${cat.id}`,
}));

const SURFACE_ROTATION = [
  "bg-beige-50",
  "bg-sage-50",
  "bg-rose-50",
  "bg-beige-100",
  "bg-lavender-50",
  "bg-rose-50",
  "bg-sage-50",
];

const TONE_MAP: Record<string, "sage" | "beige" | "lavender" | "rose"> = {
  mind: "lavender",
  move: "sage",
  nourish: "rose",
  kids: "beige",
  student: "lavender",
  women: "rose",
  corporate: "sage",
};

export default function WellnessPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Wellness"
        title="Holistic care designed around every rhythm and stage of life."
        description="[Overview placeholder — PLUTARA organises its practices into three foundational pillars (Mind, Move, Nourish) and four dedicated community pathways (Kids, Student, Women, Corporate).]"
        anchors={WELLNESS_ANCHORS}
        primaryCta={{ label: "Explore Programmes", href: "/programmes" }}
        secondaryCta={{ label: "Book a Session", href: "/contact#book-a-session" }}
        surface="sage"
      />

      {WELLNESS_CATEGORIES.map((category, index) => {
        const reversed = index % 2 === 1;
        const bgClass = SURFACE_ROTATION[index % SURFACE_ROTATION.length];

        return (
          <section
            key={category.id}
            id={category.id}
            className={`border-b border-beige-300/60 py-20 md:py-24 ${bgClass}`}
          >
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
              <Reveal>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-center">
                  <div
                    className={`lg:col-span-6 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <MediaFrame
                      src={category.imageSrc}
                      alt={`${category.title} Wellness Pillar Placeholder`}
                      aspect="landscape"
                      tone={TONE_MAP[category.id] ?? "beige"}
                    />
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="inline-flex items-center gap-2.5 mb-3">
                      <span
                        className="h-px w-6 bg-gold-500"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                        {category.eyebrow}
                      </span>
                    </div>

                    <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-ink-900">
                      {category.title}
                    </h2>

                    <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
                      {category.summary}
                    </p>

                    <div className="mt-6 rounded-2xl border border-beige-300/80 bg-white/75 p-5 sm:p-6">
                      <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-sage-700 mb-3">
                        Key Focus Areas (Placeholder)
                      </span>
                      <ul className="space-y-2.5 text-sm text-ink-700 font-light">
                        {category.focusAreas.map((area) => (
                          <li key={area} className="flex items-start gap-2.5">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                              aria-hidden="true"
                            />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Button href="/programmes" variant="primary" withArrow>
                        Related Programmes
                      </Button>
                      <Button
                        href="/contact#book-a-session"
                        variant="outline"
                      >
                        Book a Session
                      </Button>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      <CtaBanner />
    </>
  );
}

