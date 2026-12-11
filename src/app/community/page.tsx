import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { EditorialCard, MediaFrame } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Join the PLUTARA wellness community for online group activities, 21-day challenges, yoga and mindfulness gatherings, and weekend workshops.",
};

const COMMUNITY_ANCHORS = [
  { label: "Why Community", href: "#community-intro" },
  { label: "Events & Activities", href: "#events" },
  { label: "Experiences", href: "#community-experiences" },
  { label: "Benefits", href: "#community-benefits" },
  { label: "Member Stories", href: "#member-stories" },
  { label: "Gallery", href: "#gallery" },
  { label: "Join Our Community", href: "#join-community" },
];

const UPCOMING_ACTIVITIES = [
  {
    eyebrow: "Live Virtual Gatherings",
    meta: "Planned Online Format",
    title: "Online Wellness Events",
    description:
      "Open-access virtual gatherings bringing members together for seasonal check-ins, panel conversations and introductory sessions.",
    accent: "sage" as const,
  },
  {
    eyebrow: "Shared Movement",
    meta: "Small-Group Live",
    title: "Group Fitness Activities",
    description:
      "Guided home workout sessions designed to help participants build strength, mobility and steady movement habits alongside others.",
    accent: "neutral" as const,
  },
  {
    eyebrow: "Stillness & Breath",
    meta: "Live Online Circle",
    title: "Yoga & Mindfulness Gatherings",
    description:
      "Beginner-friendly yoga, breathing exercises and quiet mindfulness sessions created to help you pause and reset together.",
    accent: "lavender" as const,
  },
  {
    eyebrow: "Deep-Dive Learning",
    meta: "Weekend Live Format",
    title: "Weekend Workshops",
    description:
      "Interactive expert-led workshops exploring practical topics across fitness, nutrition awareness, mental wellbeing and personal growth.",
    accent: "champagne" as const,
  },
  {
    eyebrow: "Daily Momentum",
    meta: "21-Day Rhythm",
    title: "21-Day Wellness Challenges",
    description:
      "Guided three-week challenges built around simple daily actions, digital habit tracking and community prompts.",
    accent: "rose" as const,
  },
  {
    eyebrow: "Two-Way Dialogue",
    meta: "Interactive Sessions",
    title: "Interactive Wellness Sessions",
    description:
      "Participatory Q&As, reflection circles and habit-planning sessions where questions and everyday experiences are shared openly.",
    accent: "sage" as const,
  },
];

const COMMUNITY_EXPERIENCES = [
  {
    eyebrow: "01 · Shared Cohorts",
    title: "Group Wellness Programmes",
    description:
      "Structured multi-week cohorts combining fitness, yoga, nutrition education and guided discussions so steady habits feel easier to keep.",
  },
  {
    eyebrow: "02 · Youth & Campus Life",
    title: "Student Wellness Activities",
    description:
      "Supportive sessions and group challenges helping students balance academic responsibilities, stress management and everyday routines.",
  },
  {
    eyebrow: "03 · Supportive Spaces",
    title: "Women's Wellness Initiatives",
    description:
      "Dedicated online circles and workshops centred on movement, self-care, nutrition awareness and emotional wellbeing across life stages.",
  },
  {
    eyebrow: "04 · Everyday Habits",
    title: "Lifestyle Development Activities",
    description:
      "Practical group exercises around time management, sleep routines, consistency and personal growth designed for real schedules.",
  },
  {
    eyebrow: "05 · Connected Anywhere",
    title: "Online Community Engagement",
    description:
      "Ongoing check-ins, shared challenge prompts and thoughtful conversations connecting participants from different cities and timezones.",
  },
];

const COMMUNITY_BENEFITS = [
  {
    title: "Motivation and Accountability",
    description:
      "Showing up becomes simpler when you share a gentle rhythm with people working towards steadier habits alongside you.",
  },
  {
    title: "Learning From Wellness Professionals",
    description:
      "Direct access to trainers, yoga practitioners, nutritionists and mental wellbeing mentors in approachable live formats.",
  },
  {
    title: "Positive Social Connections",
    description:
      "Meet thoughtful, encouraging people in a welcoming space free from comparison or pressure.",
  },
  {
    title: "Shared Learning Experiences",
    description:
      "Hear how others navigate busy days, build routines and apply practical wellness ideas in everyday life.",
  },
  {
    title: "Encouragement Towards Healthier Habits",
    description:
      "Celebrate small, consistent steps rather than chasing overnight results or rigid expectations.",
  },
];

