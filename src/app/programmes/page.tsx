import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { MediaFrame } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { MEMBERSHIP_TIERS, PROGRAMMES_LIST } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Explore PLUTARA Personal Mentorship, Group Programmes, Wellness Challenges, Workshops, and Memberships.",
};

const PROGRAMME_ANCHORS = [
  { label: "Personal Mentorship", href: "#personal-mentorship" },
  { label: "Group Programmes", href: "#group-programmes" },
  { label: "Wellness Challenges", href: "#wellness-challenges" },
  { label: "Workshops", href: "#workshops" },
  { label: "Memberships", href: "#memberships" },
];

export default function ProgrammesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Programmes"
        title="Guided formats for personal, shared, and seasonal practice."
        description="[Page overview placeholder — Detailed curricula, schedules, cohorts, and pricing will be populated as each offering launches.]"
        anchors={PROGRAMME_ANCHORS}
        primaryCta={{ label: "Book a Session", href: "/contact#book-a-session" }}
        secondaryCta={{ label: "Join PLUTARA", href: "/community#join-community" }}
        surface="beige"
      />

      {PROGRAMMES_LIST.map((prog, index) => {
        const surfaces = ["ivory", "sage", "lavender", "rose"] as const;
        const surface = surfaces[index % surfaces.length];
        const reversed = index % 2 === 1;

        return (
          <Section
            key={prog.id}
            id={prog.id}
            surface={surface}
            eyebrow={prog.format}
            title={prog.title}
          >
            <Reveal>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
                <div
                  className={`lg:col-span-5 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <MediaFrame
                    src={prog.imageSrc}
                    alt={`${prog.title} Placeholder`}
                    aspect="landscape"
                    tone={index % 2 === 0 ? "beige" : "sage"}
                  />
                </div>

                <div
                  className={`lg:col-span-7 space-y-5 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.14em] text-ink-500">
                    <span className="rounded-full border border-beige-300 bg-white/75 px-3.5 py-1">
                      Format: {prog.format}
                    </span>
                    <span className="rounded-full border border-beige-300 bg-white/75 px-3.5 py-1">
                      Duration: {prog.duration}
                    </span>
                  </div>

                  <p className="text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
                    {prog.summary}
                  </p>

                  <div className="rounded-2xl border border-beige-300/80 bg-white/75 p-6">
                    <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold-700 mb-3">
                      Programme Structure Placeholders
                    </span>
                    <ul className="space-y-2.5 text-sm text-ink-700 font-light">
                      {prog.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-700"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Button href="/contact#book-a-session" variant="primary" withArrow>
                      Enquire / Book
                    </Button>
                    <Button href="/contact" variant="outline">
                      Request Syllabus Placeholder
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </Section>
        );
      })}

      {/* 5. MEMBERSHIPS */}
      <Section
        id="memberships"
        surface="ivory"
        eyebrow="Memberships"
        title="Sanctuary membership tiers."
        subtitle="[Membership structure placeholder — Flexible tiers with transparent pricing and benefits to be updated.]"
        align="center"
      >
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {MEMBERSHIP_TIERS.map((tier, idx) => (
            <Reveal key={tier.name} delayMs={idx * 80}>
              <div
                className={`flex h-full flex-col justify-between rounded-3xl border p-8 ${
                  tier.featured
                    ? "border-gold-500 bg-beige-100/70"
                    : "border-beige-300 bg-white/75"
                }`}
              >
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-sage-700">
                    {tier.name}
                  </span>
                  <p className="mt-2 text-sm text-ink-500 font-light">
                    {tier.tagline}
                  </p>

                  <div className="mt-6 border-y border-beige-300/80 py-5">
                    <div className="font-display text-3xl text-ink-900">
                      {tier.pricePlaceholder}
                    </div>
                    <div className="mt-1 text-xs uppercase tracking-[0.14em] text-ink-400">
                      {tier.cadencePlaceholder}
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-ink-700 font-light">
                    {tier.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-sage-700"
                          strokeWidth={1.75}
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    href="/contact#enquiry-form"
                    variant={tier.featured ? "primary" : "outline"}
                    className="w-full"
                  >
                    Join PLUTARA
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}

