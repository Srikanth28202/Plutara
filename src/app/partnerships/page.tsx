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
    "Explore wellness partnerships with PLUTARA for gyms and fitness centres, schools and colleges, corporate organisations, and qualified wellness professionals.",
};

const PARTNERSHIP_ANCHORS = [
  { label: "Why Partner", href: "#why-partner" },
  { label: "Gyms & Fitness Centres", href: "#gyms-fitness" },
  { label: "Schools & Colleges", href: "#schools-colleges" },
  { label: "Corporate Organisations", href: "#corporate-organisations" },
  { label: "Wellness Professionals", href: "#wellness-professionals" },
  { label: "How It Works", href: "#how-partnerships-work" },
  { label: "Benefits", href: "#partnership-benefits" },
];

interface PartnershipTrack {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  surface: "ivory" | "lavender" | "sage" | "rose";
  tone: "sage" | "beige" | "lavender" | "rose";
  imageSrc: string;
  imageAlt: string;
  summary: string;
  detail: string;
  scopeHeading: string;
  deliverables: string[];
  ctaLabel: string;
}

const PARTNERSHIP_TRACKS: PartnershipTrack[] = [
  {
    id: "gyms-fitness",
    eyebrow: "01 · Gyms & Fitness Centres",
    title: "Gyms & Fitness Centres",
    subtitle: "Extending physical training into whole-person care.",
    surface: "ivory",
    tone: "sage",
    imageSrc: "/images/pillar-move.jpg",
    imageAlt:
      "Sunlit movement studio with oak flooring and cotton mat representing gym and studio collaborations",
    summary:
      "Many people step into a gym to get stronger, yet still struggle with consistency, recovery, stress or everyday nutrition outside their workout hours.",
    detail:
      "PLUTARA aims to partner with gyms and fitness studios to complement physical training with online mindfulness, nutrition awareness, guided yoga and lifestyle habit programmes.",
    scopeHeading: "Collaboration Opportunities",
    deliverables: [
      "Joint 21-day wellness challenges designed for existing studio members",
      "Online mindfulness, breathwork and recovery sessions to pair with training",
      "Practical nutrition awareness and healthy-habit workshops",
      "Co-hosted community events focused on balanced everyday living",
    ],
    ctaLabel: "Collaborate as a Fitness Space",
  },
  {
    id: "schools-colleges",
    eyebrow: "02 · Schools & Colleges",
    title: "Schools & Colleges",
    subtitle: "Supporting students and educators beyond academic goals.",
    surface: "lavender",
    tone: "lavender",
    imageSrc: "/images/student-wellness.jpg",
    imageAlt:
      "Calm wooden study desk with linen notebook, green tea and exercise mat for student and faculty wellbeing",
    summary:
      "Students today navigate academic expectations, digital distraction and changing routines, often with few practical spaces to pause or build steady lifestyle habits.",
    detail:
      "Through thoughtful, age-appropriate sessions, PLUTARA hopes to collaborate with schools and colleges to support student wellbeing alongside dedicated workshops for teaching staff.",
    scopeHeading: "Campus Wellbeing Initiatives",
    deliverables: [
      "Student stress-management, focus and emotional awareness workshops",
      "Accessible home fitness, yoga and posture routines for young people",
      "Habit-building challenges encouraging better sleep and daily balance",
      "Dedicated mindfulness and recharge sessions for teachers and faculty",
    ],
    ctaLabel: "Enquire for Your Institution",
  },
  {
    id: "corporate-organisations",
    eyebrow: "03 · Corporate Organisations",
    title: "Corporate Organisations",
    subtitle: "Encouraging healthier rhythms across modern workdays.",
    surface: "sage",
    tone: "beige",
    imageSrc: "/images/corporate-wellness.jpg",
    imageAlt:
      "Sunlit oak workspace with natural sage greenery representing corporate wellbeing programmes",
    summary:
      "Long hours at desks, back-to-back meetings and constant deadlines can quietly wear down energy and focus across teams.",
    detail:
      "PLUTARA aims to work alongside forward-looking organisations to introduce practical online wellbeing programmes that fit comfortably into the working week for hybrid, remote and office teams.",
    scopeHeading: "Workplace Wellbeing Initiatives",
    deliverables: [
      "Live online movement, desk-mobility and guided yoga breaks",
      "Stress-management and mindful pause sessions for busy teams",
      "Interactive workshops on nutrition awareness and sustainable routines",
      "Team-wide 21-day wellness challenges to encourage shared motivation",
    ],
    ctaLabel: "Explore Corporate Programmes",
  },
  {
    id: "wellness-professionals",
    eyebrow: "04 · Wellness Professionals",
    title: "Wellness Professionals",
    subtitle: "Building a thoughtful collective around shared values.",
    surface: "rose",
    tone: "rose",
    imageSrc: "/images/community-gathering.jpg",
    imageAlt:
      "Sunlit sanctuary table set for collaboration with wellness practitioners and mentors",
    summary:
      "Meaningful guidance comes from people who listen well and care deeply about responsible, human-centred practice.",
    detail:
      "We welcome conversations with independent fitness trainers, yoga instructors, nutrition professionals and qualified mental health practitioners interested in co-creating accessible online experiences.",
    scopeHeading: "Opportunities for Practitioners",
    deliverables: [
      "Leading live group sessions, challenges or weekend workshops",
      "Mentoring individuals on personal fitness, mindfulness or habit goals",
      "Contributing thoughtful educational articles and wellness guides",
      "Collaborating across disciplines within a supportive practitioner network",
    ],
    ctaLabel: "Connect as a Practitioner",
  },
];

