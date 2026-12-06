import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { MediaFrame } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Partner with PLUTARA across gyms and fitness centres, schools and colleges, corporate organisations, and wellness professionals.",
};

const PARTNERSHIP_ANCHORS = [
  { label: "Gyms & Fitness Centres", href: "#gyms-fitness" },
  { label: "Schools & Colleges", href: "#schools-colleges" },
  { label: "Corporate Organisations", href: "#corporate-organisations" },
  { label: "Wellness Professionals", href: "#wellness-professionals" },
];

const PARTNERSHIP_TRACKS = [
  {
    id: "gyms-fitness",
    eyebrow: "Track 01 · Studio & Movement Partners",
    title: "Gyms & Fitness Centres",
    surface: "ivory" as const,
    tone: "sage" as const,
    imageSrc: "/images/pillar-move.jpg",
    summary:
      "[Placeholder description — Collaborate with PLUTARA to bring breathwork, recovery, mindfulness, and holistic nutrition workshops into physical training environments.]",
    deliverables: [
      "[Co-branded workshops & recovery series placeholder]",
      "[Member mindfulness & mobility modules placeholder]",
      "[Seasonal studio collaborations placeholder]",
    ],
  },
  {
    id: "schools-colleges",
    eyebrow: "Track 02 · Educational Institutions",
    title: "Schools & Colleges",
    surface: "lavender" as const,
    tone: "lavender" as const,
    summary:
      "[Placeholder description — Age-tailored holistic programmes supporting emotional regulation, focus, movement, and healthy routines for students and educators.]",
    deliverables: [
      "[Student resilience & exam-calm series placeholder]",
      "[Kids mindfulness & movement sessions placeholder]",
      "[Faculty wellbeing workshops placeholder]",
    ],
  },
  {
    id: "corporate-organisations",
    eyebrow: "Track 03 · Workplace Wellbeing",
    title: "Corporate Organisations",
    surface: "sage" as const,
    tone: "beige" as const,
    imageSrc: "/images/community-gathering.jpg",
    summary:
      "[Placeholder description — International workplace programmes crafted for distributed and in-office teams seeking sustainable clarity, focus, and restorative habits.]",
    deliverables: [
      "[Leadership & team breathwork sessions placeholder]",
      "[Quarterly holistic wellbeing calendars placeholder]",
      "[Custom employee resource access placeholder]",
    ],
  },
  {
    id: "wellness-professionals",
    eyebrow: "Track 04 · Practitioner Collective",
    title: "Wellness Professionals",
    surface: "rose" as const,
    tone: "rose" as const,
    summary:
      "[Placeholder description — An open invitation to independent teachers, nutritionists, somatic practitioners, and therapists aligned with PLUTARA's ethos.]",
    deliverables: [
      "[Guest facilitator & workshop opportunities placeholder]",
      "[Collaborative curriculum development placeholder]",
      "[International practitioner network placeholder]",
    ],
  },
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partnerships"
        title="Collaborative wellbeing for spaces, campuses, and teams."
        description="[Page overview placeholder — PLUTARA partners with forward-thinking organisations and practitioners to extend holistic care beyond individual sessions.]"
        anchors={PARTNERSHIP_ANCHORS}
        primaryCta={{ label: "Partner With Us", href: "/contact#partner-with-us" }}
        secondaryCta={{ label: "Explore Programmes", href: "/programmes" }}
        surface="beige"
      />

      {PARTNERSHIP_TRACKS.map((track, idx) => (
        <Section
          key={track.id}
          id={track.id}
          surface={track.surface}
          eyebrow={track.eyebrow}
          title={track.title}
        >
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              <div
                className={`lg:col-span-5 ${
                  idx % 2 === 1 ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <MediaFrame
                  src={track.imageSrc}
                  alt={`${track.title} Placeholder`}
                  aspect="landscape"
                  tone={track.tone}
                />
              </div>

              <div
                className={`lg:col-span-7 space-y-5 ${
                  idx % 2 === 1 ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <p className="text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
                  {track.summary}
                </p>

                <div className="rounded-2xl border border-beige-300/80 bg-white/75 p-6">
                  <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold-700 mb-3">
                    Collaboration Scope Placeholders
                  </span>
                  <ul className="space-y-2.5 text-sm text-ink-700 font-light">
                    {track.deliverables.map((item) => (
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

                <div className="pt-2">
                  <Button href="/contact#partner-with-us" variant="primary" withArrow>
                    Enquire About {track.title}
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Section>
      ))}

      <CtaBanner />
    </>
  );
}

