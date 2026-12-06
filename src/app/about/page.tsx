import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { MediaFrame } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover PLUTARA's story, vision, mission, founder note, and practitioner team.",
};

const ABOUT_ANCHORS = [
  { label: "Our Story", href: "#our-story" },
  { label: "Vision & Mission", href: "#vision-mission" },
  { label: "Founder", href: "#founder" },
  { label: "Our Team", href: "#our-team" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Rooted in intention, designed for modern holistic living."
        description="[Page intro placeholder — A calm space to introduce PLUTARA's origins, guiding philosophy, leadership, and multidisciplinary practitioners.]"
        anchors={ABOUT_ANCHORS}
        primaryCta={{ label: "Explore Programmes", href: "/programmes" }}
        secondaryCta={{ label: "Book a Session", href: "/contact#book-a-session" }}
        surface="beige"
      />

      {/* 1. OUR STORY */}
      <Section
        id="our-story"
        surface="ivory"
        eyebrow="Our Story"
        title="How PLUTARA came to be."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              <p>
                [Our Story paragraph 1 placeholder — Share the founding
                inspiration behind PLUTARA, why an integrated approach to
                wellbeing mattered, and the gap it set out to bridge.]
              </p>
              <p>
                [Our Story paragraph 2 placeholder — Describe how PLUTARA evolved
                into a modern, international wellness sanctuary welcoming
                individuals, families, institutions, and practitioners.]
              </p>
              <div className="grid grid-cols-2 gap-6 border-t border-beige-300/70 pt-6">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-gold-700">
                    Origin Placeholder
                  </span>
                  <span className="mt-1 block font-display text-2xl text-ink-900">
                    [Year / City]
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-gold-700">
                    Reach Placeholder
                  </span>
                  <span className="mt-1 block font-display text-2xl text-ink-900">
                    [In-Person &amp; Global]
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                src="/images/hero-sanctuary.jpg"
                alt="PLUTARA Sanctuary Story Placeholder"
                caption="[Caption placeholder — Architectural calm and natural materials at the heart of PLUTARA.]"
                aspect="landscape"
                tone="beige"
              />
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 2. VISION & MISSION */}
      <Section
        id="vision-mission"
        surface="sage"
        eyebrow="Vision & Mission"
        title="Guiding principles for lasting balance."
      >
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-sage-300/60 bg-beige-50/90 p-8 sm:p-10">
              <span className="inline-block text-[11px] font-medium uppercase tracking-[0.2em] text-sage-700">
                Our Vision
              </span>
              <h3 className="mt-3 font-display text-3xl font-normal text-ink-900">
                [Vision Headline Placeholder]
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-500 font-light">
                [Vision statement placeholder — A concise articulation of the
                long-term cultural shift PLUTARA aspires to nurture across
                communities and generations.]
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={90}>
            <div className="h-full rounded-3xl border border-gold-300/70 bg-beige-50/90 p-8 sm:p-10">
              <span className="inline-block text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                Our Mission
              </span>
              <h3 className="mt-3 font-display text-3xl font-normal text-ink-900">
                [Mission Headline Placeholder]
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-500 font-light">
                [Mission statement placeholder — How PLUTARA delivers accessible,
                structured, and deeply personal holistic guidance through
                programmes, partnerships, and community.]
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delayMs={140}>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              {
                label: "Value 01",
                title: "[Clarity & Integrity Placeholder]",
                text: "[Brief placeholder describing grounded, respectful practice.]",
              },
              {
                label: "Value 02",
                title: "[Warmth & Inclusivity Placeholder]",
                text: "[Brief placeholder describing a welcoming international ethos.]",
              },
              {
                label: "Value 03",
                title: "[Sustainable Rhythm Placeholder]",
                text: "[Brief placeholder describing steady, lifelong wellbeing.]",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-sage-100 bg-white/70 p-6"
              >
                <span className="text-[11px] uppercase tracking-[0.18em] text-sage-700">
                  {item.label}
                </span>
                <h4 className="mt-2 font-display text-xl text-ink-900">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm text-ink-500 font-light">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* 3. FOUNDER */}
      <Section
        id="founder"
        surface="lavender"
        eyebrow="Founder"
        title="A note from our founder."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center rounded-3xl border border-lavender-300/50 bg-beige-50/90 p-7 sm:p-12">
            <div className="lg:col-span-5">
              <MediaFrame
                alt="Founder Portrait Placeholder"
                caption="[Founder portrait photography will be placed here]"
                aspect="portrait"
                tone="lavender"
              />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                Founder &amp; Visionary
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-normal text-ink-900">
                [Founder Name Placeholder]
              </h3>
              <p className="text-sm uppercase tracking-[0.14em] text-ink-400">
                [Title / Credentials Placeholder]
              </p>

              <blockquote className="border-l-2 border-gold-500 pl-5 font-display text-xl sm:text-2xl italic leading-relaxed text-ink-900">
                &ldquo;[Founder quote placeholder — A personal reflection on why
                PLUTARA exists and what true holistic wellbeing means today.]&rdquo;
              </blockquote>

              <p className="text-sm sm:text-base leading-relaxed text-ink-500 font-light">
                [Founder biography placeholder — Background, holistic training,
                international perspective, and guiding philosophy will be added
                here.]
              </p>

              <div className="pt-2">
                <Button href="/contact" variant="outline" withArrow>
                  Connect With Leadership
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 4. OUR TEAM */}
      <Section
        id="our-team"
        surface="ivory"
        eyebrow="Our Team"
        title="Specialists & practitioners."
        subtitle="[Team overview placeholder — Profiles, credentials, and focus areas for PLUTARA's interdisciplinary team will appear here.]"
      >
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((slot, idx) => (
            <Reveal key={slot} delayMs={idx * 70}>
              <article className="rounded-2xl border border-beige-300/80 bg-white/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/70">
                <MediaFrame
                  alt={`Practitioner ${slot}`}
                  aspect="portrait"
                  tone={idx % 2 === 0 ? "sage" : "rose"}
                />
                <div className="mt-5">
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-sage-700">
                    [Discipline Placeholder]
                  </span>
                  <h3 className="mt-1 font-display text-2xl text-ink-900">
                    [Team Member {slot}]
                  </h3>
                  <p className="mt-2 text-sm text-ink-500 font-light leading-relaxed">
                    [Short bio placeholder — Specialisation, philosophy, and
                    language/region details.]
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}