const PARTNERSHIP_STEPS = [
  {
    step: "01",
    title: "Introduction",
    description:
      "Reach out through our partnership enquiry form with a brief note about your organisation, studio or practice.",
  },
  {
    step: "02",
    title: "Discussion",
    description:
      "We meet for an open conversation to understand your community, daily realities, schedule and wellbeing priorities.",
  },
  {
    step: "03",
    title: "Programme Planning",
    description:
      "Together, we outline an online format—such as workshops, challenges or ongoing sessions—that fits naturally.",
  },
  {
    step: "04",
    title: "Collaboration",
    description:
      "Sessions and activities are introduced with clear communication, thoughtful facilitation and welcoming participation.",
  },
  {
    step: "05",
    title: "Feedback & Continuity",
    description:
      "We listen to participant reflections and refine future sessions so the partnership stays relevant and supportive.",
  },
];

const PARTNERSHIP_BENEFITS = [
  {
    title: "A Connected Whole-Person Approach",
    description:
      "Bring physical fitness, mental wellbeing, yoga, mindfulness and nutrition awareness together under one thoughtful experience.",
  },
  {
    title: "Flexible Online Delivery",
    description:
      "Live virtual sessions and workshops make participation straightforward across locations, campuses and remote teams.",
  },
  {
    title: "Designed Around Everyday Life",
    description:
      "Our focus stays practical and realistic—helping people build steady habits rather than short-lived extremes.",
  },
  {
    title: "Tailored to Your Community",
    description:
      "Whether welcoming students, studio members or colleagues, collaborations are shaped around the people taking part.",
  },
  {
    title: "Responsible & Human Guidance",
    description:
      "We prioritise clear scope, respectful communication and partnerships grounded in empathy and integrity.",
  },
  {
    title: "Shared Growth & Momentum",
    description:
      "Group activities and 21-day challenges foster encouragement and connection that keep people engaged over time.",
  },
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHeader
        eyebrow="PLUTARA · Wellness Beyond Limits."
        title="Bringing holistic wellness into the spaces where people live, learn and work."
        description="Wellness shouldn't sit apart from daily life. PLUTARA collaborates with fitness centres, educational institutions, workplaces and wellness professionals to make everyday wellbeing easier to reach."
        anchors={PARTNERSHIP_ANCHORS}
        primaryCta={{
          label: "Partner With Us",
          href: "/contact#partner-with-us",
        }}
        secondaryCta={{ label: "Explore Our Programmes", href: "/programmes" }}
        surface="beige"
      />

      {/* 1. PARTNERSHIPS INTRODUCTION */}
      <Section
        id="why-partner"
        surface="sage"
        eyebrow="Why Collaborate"
        title="Wellness grows stronger when organisations and practitioners work together."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              <p>
                Real habits are shaped by our everyday surroundings—the gyms we
                visit, the schools and colleges where we study, the workplaces
                where we spend our days, and the professionals we trust for
                guidance.
              </p>
              <p>
                PLUTARA was created around a straightforward belief: wellness
                should fit into everyday life. By collaborating with
                organisations and independent practitioners, we aim to extend
                online fitness, mental wellbeing, nutrition awareness, yoga and
                mindfulness into communities in practical, welcoming ways.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-sage-300/60 bg-beige-50/90 p-7 sm:p-8 space-y-4">
                <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                  Shared Intention
                </span>
                <p className="font-display text-2xl leading-snug text-ink-900">
                  Thoughtful online wellbeing experiences built around real
                  schedules, real people and sustainable habits.
                </p>
                <p className="text-sm text-ink-500 font-light">
                  Open to conversations with international studios, institutions,
                  employers and qualified specialists.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 2–5. FOUR PARTNERSHIP CATEGORIES */}
      {PARTNERSHIP_TRACKS.map((track, idx) => (
        <Section
          key={track.id}
          id={track.id}
          surface={track.surface}
          eyebrow={track.eyebrow}
          title={track.title}
        >
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center">
              <div
                className={`lg:col-span-5 ${
                  idx % 2 === 1 ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <MediaFrame
                  src={track.imageSrc}
                  alt={track.imageAlt}
                  aspect="landscape"
                  tone={track.tone}
                />
              </div>

              <div
                className={`lg:col-span-7 space-y-5 ${
                  idx % 2 === 1 ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <p className="font-display text-2xl italic text-sage-700">
                  {track.subtitle}
                </p>

                <p className="text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
                  {track.summary}
                </p>

                <p className="text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
                  {track.detail}
                </p>

                <div className="rounded-2xl border border-beige-300/80 bg-white/80 p-6">
                  <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold-700 mb-3.5">
                    {track.scopeHeading}
                  </span>
                  <ul className="space-y-2.5 text-sm sm:text-[15px] text-ink-700 font-light">
                    {track.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-700"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <Button
                    href="/contact#partner-with-us"
                    variant="primary"
                    withArrow
                  >
                    {track.ctaLabel}
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Section>
      ))}

      {/* 6. HOW PARTNERSHIPS WORK */}
      <Section
        id="how-partnerships-work"
        surface="beige"
        eyebrow="How Partnerships Work"
        title="A clear, collaborative process from first conversation to ongoing care."
        subtitle="Every partnership begins by listening carefully to what your community actually needs."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PARTNERSHIP_STEPS.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 65}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-beige-300/90 bg-beige-50/90 p-6">
                <div>
                  <span className="font-display text-3xl font-light text-gold-700">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-normal text-ink-900">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600 font-light">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 7. BENEFITS OF PARTNERING WITH PLUTARA */}
      <Section
        id="partnership-benefits"
        surface="ivory"
        eyebrow="Why PLUTARA"
        title="Benefits of partnering with PLUTARA."
        subtitle="Built around clarity, accessibility and genuine respect for the people taking part."
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PARTNERSHIP_BENEFITS.map((benefit, idx) => (
            <Reveal key={benefit.title} delayMs={(idx % 3) * 70}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-beige-300/80 bg-white/80 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/70">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-700">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-normal text-ink-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink-600 font-light">
                    {benefit.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 8. PARTNERSHIP ENQUIRY CALL TO ACTION */}
      <CtaBanner
        eyebrow="Partner With PLUTARA"
        title="Start a conversation about collaborating together."
        description="Whether you represent a gym, school, college, corporate team or practice as a qualified wellness professional, we would love to hear what you are looking to build."
        primaryCta={{ label: "Partner With Us", href: "/contact#partner-with-us" }}
        secondaryCta={{ label: "Explore Our Programmes", href: "/programmes" }}
      />
    </>
  );
}
