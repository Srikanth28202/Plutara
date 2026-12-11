import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { EditorialCard, MediaFrame, type CardAccent } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

interface HomeCategory {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  accent: CardAccent;
  imageSrc?: string;
}

const HOME_CATEGORIES: HomeCategory[] = [
  {
    id: "mind",
    eyebrow: "01 · Mind",
    title: "MIND",
    description:
      "Mental wellbeing, mindfulness and emotional awareness to help you slow down, reflect and find steadiness in daily life.",
    accent: "lavender",
    imageSrc: "/images/pillar-mind.jpg",
  },
  {
    id: "move",
    eyebrow: "02 · Move",
    title: "MOVE",
    description:
      "Fitness, movement, yoga and physical activity designed to build strength, ease tension and keep your body feeling capable.",
    accent: "sage",
    imageSrc: "/images/pillar-move.jpg",
  },
  {
    id: "nourish",
    eyebrow: "03 · Nourish",
    title: "NOURISH",
    description:
      "Nutrition awareness and healthier lifestyle choices rooted in everyday meals, hydration and a calmer relationship with food.",
    accent: "rose",
    imageSrc: "/images/pillar-nourish.jpg",
  },
  {
    id: "women",
    eyebrow: "04 · Women",
    title: "WOMEN",
    description:
      "Dedicated wellness experiences for women, honouring changing energy, personal balance and supportive community spaces.",
    accent: "rose",
  },
  {
    id: "kids",
    eyebrow: "05 · Kids",
    title: "KIDS",
    description:
      "Healthy habits and holistic development for children through playful movement, curiosity and early mindful routines.",
    accent: "neutral",
  },
  {
    id: "student",
    eyebrow: "06 · Student",
    title: "STUDENT",
    description:
      "Student wellbeing, stress management and personal growth to support focus, confidence and healthy daily rhythms.",
    accent: "lavender",
  },
  {
    id: "corporate",
    eyebrow: "07 · Corporate",
    title: "CORPORATE",
    description:
      "Wellness initiatives for healthier workplaces that encourage mindful breaks, movement and sustainable team habits.",
    accent: "sage",
  },
];

interface HomeProgramme {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  accent: CardAccent;
}

