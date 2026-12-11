import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { MediaFrame } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Our Wellness",
  description:
    "Different aspects of wellbeing. One connected journey. Explore PLUTARA's five wellness dimensions and dedicated spaces.",
};

const WELLNESS_ANCHORS = [
  { label: "Mental Wellness", href: "#mind" },
  { label: "Physical Fitness", href: "#move" },
  { label: "Nutrition", href: "#nourish" },
  { label: "Yoga & Mindfulness", href: "#yoga-mindfulness" },
  { label: "Lifestyle Development", href: "#lifestyle-development" },
  { label: "Women", href: "#women" },
  { label: "Kids", href: "#kids" },
  { label: "Student", href: "#student" },
  { label: "Corporate", href: "#corporate" },
];

interface WellnessDimension {
  id: string;
  number: string;
  title: string;
  description: string;
  focus: string[];
  imageSrc: string;
  imageAlt: string;
  surfaceClass: string;
  cardClass: string;
  tone: "sage" | "beige" | "lavender" | "rose";
  aspect: "landscape" | "portrait";
  ctaHref: string;
  ctaLabel: string;
}

const FIVE_DIMENSIONS: WellnessDimension[] = [
  {
    id: "mind",
    number: "01",
    title: "Mental Wellness",
    description:
      "Take time to understand your mind, manage everyday stress and develop a healthier relationship with yourself.",
    focus: [
      "Mindfulness practices.",
      "Guided meditation.",
      "Mental wellbeing mentorship.",
      "Stress-management awareness.",
      "Emotional wellbeing activities.",
    ],
    imageSrc: "/images/pillar-mind.jpg",
    imageAlt: "Quiet mindfulness still life with sandstone dish and dried lavender",
    surfaceClass: "bg-lavender-50",
    cardClass: "border-lavender-200/90 bg-white/85",
    tone: "lavender",
    aspect: "portrait",
    ctaHref: "/programmes#personal-mentorship",
    ctaLabel: "Explore Mentorship",
  },
  {
    id: "move",
    number: "02",
    title: "Physical Fitness",
    description:
      "Find movement that feels right for your body, your goals and your daily routine.",
    focus: [
      "Personal fitness training.",
      "Guided workout sessions.",
      "Home fitness programmes.",
      "Strength and mobility activities.",
      "Fitness habit development.",
    ],
    imageSrc: "/images/pillar-move.jpg",
    imageAlt: "Sunlit minimalist movement studio with oak floor and cotton mat",
    surfaceClass: "bg-sage-50",
    cardClass: "border-sage-200/90 bg-white/85",
    tone: "sage",
    aspect: "landscape",
    ctaHref: "/programmes#personal-mentorship",
    ctaLabel: "Personal Fitness Training",
  },
  {
    id: "nourish",
    number: "03",
    title: "Nutrition",
    description:
      "Build a healthier relationship with food through awareness, practical guidance and sustainable eating habits.",
    focus: [
      "Nutrition guidance.",
      "Healthy eating awareness.",
      "Balanced meal education.",
      "Everyday food habits.",
      "Personalised nutrition support where appropriate.",
    ],
    imageSrc: "/images/pillar-nourish.jpg",
    imageAlt: "Stoneware teapot with herbal tea, fresh sage leaves and rose petals on linen",
    surfaceClass: "bg-rose-50",
    cardClass: "border-rose-200/90 bg-white/85",
    tone: "rose",
    aspect: "landscape",
    ctaHref: "/programmes#wellness-challenges",
    ctaLabel: "21-Day Wellness Challenges",
  },
  {
    id: "yoga-mindfulness",
    number: "04",
    title: "Yoga & Mindfulness",
    description:
      "Slow down, reconnect with yourself and make space for a little more balance in your day.",
    focus: [
      "Beginner-friendly yoga.",
      "Breathing exercises.",
      "Guided meditation.",
      "Relaxation practices.",
      "Mindful living activities.",
    ],
    imageSrc: "/images/hero-sanctuary.jpg",
    imageAlt: "Sunlit yoga and mindfulness sanctuary with sheer linen curtains",
    surfaceClass: "bg-beige-100",
    cardClass: "border-gold-300/75 bg-beige-50/95",
    tone: "beige",
    aspect: "portrait",
    ctaHref: "/programmes#yoga-mindfulness",
    ctaLabel: "Yoga & Mindfulness Sessions",
  },
  {
    id: "lifestyle-development",
    number: "05",
    title: "Lifestyle Development",
    description:
      "Create routines that support the way you want to live, work and grow.",
    focus: [
      "Healthy daily habits.",
      "Time and routine management.",
      "Self-development.",
      "Personal growth.",
      "Consistency and accountability.",
    ],
    imageSrc: "/images/community-gathering.jpg",
    imageAlt: "Sunlit wooden conservatory table prepared for mindful daily planning",
    surfaceClass: "bg-beige-50",
    cardClass: "border-beige-300/90 bg-white/85",
    tone: "sage",
    aspect: "landscape",
    ctaHref: "/programmes#group-programmes",
    ctaLabel: "Group Wellness Programmes",
  },
];

