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
    "Discover PLUTARA's story, vision, mission, philosophy, founder's note from Amulya Divakar, and core values.",
};

const ABOUT_ANCHORS = [
  { label: "Our Story", href: "#our-story" },
  { label: "Vision & Mission", href: "#vision-mission" },
  { label: "What Wellness Means", href: "#what-wellness-means" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Founder's Note", href: "#founder" },
  { label: "Team & Mentors", href: "#our-team" },
  { label: "Our Values", href: "#our-values" },
];

const MISSION_AIMS = [
  "Encourage healthier lifestyles through accessible fitness and wellness programmes.",
  "Promote mental wellbeing and mindfulness.",
  "Make nutrition and healthy habits easier to understand.",
  "Create dedicated wellness experiences for women, children and students.",
  "Introduce wellness initiatives into educational institutions and workplaces.",
  "Collaborate with passionate professionals to create meaningful experiences.",
];

const PHILOSOPHY_PRINCIPLES = [
  {
    number: "01",
    title: "WELLNESS IS HOLISTIC",
    description:
      "Taking care of the mind and body together creates a more balanced approach to living.",
  },
  {
    number: "02",
    title: "SMALL STEPS MATTER",
    description:
      "Lasting change often begins with simple habits repeated consistently.",
  },
  {
    number: "03",
    title: "EVERY JOURNEY IS DIFFERENT",
    description:
      "There is no single routine or definition of wellness that works for everyone.",
  },
  {
    number: "04",
    title: "GROWTH HAPPENS TOGETHER",
    description:
      "A supportive environment can make the journey more meaningful.",
  },
  {
    number: "05",
    title: "WELLNESS SHOULD BE ACCESSIBLE",
    description:
      "Everyone deserves the opportunity to understand and prioritise their wellbeing.",
  },
];

const TEAM_PLACEHOLDERS = [
  {
    role: "Fitness & Movement",
    tone: "sage" as const,
  },
  {
    role: "Yoga & Mindfulness",
    tone: "lavender" as const,
  },
  {
    role: "Nutrition Awareness",
    tone: "rose" as const,
  },
  {
    role: "Mental Wellbeing & Mentorship",
    tone: "beige" as const,
  },
];

const CORE_VALUES = [
  {
    title: "EMPATHY",
    description: "Understanding every individual's journey with care.",
    surface: "bg-rose-50/75 border-rose-200/70",
  },
  {
    title: "INTEGRITY",
    description: "Building trust through honesty and transparency.",
    surface: "bg-sage-50/75 border-sage-200/70",
  },
  {
    title: "INCLUSIVITY",
    description: "Making everyone feel welcome.",
    surface: "bg-lavender-50/80 border-lavender-200/70",
  },
  {
    title: "GROWTH",
    description: "Encouraging continuous learning and development.",
    surface: "bg-gold-100/45 border-gold-300/70",
  },
  {
    title: "COMMUNITY",
    description: "Growing stronger through meaningful connections.",
    surface: "bg-sage-50/75 border-sage-200/70",
  },
  {
    title: "CONSISTENCY",
    description: "Valuing small efforts and sustainable habits.",
    surface: "bg-beige-100/80 border-beige-300/80",
  },
  {
    title: "INNOVATION",
    description: "Finding better and more engaging ways to promote wellness.",
    surface: "bg-lavender-50/80 border-lavender-200/70",
  },
  {
    title: "PURPOSE",
    description: "Creating experiences that make a meaningful difference.",
    surface: "bg-rose-50/75 border-rose-200/70",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About PLUTARA"
        title="Bringing care back to everyday living."
        description="PLUTARA brings together fitness, mental wellbeing, nutrition, yoga, mindfulness and personal development in a welcoming space designed around real life."
        anchors={ABOUT_ANCHORS}
        primaryCta={{ label: "Explore Programmes", href: "/programmes" }}
        secondaryCta={{ label: "Begin Your Journey", href: "/contact#book-a-session" }}
        surface="beige"
      />

      {/* 1. OUR STORY */}
      <Section
        id="our-story"
        surface="ivory"
        eyebrow="Our Story"
        title="A Thought That Grew Into a Purpose."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              <p>
                PLUTARA began with a simple thought: what if taking care of
                ourselves became as important as everything else we do?
              </p>
              <p>
                In our everyday lives, we often get caught up in work, studies,
                responsibilities and expectations. Somewhere along the way, our
                own wellbeing takes a back seat.
              </p>
              <p>
                We wanted to create something that brings attention back to what
                truly matters — our mind, our body and the way we live.
              </p>
              <p className="font-display text-2xl italic text-sage-700 py-1">
                That thought became PLUTARA.
              </p>
              <p>
                We are building a holistic wellness platform that brings
                together fitness, mental wellbeing, nutrition, yoga, mindfulness
                and personal development.
              </p>
              <p>
                From individual wellness journeys to programmes for women,
                children, students and organisations, our aim is to make
                wellness more accessible, engaging and part of everyday life.
              </p>
              <p>
                We are at the beginning of this journey, but our purpose is
                clear: to help people make time for themselves and grow towards
                healthier, more balanced lives.
              </p>
            </div>

            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <MediaFrame
                src="/images/hero-sanctuary.jpg"
                alt="Warm sunlit PLUTARA wellness sanctuary with linen curtains and botanical stems"
                caption="Mindful habits, movement and daily balance shaped around real life."
                aspect="portrait"
                tone="beige"
              />
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 2 & 3. OUR VISION & OUR MISSION */}
      <Section
        id="vision-mission"
        surface="sage"
        eyebrow="Vision & Mission"
        title="Where we are going, and how we walk there."
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 2. OUR VISION */}
          <Reveal className="lg:col-span-5">
            <div
              id="our-vision"
              className="flex h-full flex-col justify-between rounded-3xl border border-sage-300/60 bg-beige-50/90 p-8 sm:p-10"
            >
              <div>
                <span className="inline-block text-[11px] font-medium uppercase tracking-[0.2em] text-sage-700">
                  Our Vision
                </span>
                <h3 className="mt-3 font-display text-3xl sm:text-[2.15rem] font-normal leading-tight text-ink-900">
                  A Healthier World Begins With Us.
                </h3>
                <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-ink-600 font-light">
                  <p>
                    To create a world where holistic wellness is an essential
                    part of everyday living.
                  </p>
                  <p>
                    We envision communities where people feel empowered to care
                    for their physical health, mental wellbeing and personal
                    growth without treating them as separate priorities.
                  </p>
                  <p>
                    We aspire to make wellness accessible to individuals of
                    different ages, backgrounds and lifestyles.
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-beige-300/70 pt-5 text-xs uppercase tracking-[0.16em] text-gold-700">
                Everyday Living · Accessible Care
              </div>
            </div>
          </Reveal>

          {/* 3. OUR MISSION */}
          <Reveal delayMs={90} className="lg:col-span-7">
            <div
              id="our-mission"
              className="h-full rounded-3xl border border-gold-300/70 bg-beige-50/90 p-8 sm:p-10"
            >
              <span className="inline-block text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                Our Mission
              </span>
              <h3 className="mt-3 font-display text-3xl sm:text-[2.15rem] font-normal leading-tight text-ink-900">
                Making Wellness a Part of Everyday Life.
              </h3>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-ink-600 font-light">
                Our mission is to bring different dimensions of wellbeing
                together through meaningful programmes, personalised guidance
                and supportive communities.
              </p>

              <div className="mt-6 border-t border-beige-300/70 pt-6">
                <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-sage-700 mb-4">
                  We Aim To
                </span>
                <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {MISSION_AIMS.map((aim) => (
                    <li
                      key={aim}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-700 font-light"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                        aria-hidden="true"
                      />
                      <span>{aim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 4. WHAT WELLNESS MEANS TO PLUTARA */}
      <Section
        id="what-wellness-means"
        surface="ivory"
        eyebrow="What Wellness Means to PLUTARA"
        title="It Is More Than Just Being Fit."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <MediaFrame
                src="/images/pillar-move.jpg"
                alt="Sunlit movement studio with warm oak flooring and sage limewash wall"
                aspect="landscape"
                tone="sage"
              />
            </div>

            <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              <p>
                At PLUTARA, wellness is not measured only by how much you
                exercise or what you eat.
              </p>
              <p>
                It is also about how you feel when you wake up, how you manage
                everyday challenges, how you connect with people and how you
                make time for yourself.
              </p>
              <p>
                We see wellness as a connection between physical fitness, mental
                wellbeing, emotional awareness, nutrition and lifestyle.
              </p>
              <p>
                Because feeling good should be about more than looking good.
              </p>

              <blockquote className="mt-6 rounded-2xl border border-gold-300/80 bg-gold-100/45 px-6 py-5 sm:px-8 sm:py-6">
                <p className="font-display text-2xl sm:text-3xl italic font-normal text-ink-900">
                  &ldquo;Wellness is not a destination. It is a way of
                  living.&rdquo;
                </p>
              </blockquote>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 5. OUR PHILOSOPHY */}
      <Section
        id="philosophy"
        surface="beige"
        eyebrow="Our Philosophy"
        title="Progress Over Perfection."
        subtitle="Five quiet principles that guide every programme, session and community space at PLUTARA."
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PHILOSOPHY_PRINCIPLES.map((principle, idx) => (
            <Reveal
              key={principle.title}
              delayMs={idx * 70}
              className={idx === 4 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <article className="flex h-full flex-col justify-between rounded-2xl border border-beige-300/90 bg-beige-50/90 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/80">
                <div>
                  <span className="font-display text-3xl font-light text-gold-700">
                    {principle.number}
                  </span>
                  <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-sage-700">
                    {principle.title}
                  </h3>
                  <p className="mt-3 font-display text-2xl font-normal leading-snug text-ink-900">
                    {principle.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 6. FOUNDER'S MESSAGE */}
      <Section
        id="founder"
        surface="lavender"
        eyebrow="Founder's Message"
        title="A Personal Note From Our Founder."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start rounded-3xl border border-lavender-300/60 bg-beige-50/95 p-7 sm:p-12">
            {/* Clean Founder Image Placeholder (no generated portrait) */}
            <div className="lg:col-span-5">
              <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-2xl border border-lavender-300/70 bg-lavender-100/60 p-8 text-center">
                <span className="h-px w-12 bg-gold-500/80 mb-4" />
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-400">
                  Founder Photograph Placeholder
                </span>
                <p className="mt-2 font-display text-2xl text-ink-700">
                  Amulya Divakar
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ink-400">
                  Founder &amp; CEO, PLUTARA
                </p>
              </div>
            </div>

            {/* Founder Letter */}
            <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              <p>
                PLUTARA is an idea that means a lot to me because it represents
                something I genuinely believe in — the importance of taking care
                of ourselves while growing through life.
              </p>
              <p>
                I have always felt that personal growth goes beyond academic
                achievements and professional success. It also comes from
                understanding ourselves, building healthy habits and learning to
                find balance.
              </p>
              <p>
                I wanted to create a platform that brings different aspects of
                wellness together and makes them approachable for everyday
                people.
              </p>
              <p>
                There is a lot to learn and build, and I see PLUTARA as a
                journey that will grow through the people, professionals and
                communities who become a part of it.
              </p>
              <p>
                I hope PLUTARA becomes a space where people feel encouraged to
                start, supported along the way and proud of their progress.
              </p>
              <p className="font-display text-xl italic text-ink-900 pt-1">
                Thank you for being a part of the beginning.
              </p>

              <div className="border-t border-beige-300/80 pt-5 mt-6">
                <div className="font-display text-2xl font-normal text-ink-900">
                  Amulya Divakar
                </div>
                <div className="mt-0.5 text-xs uppercase tracking-[0.18em] text-gold-700">
                  Founder &amp; CEO, PLUTARA
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 7. OUR TEAM & MENTORS */}
      <Section
        id="our-team"
        surface="ivory"
        eyebrow="Our Team & Mentors"
        title="Different Expertise. One Shared Purpose."
      >
        <Reveal>
          <div className="max-w-3xl space-y-4 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light mb-12">
            <p>
              Wellness brings together different areas of knowledge, and we
              believe meaningful experiences come from the people who contribute
              to them.
            </p>
            <p>
              PLUTARA aims to collaborate with fitness trainers, yoga
              instructors, nutrition professionals, mental health professionals
              and wellness mentors who share our commitment to responsible and
              accessible wellbeing.
            </p>
            <p>
              Together, we aim to create programmes that are thoughtful,
              engaging and centred around individual needs.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_PLACEHOLDERS.map((slot, idx) => (
            <Reveal key={slot.role} delayMs={idx * 70}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-beige-300/80 bg-white/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/70">
                <div>
                  <MediaFrame
                    alt={`${slot.role} Profile Placeholder`}
                    aspect="portrait"
                    tone={slot.tone}
                  />
                  <div className="mt-5">
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-sage-700">
                      {slot.role}
                    </span>
                    <h3 className="mt-1.5 font-display text-2xl text-ink-900">
                      [Practitioner Profile]
                    </h3>
                    <p className="mt-2 text-sm text-ink-500 font-light leading-relaxed">
                      Profile details and practitioner introduction will be
                      shared here as our collective grows.
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={140}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-beige-300/80 bg-beige-100/70 px-6 py-5">
            <p className="text-sm text-ink-700 font-light">
              Are you a wellness professional interested in collaborating with
              PLUTARA?
            </p>
            <Button href="/contact#partner-with-us" variant="outline" size="sm" withArrow>
              Connect With Us
            </Button>
          </div>
        </Reveal>
      </Section>

      {/* 8. OUR VALUES */}
      <Section
        id="our-values"
        surface="rose"
        eyebrow="Our Values"
        title="What We Stand For."
        subtitle="The principles that shape every interaction, programme and partnership."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((val, idx) => (
            <Reveal key={val.title} delayMs={(idx % 4) * 60}>
              <article
                className={`flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 ${val.surface}`}
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage-700">
                    {val.title}
                  </span>
                  <p className="mt-3 font-display text-xl sm:text-[1.35rem] font-normal leading-snug text-ink-900">
                    {val.description}
                  </p>
                </div>
                <span
                  className="mt-6 block h-px w-8 bg-gold-500/70"
                  aria-hidden="true"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBanner
        eyebrow="Explore PLUTARA"
        title="Begin at a pace that feels right for you."
        description="Explore our online wellness programmes, guided sessions and 21-day challenges designed around everyday living."
      />
    </>
  );
}