const HOME_PROGRAMMES: HomeProgramme[] = [
  {
    eyebrow: "1:1 Guidance",
    title: "One-on-One Wellness Mentorship",
    description:
      "Personalised guidance tailored to your routines, habits and goals so you can build meaningful change at your own pace.",
    href: "/programmes#personal-mentorship",
    accent: "champagne",
  },
  {
    eyebrow: "Fitness & Strength",
    title: "Personal Fitness Training",
    description:
      "Structured online training adapted to your fitness level, schedule and comfort, helping movement become a steady habit.",
    href: "/programmes#personal-mentorship",
    accent: "sage",
  },
  {
    eyebrow: "Shared Practice",
    title: "Group Wellness Programmes",
    description:
      "Small-group programmes that blend movement, mindfulness and practical lifestyle habits alongside a supportive cohort.",
    href: "/programmes#group-programmes",
    accent: "lavender",
  },
  {
    eyebrow: "21-Day Reset",
    title: "21-Day Wellness Challenges",
    description:
      "Focused three-week challenges built around simple daily actions, guided check-ins and encouraging community momentum.",
    href: "/programmes#wellness-challenges",
    accent: "rose",
  },
  {
    eyebrow: "Mind & Body",
    title: "Yoga & Mindfulness Sessions",
    description:
      "Guided yoga, breathwork and quiet mindfulness sessions designed to calm busy thoughts and restore physical ease.",
    href: "/wellness#mind",
    accent: "lavender",
  },
  {
    eyebrow: "For Women",
    title: "Women's Wellness Programmes",
    description:
      "Thoughtful movement, nutrition awareness and community sessions shaped around women's everyday wellbeing and life stages.",
    href: "/wellness#women",
    accent: "rose",
  },
  {
    eyebrow: "For Students",
    title: "Student Wellness Programmes",
    description:
      "Practical tools for managing study pressure, building healthy routines and staying grounded through academic transitions.",
    href: "/wellness#student",
    accent: "neutral",
  },
  {
    eyebrow: "Focused Sessions",
    title: "Weekend Workshops",
    description:
      "Interactive live workshops exploring specific themes across fitness, mindfulness, nutrition and everyday personal growth.",
    href: "/programmes#workshops",
    accent: "champagne",
  },
  {
    eyebrow: "Live Online",
    title: "Online Wellness Sessions",
    description:
      "Accessible live sessions you can join from home, making it simpler to stay connected to your wellbeing wherever you are.",
    href: "/programmes",
    accent: "sage",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section
        id="hero"
        className="relative overflow-hidden border-b border-beige-300/70 bg-beige-100 pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Hero Editorial Copy */}
            <div className="lg:col-span-6">
              <div className="animate-fade-up inline-flex items-center gap-2.5 mb-6">
                <span className="h-px w-8 bg-gold-500" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-700">
                  PLUTARA · Wellness Beyond Limits.
                </span>
              </div>

              <h1 className="animate-fade-up-delay-1 font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-normal leading-[1.06] tracking-tight text-ink-900">
                Wellness That{" "}
                <em className="italic text-sage-700">Moves With You.</em>
              </h1>

              <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-base sm:text-[17px] leading-relaxed text-ink-500 font-light">
                Life gets busy, and somewhere between responsibilities, routines
                and expectations, we often forget to take care of ourselves.
                PLUTARA brings movement, mindfulness and everyday wellness
                together to help you make time for what matters most — you.
              </p>

              <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap items-center gap-3.5">
                <Button href="/programmes" variant="primary" size="lg" withArrow>
                  Explore Our Programmes
                </Button>
                <Button
                  href="/contact#book-a-session"
                  variant="champagne"
                  size="lg"
                >
                  Begin Your Journey
                </Button>
              </div>

              {/* Quiet structural markers */}
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-beige-300/80 pt-7 max-w-lg">
                <div>
                  <span className="block font-display text-2xl text-ink-900">
                    07
                  </span>
                  <span className="mt-0.5 block text-[11px] uppercase tracking-[0.16em] text-ink-400">
                    Wellness Dimensions
                  </span>
                </div>
                <div>
                  <span className="block font-display text-2xl text-ink-900">
                    Online
                  </span>
                  <span className="mt-0.5 block text-[11px] uppercase tracking-[0.16em] text-ink-400">
                    Live &amp; 1:1 Format
                  </span>
                </div>
                <div>
                  <span className="block font-display text-2xl text-ink-900">
                    Your Pace
                  </span>
                  <span className="mt-0.5 block text-[11px] uppercase tracking-[0.16em] text-ink-400">
                    Everyday Habits
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Editorial Visual */}
            <div className="lg:col-span-6 animate-fade-up-delay-2">
              <div className="relative">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-gold-300/70 bg-beige-200">
                  <Image
                    src="/images/hero-sanctuary.jpg"
                    alt="Sunlit PLUTARA wellness sanctuary with warm linen, travertine stone, and sage botanicals"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between px-1 text-xs text-ink-400">
                  <span className="uppercase tracking-[0.16em]">
                    Personalised · Live Online · Community-Led
                  </span>
                  <span className="font-display italic text-sm text-ink-500">
                    Mind · Move · Nourish
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION – WHO WE ARE */}
      <Section
        id="introduction"
        surface="ivory"
        eyebrow="Who We Are"
        title="A Little More Care. A Little More Balance."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              <p>
                At PLUTARA, we believe feeling good should be a part of everyday
                life, not something we postpone for another day.
              </p>
              <p>
                We bring together fitness, mental wellbeing, mindful living and
                healthy lifestyle practices through programmes designed around
                real people and their everyday needs.
              </p>
              <p>
                Whether you are beginning your wellness journey or looking to
                become more consistent, we are here to make that journey a
                little easier.
              </p>
              <div className="pt-3">
                <Button href="/about" variant="outline" withArrow>
                  About PLUTARA
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-beige-300 bg-beige-100/75 p-7 sm:p-9 space-y-6">
                <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                  How PLUTARA Supports You
                </span>
                <div className="space-y-4 divide-y divide-beige-300/70">
                  <div className="pt-1">
                    <h3 className="font-display text-xl text-ink-900">
                      Mind, Body &amp; Everyday Life
                    </h3>
                    <p className="mt-1 text-sm text-ink-500 font-light">
                      Physical fitness, yoga, mindfulness, nutrition awareness
                      and personal development connected in one welcoming space.
                    </p>
                  </div>
                  <div className="pt-4">
                    <h3 className="font-display text-xl text-ink-900">
                      Delivered Live Online
                    </h3>
                    <p className="mt-1 text-sm text-ink-500 font-light">
                      Join personalised mentorship, live guided sessions, group
                      programmes, challenges and expert-led workshops from home.
                    </p>
                  </div>
                  <div className="pt-4">
                    <h3 className="font-display text-xl text-ink-900">
                      Growth at Your Own Pace
                    </h3>
                    <p className="mt-1 text-sm text-ink-500 font-light">
                      Space to understand yourself better, build steadier habits
                      and care for your wellbeing without pressure.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 3. OUR WELLNESS CATEGORIES */}
      <Section
        id="categories"
        surface="sage"
        eyebrow="Our Wellness Categories"
        title="Wellness Has Many Dimensions."
        subtitle="Explore how PLUTARA supports different parts of your wellbeing and different stages of everyday life."
        headerAction={
          <Button href="/wellness" variant="outline" withArrow>
            Explore All Categories
          </Button>
        }
      >
        {/* Foundational Pillars: Mind, Move, Nourish */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-6">
          {HOME_CATEGORIES.slice(0, 3).map((cat, idx) => (
            <Reveal key={cat.id} delayMs={idx * 80}>
              <EditorialCard
                accent={cat.accent}
                eyebrow={cat.eyebrow}
                title={cat.title}
                description={cat.description}
                imageSrc={cat.imageSrc}
                imageAlt={`${cat.title} holistic wellness at PLUTARA`}
                href={`/wellness#${cat.id}`}
                ctaLabel="Explore More"
                className="h-full"
              />
            </Reveal>
          ))}
        </div>

        {/* Dedicated Communities: Women, Kids, Student, Corporate */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_CATEGORIES.slice(3).map((cat, idx) => (
            <Reveal key={cat.id} delayMs={idx * 70}>
              <EditorialCard
                accent={cat.accent}
                eyebrow={cat.eyebrow}
                title={cat.title}
                description={cat.description}
                href={`/wellness#${cat.id}`}
                ctaLabel="Explore More"
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4. OUR PROGRAMMES */}
      <Section
        id="programmes"
        surface="ivory"
        eyebrow="Our Programmes"
        title="Find What Works for You."
        subtitle="Online programmes, sessions and workshops designed to meet you where you are."
        headerAction={
          <Button href="/programmes" variant="primary" withArrow>
            Explore Programmes
          </Button>
        }
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {HOME_PROGRAMMES.map((prog, idx) => (
            <Reveal key={prog.title} delayMs={(idx % 3) * 70}>
              <EditorialCard
                accent={prog.accent}
                eyebrow={prog.eyebrow}
                title={prog.title}
                description={prog.description}
                href={prog.href}
                ctaLabel="Learn More"
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 5. FEATURED SECTION – 21-DAY WELLNESS CHALLENGE */}
      <Section
        id="challenge"
        surface="rose"
        eyebrow="Featured · 21-Day Wellness Challenge"
        title="Small Steps. Twenty-One Days. A Fresh Start."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 rounded-3xl border border-rose-300/60 bg-beige-50/90 p-7 sm:p-11 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <MediaFrame
                src="/images/pillar-nourish.jpg"
                alt="Warm herbal tea ritual representing daily mindful habits at PLUTARA"
                aspect="landscape"
                tone="rose"
              />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
                Big changes don&apos;t always begin with big decisions.
                Sometimes, they begin with drinking enough water, moving a
                little more, getting better sleep or simply taking a moment to
                breathe.
              </p>
              <p className="text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
                Our 21-day wellness challenges are designed to help you explore
                healthier habits through simple daily activities, guided
                sessions and community support.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-2">
                {[
                  "Simple Daily Activities",
                  "Guided Online Sessions",
                  "Community Support",
                ].map((pillar) => (
                  <div
                    key={pillar}
                    className="rounded-xl border border-beige-300/80 bg-white/80 px-4 py-3 text-xs font-medium tracking-wide text-ink-800"
                  >
                    {pillar}
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-3.5">
                <Button
                  href="/programmes#wellness-challenges"
                  variant="primary"
                  size="lg"
                  withArrow
                >
                  Join the Challenge
                </Button>
                <Button href="/contact#book-a-session" variant="outline" size="lg">
                  Ask a Question
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 6. OUR PHILOSOPHY */}
      <Section
        id="philosophy"
        surface="lavender"
        eyebrow="Our Philosophy"
        title="Progress Over Perfection."
        align="center"
      >
        <Reveal>
          <div className="mx-auto max-w-3xl rounded-3xl border border-lavender-300/60 bg-beige-50/90 px-7 py-10 sm:px-12 sm:py-14 text-center space-y-5">
            <p className="font-display text-2xl sm:text-[1.7rem] leading-relaxed text-ink-900 font-normal">
              We don&apos;t believe in overnight transformations or
              one-size-fits-all routines. We believe in small, meaningful
              changes that fit into your life.
            </p>
            <div className="mx-auto h-px w-16 bg-gold-500/70" aria-hidden="true" />
            <p className="text-base sm:text-[17px] leading-relaxed text-ink-500 font-light max-w-xl mx-auto">
              Your journey doesn&apos;t have to look like anyone else&apos;s. It
              just has to feel right for you.
            </p>
          </div>
        </Reveal>
      </Section>

      {/* 7. COMMUNITY SECTION */}
      <Section
        id="community"
        surface="ivory"
        eyebrow="Community"
        title="Better Together."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 rounded-3xl border border-beige-300/80 bg-beige-100/75 p-7 sm:p-11 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
                Wellness feels different when you have people cheering you on.
                PLUTARA aims to bring individuals together through shared
                experiences, supportive communities, group activities and
                conversations that inspire growth.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                {[
                  "Shared Experiences",
                  "Group Activities",
                  "Thoughtful Conversations",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-beige-300 bg-white/80 px-4 py-1.5 text-xs tracking-wide text-ink-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-4 items-center">
                <Button
                  href="/community#join-community"
                  variant="primary"
                  size="lg"
                  withArrow
                >
                  Become Part of Our Community
                </Button>
                <Link
                  href="/partnerships"
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-sage-700 hover:text-ink-900"
                >
                  <span>Explore Partnerships</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MediaFrame
                src="/images/community-gathering.jpg"
                alt="Sunlit table set for a welcoming PLUTARA community gathering"
                aspect="landscape"
                tone="sage"
              />
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 8. FINAL CALL TO ACTION */}
      <section
        id="cta"
        className="relative border-t border-beige-300/80 bg-beige-100 py-20 md:py-28"
      >
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
          <Reveal>
            <div className="rounded-3xl border border-gold-300/80 bg-beige-50/95 px-7 py-12 sm:px-12 sm:py-16 text-center">
              <div className="inline-flex items-center justify-center gap-2.5 mb-4">
                <span className="h-px w-6 bg-gold-500" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-700">
                  Start Where You Are
                </span>
                <span className="h-px w-6 bg-gold-500" aria-hidden="true" />
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-normal leading-tight text-ink-900 max-w-2xl mx-auto">
                Your Journey Can Start Today.
              </h2>

              <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-ink-500 font-light">
                You don&apos;t need to have everything figured out. You just need
                a place to begin. Let PLUTARA be a part of your journey towards
                a healthier, happier and more balanced life.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <Button href="/programmes" variant="primary" size="lg" withArrow>
                  Explore Programmes
                </Button>
                <Button href="/contact#book-a-session" variant="outline" size="lg">
                  Begin Your Journey
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
