import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { EditorialCard, MediaFrame } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
import {
  MEMBERSHIP_TIERS,
  PROGRAMMES_LIST,
  WELLNESS_CATEGORIES,
} from "@/lib/placeholders";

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
                  Holistic Wellness Sanctuary
                </span>
              </div>

              <h1 className="animate-fade-up-delay-1 font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.06] tracking-tight text-ink-900">
                Cultivating quiet balance across{" "}
                <em className="italic text-sage-700">mind, body</em>, and daily
                living.
              </h1>

              <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-base sm:text-[17px] leading-relaxed text-ink-500 font-light">
                [Hero introduction placeholder — PLUTARA brings together mindful
                stillness, intentional movement, restorative nourishment, and
                community-led programmes designed for an international modern
                life.]
              </p>

              <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap items-center gap-3.5">
                <Button href="/programmes" variant="primary" size="lg" withArrow>
                  Explore Programmes
                </Button>
                <Button
                  href="/contact#book-a-session"
                  variant="champagne"
                  size="lg"
                >
                  Book a Session
                </Button>
                <Button href="/community#join-community" variant="ghost" size="lg">
                  Join PLUTARA
                </Button>
              </div>

              {/* Quiet structural markers */}
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-beige-300/80 pt-7 max-w-lg">
                <div>
                  <span className="block font-display text-2xl text-ink-900">
                    07
                  </span>
                  <span className="mt-0.5 block text-[11px] uppercase tracking-[0.16em] text-ink-400">
                    Wellness Pillars
                  </span>
                </div>
                <div>
                  <span className="block font-display text-2xl text-ink-900">
                    1:1 &amp; Group
                  </span>
                  <span className="mt-0.5 block text-[11px] uppercase tracking-[0.16em] text-ink-400">
                    Guided Pathways
                  </span>
                </div>
                <div>
                  <span className="block font-display text-2xl text-ink-900">
                    Global
                  </span>
                  <span className="mt-0.5 block text-[11px] uppercase tracking-[0.16em] text-ink-400">
                    Community Reach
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
                    alt="PLUTARA serene sunlit wellness sanctuary placeholder"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                {/* Quiet caption plaque */}
                <div className="mt-4 flex items-center justify-between px-1 text-xs text-ink-400">
                  <span className="uppercase tracking-[0.16em]">
                    [Placeholder Sanctuary Imagery]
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

      {/* 2. SHORT BRAND INTRODUCTION */}
      <Section
        id="introduction"
        surface="ivory"
        eyebrow="Brand Philosophy"
        title="An integrated approach to contemporary wellbeing."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              <p>
                [Brand introduction placeholder — PLUTARA is conceived as a
                welcoming, refined ecosystem where holistic health feels
                grounded, accessible, and deeply human rather than clinical or
                prescriptive.]
              </p>
              <p>
                [Paragraph placeholder — By uniting contemplative mind practices,
                restorative physical movement, and nourishing rituals across
                every stage of life, PLUTARA supports individuals, families,
                educators, and organisations worldwide.]
              </p>
              <div className="pt-3">
                <Button href="/about" variant="outline" withArrow>
                  Read Our Story
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-beige-300 bg-beige-100/75 p-7 sm:p-9 space-y-6">
                <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                  Core Ethos Placeholders
                </span>
                <div className="space-y-4 divide-y divide-beige-300/70">
                  <div className="pt-1">
                    <h3 className="font-display text-xl text-ink-900">
                      Whole-Person Care
                    </h3>
                    <p className="mt-1 text-sm text-ink-500 font-light">
                      [Brief placeholder note on connecting mental, physical, and
                      nutritional rhythms.]
                    </p>
                  </div>
                  <div className="pt-4">
                    <h3 className="font-display text-xl text-ink-900">
                      Across Every Life Stage
                    </h3>
                    <p className="mt-1 text-sm text-ink-500 font-light">
                      [Brief placeholder note on supporting youth, students,
                      women, and workplaces.]
                    </p>
                  </div>
                  <div className="pt-4">
                    <h3 className="font-display text-xl text-ink-900">
                      International Community
                    </h3>
                    <p className="mt-1 text-sm text-ink-500 font-light">
                      [Brief placeholder note on culturally thoughtful, borderless
                      practice.]
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 3. WELLNESS CATEGORIES */}
      <Section
        id="categories"
        surface="sage"
        eyebrow="Our Wellness"
        title="Seven dimensions of holistic living."
        subtitle="[Section intro placeholder — Explore how PLUTARA structures care across foundational practices and dedicated life-stage pathways.]"
        headerAction={
          <Button href="/wellness" variant="outline" withArrow>
            All Wellness Pillars
          </Button>
        }
      >
        {/* Top 3 Core Pillars with Imagery */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-6">
          {WELLNESS_CATEGORIES.slice(0, 3).map((cat, idx) => (
            <Reveal key={cat.id} delayMs={idx * 80}>
              <EditorialCard
                accent={cat.accent}
                eyebrow={cat.eyebrow}
                title={cat.title}
                description={cat.summary}
                imageSrc={cat.imageSrc}
                imageAlt={`${cat.title} wellness placeholder`}
                href={`/wellness#${cat.id}`}
                ctaLabel={`Explore ${cat.title}`}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>

        {/* Remaining 4 Life-Stage & Organisational Pillars */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WELLNESS_CATEGORIES.slice(3).map((cat, idx) => (
            <Reveal key={cat.id} delayMs={idx * 70}>
              <EditorialCard
                accent={cat.accent}
                eyebrow={cat.eyebrow}
                title={cat.title}
                description={cat.summary}
                href={`/wellness#${cat.id}`}
                ctaLabel={`Explore ${cat.title}`}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4. FEATURED PROGRAMMES */}
      <Section
        id="programmes"
        surface="ivory"
        eyebrow="Featured Programmes"
        title="Structured pathways for steady transformation."
        subtitle="[Section intro placeholder — Thoughtfully paced formats ranging from private mentorship to collaborative group immersions.]"
        headerAction={
          <Button href="/programmes" variant="primary" withArrow>
            Explore Programmes
          </Button>
        }
      >
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {PROGRAMMES_LIST.map((prog, idx) => (
            <Reveal key={prog.id} delayMs={idx * 80}>
              <EditorialCard
                accent={prog.accent}
                eyebrow={prog.format}
                meta={prog.duration}
                title={prog.title}
                description={prog.summary}
                imageSrc={prog.imageSrc}
                imageAlt={`${prog.title} placeholder`}
                href={`/programmes#${prog.id}`}
                ctaLabel="View Pathway"
                className="h-full"
              >
                <ul className="space-y-2 border-t border-beige-300/60 pt-4 text-xs sm:text-sm text-ink-700 font-light">
                  {prog.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </EditorialCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 5. MEMBERSHIP PLANS */}
      <Section
        id="memberships"
        surface="lavender"
        eyebrow="Memberships"
        title="Consistent sanctuary access, tailored to your rhythm."
        subtitle="[Pricing & tier overview placeholder — Actual pricing, currency options, and billing schedules will be added once finalised.]"
        align="center"
      >
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {MEMBERSHIP_TIERS.map((tier, idx) => (
            <Reveal key={tier.name} delayMs={idx * 90}>
              <div
                className={`flex h-full flex-col justify-between rounded-3xl border p-8 transition-all duration-300 ${
                  tier.featured
                    ? "border-gold-500 bg-beige-50 shadow-[0_18px_40px_-20px_rgba(30,35,31,0.12)]"
                    : "border-lavender-300/60 bg-white/75"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-sage-700">
                      {tier.name}
                    </span>
                    {tier.featured && (
                      <span className="rounded-full border border-gold-500/60 bg-gold-100 px-3 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-gold-700">
                        Signature
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-ink-500 font-light">
                    {tier.tagline}
                  </p>

                  <div className="mt-6 border-y border-beige-300/70 py-5">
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
                          aria-hidden="true"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <Button
                    href="/programmes#memberships"
                    variant={tier.featured ? "primary" : "outline"}
                    className="w-full"
                  >
                    Inquire About Tier
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 6. TESTIMONIALS SECTION */}
      <Section
        id="testimonials"
        surface="rose"
        eyebrow="Community Voices"
        title="Reflections from the PLUTARA circle."
        subtitle="[Placeholder testimonial cards — Verified member and partner reflections will be published here once provided.]"
        headerAction={
          <Button href="/community#member-stories" variant="outline" withArrow>
            Member Stories
          </Button>
        }
      >
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {[1, 2, 3].map((slot, idx) => (
            <Reveal key={slot} delayMs={idx * 80}>
              <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-rose-300/50 bg-beige-50/85 p-7 sm:p-8">
                <div>
                  <span
                    className="font-display text-4xl leading-none text-gold-500"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <p className="mt-2 font-display text-xl italic leading-relaxed text-ink-900">
                    [Placeholder Testimonial {slot} — Authentic reflection on a
                    member&apos;s holistic experience, programme rhythm, or
                    personal shift with PLUTARA.]
                  </p>
                </div>

                <footer className="mt-7 border-t border-beige-300/70 pt-4">
                  <div className="text-sm font-medium text-ink-900">
                    [Member Name Placeholder]
                  </div>
                  <div className="text-xs tracking-wide text-ink-400">
                    [Programme / City Placeholder]
                  </div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>

        {/* Visual Partnership Teaser Strip */}
        <Reveal delayMs={120}>
          <div className="mt-14 grid grid-cols-1 gap-8 rounded-3xl border border-beige-300/80 bg-beige-50/90 p-7 sm:p-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <MediaFrame
                src="/images/community-gathering.jpg"
                alt="PLUTARA community gathering table placeholder"
                aspect="landscape"
                tone="rose"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                Partnerships &amp; Community
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-normal text-ink-900">
                Collaborating with studios, campuses, and organisations.
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-ink-500 font-light">
                [Placeholder overview — Beyond individual practice, PLUTARA
                partners with gyms, schools, colleges, corporate teams, and
                independent wellness practitioners.]
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/partnerships"
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-sage-700 hover:text-ink-900"
                >
                  <span>Explore Partnerships</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </Link>
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-ink-700 hover:text-ink-900"
                >
                  <span>Visit Wellness Journal</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 7. CALL TO ACTION */}
      <CtaBanner />
    </>
  );
}