const DEDICATED_SPACES = [
  {
    id: "women",
    label: "Women",
    title: "A Space That Understands You",
    description:
      "Every stage of a woman's life brings different needs, changes and experiences. Our women's space offers thoughtful support around movement, mindfulness, nutrition awareness and everyday self-care.",
    imageSrc: "/images/women-wellness.jpg",
    imageAlt: "Warm beige armchair with dusty rose throw, sage yoga mat and herbal tea",
    tone: "rose" as const,
    href: "/programmes#womens-wellness",
    ctaLabel: "Women's Wellness Programmes",
  },
  {
    id: "kids",
    label: "Kids",
    title: "Little Steps, Healthy Foundations",
    description:
      "Healthy habits can begin early. Encourage children to explore movement, mindfulness, confidence and positive everyday routines through engaging, age-appropriate experiences.",
    imageSrc: "/images/kids-wellness.jpg",
    imageAlt: "Sunlit natural wooden children's mindfulness and play corner",
    tone: "beige" as const,
    href: "/partnerships#schools-colleges",
    ctaLabel: "Schools & Youth Initiatives",
  },
  {
    id: "student",
    label: "Student",
    title: "Growing Beyond the Classroom",
    description:
      "Student life comes with learning, expectations, friendships and change. Create space for better balance through movement, stress-management practices, healthy habits and personal development.",
    imageSrc: "/images/student-wellness.jpg",
    imageAlt: "Minimal wooden study desk with linen notebook, green tea and exercise mat",
    tone: "lavender" as const,
    href: "/programmes#student-wellness",
    ctaLabel: "Student Wellness Programmes",
  },
  {
    id: "corporate",
    label: "Corporate",
    title: "Wellbeing at Work Matters",
    description:
      "A healthier workplace begins with people who feel supported. Explore wellness initiatives designed to encourage movement, mindfulness, healthier routines and a more balanced working environment.",
    imageSrc: "/images/corporate-wellness.jpg",
    imageAlt: "Sunlit oak studio workspace with natural sage greenery",
    tone: "sage" as const,
    href: "/partnerships#corporate-organisations",
    ctaLabel: "Corporate Organisations",
  },
];

export default function WellnessPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Wellness"
        title="Different aspects of wellbeing. One connected journey."
        description="A healthy lifestyle looks different for everyone. Some people want to become physically stronger, some want to manage everyday stress, while others simply want to build better habits. PLUTARA brings together different areas of wellbeing so you can focus on what matters most to you."
        anchors={WELLNESS_ANCHORS}
        primaryCta={{ label: "Explore Our Programmes", href: "/programmes" }}
        secondaryCta={{ label: "Get in Touch", href: "/contact" }}
        surface="sage"
      />

      {/* Five Wellness Dimensions */}
      <div className="border-b border-beige-300/70 bg-beige-50 py-6">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="font-display text-2xl text-ink-900">
            Our five wellness dimensions
          </h2>
          <span className="text-[11px] uppercase tracking-[0.18em] text-gold-700">
            Mental Wellness · Physical Fitness · Nutrition · Yoga &amp;
            Mindfulness · Lifestyle Development
          </span>
        </div>
      </div>

      {FIVE_DIMENSIONS.map((dim, index) => {
        const reversed = index % 2 === 1;
        return (
          <section
            key={dim.id}
            id={dim.id}
            className={`border-b border-beige-300/60 py-20 md:py-24 ${dim.surfaceClass}`}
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
                      src={dim.imageSrc}
                      alt={dim.imageAlt}
                      aspect={dim.aspect}
                      tone={dim.tone}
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
                      <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-700">
                        Dimension {dim.number}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-ink-900">
                      {dim.title}
                    </h3>

                    <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
                      {dim.description}
                    </p>

                    <div
                      className={`mt-6 rounded-2xl border p-6 ${dim.cardClass}`}
                    >
                      <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-sage-700 mb-3.5">
                        Our Focus
                      </span>
                      <ul className="space-y-2.5 text-sm sm:text-[15px] text-ink-700 font-light">
                        {dim.focus.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <Button href={dim.ctaHref} variant="primary" withArrow>
                        {dim.ctaLabel}
                      </Button>
                      <Link
                        href="/programmes"
                        className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-sage-700 hover:text-ink-900"
                      >
                        <span>All Programmes</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* Dedicated Community & Life-Stage Spaces */}
      <Section
        id="life-stages"
        surface="sage"
        eyebrow="Dedicated Spaces"
        title="Wellbeing shaped around who you are."
        subtitle="Alongside our five core dimensions, PLUTARA creates dedicated experiences for women, children, students and workplaces."
      >
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {DEDICATED_SPACES.map((space, idx) => (
            <Reveal key={space.id} delayMs={idx * 75}>
              <article
                id={space.id}
                className="flex h-full flex-col justify-between rounded-3xl border border-beige-300/80 bg-beige-50/95 p-6 sm:p-8 scroll-mt-24"
              >
                <div>
                  <MediaFrame
                    src={space.imageSrc}
                    alt={space.imageAlt}
                    aspect="landscape"
                    tone={space.tone}
                  />
                  <div className="mt-6">
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                      {space.label}
                    </span>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-normal text-ink-900">
                      {space.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink-600 font-light">
                      {space.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-beige-300/70 pt-4">
                  <Link
                    href={space.href}
                    className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-sage-700 hover:text-ink-900"
                  >
                    <span>{space.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </Link>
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
