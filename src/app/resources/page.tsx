import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { EditorialCard } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Read the PLUTARA Wellness Journal, evidence-informed articles, guided practice videos, and downloadable wellness guides.",
};

const RESOURCE_ANCHORS = [
  { label: "Wellness Journal", href: "#wellness-journal" },
  { label: "Articles", href: "#articles" },
  { label: "Videos", href: "#videos" },
  { label: "Wellness Guides", href: "#wellness-guides" },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Thoughtful reading, guided practices, and quiet handbooks."
        description="[Page overview placeholder — An editorial library spanning essays, practitioner articles, video practices, and downloadable guides.]"
        anchors={RESOURCE_ANCHORS}
        primaryCta={{ label: "Explore Programmes", href: "/programmes" }}
        secondaryCta={{ label: "Join PLUTARA", href: "/community#join-community" }}
        surface="lavender"
      />

      {/* 1. WELLNESS JOURNAL */}
      <Section
        id="wellness-journal"
        surface="ivory"
        eyebrow="Wellness Journal"
        title="Editorial essays & seasonal notes."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-8 rounded-3xl border border-beige-300 bg-beige-100/70 p-7 sm:p-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <EditorialCard
                accent="champagne"
                eyebrow="Featured Issue · [Edition Placeholder]"
                meta="[Read Time Placeholder]"
                title="[Featured Journal Essay Title Placeholder]"
                description="[Lead essay summary placeholder — A reflective long-form piece introducing seasonal mindfulness, nourishment, and rest.]"
                imageSrc="/images/pillar-nourish.jpg"
                imageAlt="Wellness Journal Feature Placeholder"
                href="/resources#articles"
                ctaLabel="Read Feature Placeholder"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                Recent Journal Dispatches
              </span>
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="border-b border-beige-300/80 pb-4 last:border-b-0"
                >
                  <span className="text-[11px] uppercase tracking-[0.16em] text-sage-700">
                    [Category · Date Placeholder]
                  </span>
                  <h3 className="mt-1 font-display text-2xl text-ink-900">
                    [Journal Entry Title {item}]
                  </h3>
                  <p className="mt-1 text-sm text-ink-500 font-light">
                    [Two-line editorial summary placeholder.]
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 2. ARTICLES */}
      <Section
        id="articles"
        surface="sage"
        eyebrow="Articles"
        title="Practical perspectives across our seven pillars."
      >
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {[
            { pillar: "Mind", accent: "lavender" as const },
            { pillar: "Move", accent: "sage" as const },
            { pillar: "Nourish", accent: "rose" as const },
          ].map((slot, idx) => (
            <Reveal key={slot.pillar} delayMs={idx * 80}>
              <EditorialCard
                accent={slot.accent}
                eyebrow={`${slot.pillar} · Article`}
                meta="[Min Read Placeholder]"
                title={`[${slot.pillar} Article Title Placeholder]`}
                description="[Article excerpt placeholder — Evidence-informed insights and gentle daily applications curated by PLUTARA specialists.]"
                href="/contact#enquiry-form"
                ctaLabel="Article Coming Soon"
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 3. VIDEOS */}
      <Section
        id="videos"
        surface="ivory"
        eyebrow="Videos"
        title="Guided audio-visual practices."
        subtitle="[Video library placeholder — Short breathwork, somatic mobility, and restorative sequences will be embedded here.]"
      >
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {[1, 2].map((slot, idx) => (
            <Reveal key={slot} delayMs={idx * 90}>
              <EditorialCard
                accent="neutral"
                eyebrow={`Video Session 0${slot}`}
                meta="[Duration Placeholder]"
                title={`[Guided Video Title Placeholder ${slot}]`}
                description="[Session overview placeholder — Facilitator name, focus pillar, and suggested setting for practice.]"
                imageSrc={
                  slot === 1
                    ? "/images/pillar-move.jpg"
                    : "/images/pillar-mind.jpg"
                }
                imageAlt={`Video session ${slot} placeholder`}
                href="/programmes"
                ctaLabel="Explore Full Library Access"
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4. WELLNESS GUIDES */}
      <Section
        id="wellness-guides"
        surface="rose"
        eyebrow="Wellness Guides"
        title="Structured handbooks & seasonal toolkits."
        subtitle="[Downloadable guides placeholder — Printable PDF workbooks and practical checklists for personal, family, and workplace use.]"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((slot, idx) => (
            <Reveal key={slot} delayMs={idx * 70}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-rose-300/50 bg-beige-50/90 p-7">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-700">
                    Guide 0{slot} · [Format Placeholder]
                  </span>
                  <h3 className="mt-2 font-display text-2xl text-ink-900">
                    [Wellness Guide Title Placeholder {slot}]
                  </h3>
                  <p className="mt-3 text-sm text-ink-500 font-light leading-relaxed">
                    [Brief overview of what this guide contains — rituals,
                    reflection prompts, and gentle structure.]
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-beige-300/70">
                  <Button href="/contact#enquiry-form" variant="outline" size="sm">
                    Request Guide Placeholder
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