const GALLERY_SLOTS = [
  {
    src: "/images/community-gathering.jpg",
    alt: "Sunlit sanctuary table representing future PLUTARA community workshops",
    title: "Online Workshop & Gathering Highlights",
    caption:
      "Future highlights from weekend workshops, interactive Q&As and live community sessions will appear here.",
    tone: "rose" as const,
  },
  {
    src: "/images/pillar-move.jpg",
    alt: "Minimalist movement studio representing upcoming group fitness and yoga circles",
    title: "Group Fitness & Yoga Circles",
    caption:
      "Reserved for moments from guided group workouts, yoga gatherings and 21-day wellness challenges.",
    tone: "sage" as const,
  },
  {
    src: "/images/pillar-nourish.jpg",
    alt: "Herbal tea ritual representing everyday mindful habits and reflections",
    title: "Everyday Habits & Programme Moments",
    caption:
      "Space for participant habit milestones, nourishment workshops and seasonal community activities.",
    tone: "beige" as const,
  },
];

export default function CommunityPage() {
  return (
    <>
      {/* 1. COMMUNITY INTRODUCTION */}
      <PageHeader
        eyebrow="PLUTARA · Wellness Beyond Limits."
        title="Better habits feel lighter when we grow together."
        description="The PLUTARA community is being built as a welcoming, judgement-free space where people can connect, share everyday experiences, take part in guided activities and encourage one another at their own pace."
        anchors={COMMUNITY_ANCHORS}
        primaryCta={{ label: "Join Our Community", href: "#join-community" }}
        secondaryCta={{ label: "Explore Programmes", href: "/programmes" }}
        surface="rose"
      />

      <Section
        id="community-intro"
        surface="ivory"
        eyebrow="01 · Community Introduction"
        title="Why shared wellness experiences matter."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              <p>
                Starting a new routine on your own can easily lose momentum when
                work, study or family responsibilities pile up. Shared wellness
                experiences turn individual intentions into something warmer and
                more consistent.
              </p>
              <p>
                Within PLUTARA, community is not about competition or comparing
                progress. It is a thoughtful space to show up as you are, learn
                alongside others and celebrate small daily efforts.
              </p>
              <p>
                You can become part of the community by joining upcoming online
                group programmes, registering interest for a 21-day wellness
                challenge or connecting with us for upcoming weekend workshops.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-rose-200/80 bg-rose-50/75 p-7 sm:p-9 space-y-4">
                <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                  How to Take Part
                </span>
                <ul className="space-y-3 text-sm text-ink-700 font-light">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-700" />
                    <span>
                      Join live online group sessions and weekend workshops as
                      cohorts open.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-700" />
                    <span>
                      Take part in guided 21-day wellness challenges with daily
                      community prompts.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-700" />
                    <span>
                      Share your details through Contact to receive invitations
                      when new circles open.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 2. WELLNESS EVENTS & ACTIVITIES */}
      <Section
        id="events"
        surface="sage"
        eyebrow="02 · Wellness Events & Activities"
        title="Upcoming online gatherings and shared practices."
        subtitle="As PLUTARA launches its online calendar, these planned community formats will be open for registration."
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {UPCOMING_ACTIVITIES.map((activity, idx) => (
            <Reveal key={activity.title} delayMs={(idx % 3) * 70}>
              <EditorialCard
                accent={activity.accent}
                eyebrow={activity.eyebrow}
                meta={activity.meta}
                title={activity.title}
                description={activity.description}
                href="/contact#enquiry-form"
                ctaLabel="Register Interest"
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 3. OUR COMMUNITY EXPERIENCES */}
      <Section
        id="community-experiences"
        surface="ivory"
        eyebrow="03 · Our Community Experiences"
        title="Ways PLUTARA plans to bring people together."
        subtitle="Designed to support different stages of life while keeping connection practical and accessible online."
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_EXPERIENCES.map((exp, idx) => (
            <Reveal
              key={exp.title}
              delayMs={(idx % 3) * 70}
              className={idx === 4 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <article className="flex h-full flex-col justify-between rounded-2xl border border-beige-300/85 bg-beige-50/90 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/75">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-700">
                    {exp.eyebrow}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-normal text-ink-900">
                    {exp.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink-600 font-light">
                    {exp.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4. COMMUNITY BENEFITS */}
      <Section
        id="community-benefits"
        surface="beige"
        eyebrow="04 · Community Benefits"
        title="What makes a supportive circle meaningful."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {COMMUNITY_BENEFITS.map((benefit, idx) => (
            <Reveal key={benefit.title} delayMs={idx * 65}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-beige-300/90 bg-white/80 p-6">
                <div>
                  <span className="font-display text-2xl text-gold-700">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-normal leading-snug text-ink-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600 font-light">
                    {benefit.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 5. COMMUNITY STORIES (Strictly Placeholder Slots) */}
      <Section
        id="member-stories"
        surface="lavender"
        eyebrow="05 · Community Stories"
        title="Reflections from future PLUTARA participants."
        subtitle="Genuine member stories and testimonials will be featured here as participants complete programmes and share their experiences."
      >
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {[1, 2, 3].map((slot, idx) => (
            <Reveal key={slot} delayMs={idx * 80}>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-dashed border-lavender-300/80 bg-beige-50/90 p-7 sm:p-8">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                    Participant Story Slot 0{slot} · Placeholder
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-normal text-ink-900">
                    [Member Reflection Headline Placeholder]
                  </h3>
                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-ink-500 font-light">
                    [Placeholder — Reserved for a real participant story shared
                    with permission after taking part in a PLUTARA programme,
                    session or 21-day challenge.]
                  </p>
                </div>

                <div className="mt-6 border-t border-beige-300/70 pt-4 text-xs text-ink-400">
                  <div className="font-medium text-ink-700">
                    [Participant Name Placeholder]
                  </div>
                  <div className="mt-0.5">[Programme / Location Placeholder]</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 6. COMMUNITY GALLERY */}
      <Section
        id="gallery"
        surface="ivory"
        eyebrow="06 · Community Gallery"
        title="A visual home for upcoming gatherings and highlights."
        subtitle="These editorial frames are prepared for photographs from future online workshops, group sessions and community milestones."
      >
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {GALLERY_SLOTS.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 75}>
              <article className="space-y-4">
                <MediaFrame
                  src={item.src}
                  alt={item.alt}
                  aspect="portrait"
                  tone={item.tone}
                />
                <div className="px-1">
                  <h3 className="font-display text-2xl font-normal text-ink-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500 font-light">
                    {item.caption}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 7. JOIN OUR COMMUNITY */}
      <Section
        id="join-community"
        surface="sage"
        eyebrow="07 · Join Our Community"
        title="Come grow alongside us."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 rounded-3xl border border-sage-300/60 bg-beige-50/95 p-8 sm:p-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-display text-3xl font-normal text-ink-900">
                Become part of the PLUTARA circle from the beginning.
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-ink-600 font-light">
                Whether you are curious about a 21-day wellness challenge,
                hoping to join a live yoga or fitness group, or simply looking
                for thoughtful encouragement around everyday habits, we would love
                to welcome you.
              </p>
              <div className="pt-2 flex flex-wrap gap-3.5">
                <Button href="/contact#enquiry-form" variant="primary" withArrow>
                  Connect With Us
                </Button>
                <Button href="/programmes#wellness-challenges" variant="outline">
                  Explore 21-Day Challenges
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-beige-300 bg-white/85 p-6 space-y-3">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-700">
                  Upcoming Invitations
                </span>
                <ul className="space-y-2.5 text-sm text-ink-700 font-light">
                  <li>Early notice for upcoming 21-day challenges</li>
                  <li>Invitations to weekend online workshops</li>
                  <li>Updates on new group wellness cohorts</li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <CtaBanner />
    </>
  );
}
