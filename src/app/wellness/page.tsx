import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { MediaFrame } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Our Wellness",
  description:
    "Explore PLUTARA's seven wellness spaces: Mind, Move, Nourish, Women, Kids, Student, and Corporate.",
};

const WELLNESS_ANCHORS = [
  { label: "Mind", href: "#mind" },
  { label: "Move", href: "#move" },
  { label: "Nourish", href: "#nourish" },
  { label: "Women", href: "#women" },
  { label: "Kids", href: "#kids" },
  { label: "Student", href: "#student" },
  { label: "Corporate", href: "#corporate" },
  { label: "Connected Approach", href: "#connected-approach" },
  { label: "Starting Point", href: "#starting-point" },
];

interface WellnessSpace {
  id: string;
  label: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  surfaceClass: string;
  cardClass: string;
  pillClass: string;
  aspect: "landscape" | "portrait";
  tone: "sage" | "beige" | "lavender" | "rose";
  themes: string[];
  primaryCta: { label: string; href: string };
  secondaryLink: { label: string; href: string };
  dark?: boolean;
}

const WELLNESS_SPACES: WellnessSpace[] = [
  {
    id: "mind",
    label: "01 · Mind",
    title: "MIND — Make Space for Yourself",
    description:
      "Your mind deserves care, just like your body. Explore mindfulness, emotional wellbeing, stress management and personal growth through supportive practices that help you pause, reflect and reconnect with yourself.",
    imageSrc: "/images/pillar-mind.jpg",
    imageAlt: "Quiet mindfulness still life with sandstone dish and dried lavender",
    surfaceClass: "bg-lavender-50 text-ink-900",
    cardClass: "border-lavender-200/90 bg-white/80",
    pillClass: "border-lavender-200 bg-lavender-50 text-lavender-500",
    aspect: "portrait",
    tone: "lavender",
    themes: [
      "Mindfulness & Breathwork",
      "Emotional Awareness",
      "Everyday Stress Management",
      "Personal Reflection",
    ],
    primaryCta: {
      label: "Explore Mind Programmes",
      href: "/programmes#personal-mentorship",
    },
    secondaryLink: {
      label: "View 21-Day Challenges",
      href: "/programmes#wellness-challenges",
    },
  },
  {
    id: "move",
    label: "02 · Move",
    title: "MOVE — Find Your Own Rhythm",
    description:
      "Movement doesn't have to look the same for everyone. Whether you're beginning your fitness journey or building a stronger routine, discover ways to move, build strength and feel more energetic at your own pace.",
    imageSrc: "/images/pillar-move.jpg",
    imageAlt: "Sunlit minimalist movement studio with oak floor and cotton mat",
    surfaceClass: "bg-sage-50 text-ink-900",
    cardClass: "border-sage-200/90 bg-white/80",
    pillClass: "border-sage-200 bg-sage-50 text-sage-700",
    aspect: "landscape",
    tone: "sage",
    themes: [
      "Personal Fitness Training",
      "Yoga & Mobility",
      "Strength & Energy",
      "Own-Pace Consistency",
    ],
    primaryCta: {
      label: "Explore Movement Options",
      href: "/programmes#group-programmes",
    },
    secondaryLink: {
      label: "One-on-One Mentorship",
      href: "/programmes#personal-mentorship",
    },
  },
  {
    id: "nourish",
    label: "03 · Nourish",
    title: "NOURISH — Feel Good From Within",
    description:
      "Nourishment is about more than what's on your plate. It's about building a healthier relationship with food, understanding everyday nutrition and making choices that support how you want to feel.",
    imageSrc: "/images/pillar-nourish.jpg",
    imageAlt: "Stoneware teapot with herbal infusion, sage leaves and rose petals on linen",
    surfaceClass: "bg-rose-50 text-ink-900",
    cardClass: "border-rose-200/90 bg-white/80",
    pillClass: "border-rose-200 bg-rose-50 text-rose-500",
    aspect: "landscape",
    tone: "rose",
    themes: [
      "Nutrition Awareness",
      "Relationship With Food",
      "Daily Hydration & Habits",
      "Balanced Everyday Choices",
    ],
    primaryCta: {
      label: "Join a 21-Day Challenge",
      href: "/programmes#wellness-challenges",
    },
    secondaryLink: {
      label: "Read Wellness Resources",
      href: "/resources#articles",
    },
  },
  {
    id: "women",
    label: "04 · Women",
    title: "WOMEN — A Space That Understands You",
    description:
      "Every stage of a woman's life brings different needs, changes and experiences. This space is dedicated to women's wellbeing, with thoughtful support around movement, mindfulness, lifestyle and everyday self-care.",
    imageSrc: "/images/women-wellness.jpg",
    imageAlt: "Warm beige armchair with dusty rose throw, sage yoga mat and herbal tea",
    surfaceClass: "bg-beige-100 text-ink-900",
    cardClass: "border-gold-300/70 bg-beige-50/90",
    pillClass: "border-rose-200 bg-rose-50 text-rose-500",
    aspect: "portrait",
    tone: "rose",
    themes: [
      "Life-Stage Support",
      "Movement & Mindfulness",
      "Everyday Self-Care",
      "Supportive Women's Circles",
    ],
    primaryCta: {
      label: "Explore Women's Programmes",
      href: "/programmes#group-programmes",
    },
    secondaryLink: {
      label: "Join Our Community",
      href: "/community#join-community",
    },
  },
  {
    id: "kids",
    label: "05 · Kids",
    title: "KIDS — Little Steps, Healthy Foundations",
    description:
      "Healthy habits can begin early. Encourage children to explore movement, mindfulness, confidence and positive everyday routines through engaging, age-appropriate wellness experiences.",
    imageSrc: "/images/kids-wellness.jpg",
    imageAlt: "Sunlit wooden children's mindfulness and play corner with floor cushions",
    surfaceClass: "bg-beige-50 text-ink-900",
    cardClass: "border-beige-300/90 bg-white/85",
    pillClass: "border-sage-200 bg-sage-50 text-sage-700",
    aspect: "landscape",
    tone: "beige",
    themes: [
      "Playful Movement",
      "Early Mindfulness",
      "Confidence & Curiosity",
      "Positive Daily Routines",
    ],
    primaryCta: {
      label: "Explore Youth Workshops",
      href: "/programmes#workshops",
    },
    secondaryLink: {
      label: "School Partnerships",
      href: "/partnerships#schools-colleges",
    },
  },
  {
    id: "student",
    label: "06 · Student",
    title: "STUDENT — Growing Beyond the Classroom",
    description:
      "Student life comes with learning, expectations, friendships and change. Create space for better balance through movement, stress-management practices, healthy habits and personal development.",
    imageSrc: "/images/student-wellness.jpg",
    imageAlt: "Minimal wooden study desk with open linen notebook, green tea and exercise mat",
    surfaceClass: "bg-lavender-50 text-ink-900",
    cardClass: "border-lavender-200/90 bg-beige-50/90",
    pillClass: "border-lavender-200 bg-white text-lavender-500",
    aspect: "landscape",
    tone: "lavender",
    themes: [
      "Managing Expectations",
      "Focus & Healthy Routines",
      "Movement Breaks",
      "Personal Development",
    ],
    primaryCta: {
      label: "Student Programmes",
      href: "/programmes#group-programmes",
    },
    secondaryLink: {
      label: "Schools & Colleges",
      href: "/partnerships#schools-colleges",
    },
  },
  {
    id: "corporate",
    label: "07 · Corporate",
    title: "CORPORATE — Wellbeing at Work Matters",
    description:
      "A healthier workplace begins with people who feel supported. Explore wellness experiences designed to encourage movement, mindfulness, healthier routines and a more balanced working environment.",
    imageSrc: "/images/corporate-wellness.jpg",
    imageAlt: "Sunlit oak studio workspace with sage greenery and ceramic water pitcher",
    surfaceClass: "bg-sage-900 text-beige-50",
    cardClass: "border-sage-700/80 bg-sage-700/35",
    pillClass: "border-gold-300/40 bg-sage-700/60 text-gold-300",
    aspect: "landscape",
    tone: "sage",
    themes: [
      "Mindful Workdays",
      "Movement & Posture Breaks",
      "Team Wellbeing",
      "Balanced Work Routines",
    ],
    primaryCta: {
      label: "Corporate Partnerships",
      href: "/partnerships#corporate-organisations",
    },
    secondaryLink: {
      label: "Partner With Us",
      href: "/contact#partner-with-us",
    },
    dark: true,
  },
];

export default function WellnessPage() {
  return (
    <>
      {/* 1. PAGE INTRODUCTION */}
      <PageHeader
        eyebrow="Our Wellness"
        title="Wellness Has More Than One Way."
        description="Some days, you need to slow down. Some days, you need to move, refocus, nourish yourself or simply find a little balance. At PLUTARA, we believe wellness should meet you where you are — because no two journeys look the same."
        anchors={WELLNESS_ANCHORS}
        primaryCta={{ label: "Explore Our Programmes", href: "/programmes" }}
        secondaryCta={{
          label: "Begin Your Journey",
          href: "/contact#book-a-session",
        }}
        surface="sage"
      />

      {/* Tagline Bar */}
      <div className="border-b border-beige-300/70 bg-beige-50 py-5">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="font-display text-lg sm:text-xl italic text-sage-700">
            Different needs. One shared intention: to feel better, live better
            and grow every day.
          </p>
          <span className="text-[11px] uppercase tracking-[0.18em] text-ink-400">
            Seven Spaces · One Connected Experience
          </span>
        </div>
      </div>

      {/* 2. OUR SEVEN WELLNESS SPACES */}
      {WELLNESS_SPACES.map((space, index) => {
        const reversed = index % 2 === 1;
        const isDark = Boolean(space.dark);

        return (
          <section
            key={space.id}
            id={space.id}
            className={`border-b border-beige-300/60 py-20 md:py-26 ${space.surfaceClass}`}
          >
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
              <Reveal>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-center">
                  {/* Imagery Column */}
                  <div
                    className={`lg:col-span-6 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <MediaFrame
                      src={space.imageSrc}
                      alt={space.imageAlt}
                      aspect={space.aspect}
                      tone={space.tone}
                    />
                  </div>

                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-6 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="inline-flex items-center gap-2.5 mb-3">
                      <span
                        className={`h-px w-6 ${
                          isDark ? "bg-gold-300" : "bg-gold-500"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`text-[11px] font-medium uppercase tracking-[0.22em] ${
                          isDark ? "text-gold-300" : "text-gold-700"
                        }`}
                      >
                        {space.label}
                      </span>
                    </div>

                    <h2
                      className={`font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-normal leading-[1.12] ${
                        isDark ? "text-beige-50" : "text-ink-900"
                      }`}
                    >
                      {space.title}
                    </h2>

                    <p
                      className={`mt-5 text-base sm:text-[17px] leading-relaxed font-light ${
                        isDark ? "text-beige-200/90" : "text-ink-700"
                      }`}
                    >
                      {space.description}
                    </p>

                    <div
                      className={`mt-7 rounded-2xl border p-5 sm:p-6 ${space.cardClass}`}
                    >
                      <span
                        className={`block text-[11px] font-medium uppercase tracking-[0.18em] mb-3.5 ${
                          isDark ? "text-gold-300" : "text-sage-700"
                        }`}
                      >
                        What You Can Explore Here
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {space.themes.map((theme) => (
                          <span
                            key={theme}
                            className={`rounded-full border px-3.5 py-1.5 text-xs tracking-wide ${space.pillClass}`}
                          >
                            {theme}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Button
                        href={space.primaryCta.href}
                        variant={isDark ? "champagne" : "primary"}
                        className={
                          isDark
                            ? "!bg-gold-300/20 !text-beige-50 !border-gold-300/50 hover:!bg-gold-300/30"
                            : ""
                        }
                        withArrow
                      >
                        {space.primaryCta.label}
                      </Button>

                      <Link
                        href={space.secondaryLink.href}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                          isDark
                            ? "text-beige-200 hover:text-beige-50"
                            : "text-sage-700 hover:text-ink-900"
                        }`}
                      >
                        <span>{space.secondaryLink.label}</span>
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

      {/* 3. A CONNECTED APPROACH */}
      <Section
        id="connected-approach"
        surface="ivory"
        eyebrow="A Connected Approach"
        title="Because Wellbeing Is Never Just One Thing."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              <p>
                A little movement can lift your mood. A mindful pause can change
                the way you approach your day. Better everyday choices can help
                you feel more balanced.
              </p>
              <p>
                At PLUTARA, we bring different dimensions of wellness together
                because the mind, body and everyday life are connected. You
                don&apos;t have to change everything at once. Start with what
                matters to you.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                {
                  pillar: "Mind",
                  note: "Pause, reflect and steady your thoughts.",
                  href: "#mind",
                  tone: "border-lavender-200 bg-lavender-50/80",
                },
                {
                  pillar: "Move",
                  note: "Build strength and ease at your own pace.",
                  href: "#move",
                  tone: "border-sage-200 bg-sage-50/80",
                },
                {
                  pillar: "Nourish",
                  note: "Make calmer, more supportive daily choices.",
                  href: "#nourish",
                  tone: "border-rose-200 bg-rose-50/80",
                },
              ].map((item) => (
                <a
                  key={item.pillar}
                  href={item.href}
                  className={`group rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 ${item.tone}`}
                >
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-700">
                    Dimension
                  </span>
                  <h3 className="mt-2 font-display text-2xl text-ink-900">
                    {item.pillar}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-ink-600 font-light leading-relaxed">
                    {item.note}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 4. FIND YOUR STARTING POINT */}
      <Section
        id="starting-point"
        surface="beige"
        eyebrow="Find Your Starting Point"
        title="Your Journey. Your Starting Point."
        align="center"
      >
        <Reveal>
          <div className="mx-auto max-w-2xl text-center space-y-6">
            <p className="text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              Maybe you want to become more active. Maybe you need a moment to
              breathe, a healthier routine or support through a new phase of
              life. Wherever you are right now, there&apos;s room to begin.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <Button href="/programmes" variant="primary" size="lg" withArrow>
                Explore Our Programmes
              </Button>
              <Button href="/programmes#wellness-challenges" variant="outline" size="lg">
                21-Day Challenges
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 5. CLOSING SECTION */}
      <section
        id="closing"
        className="border-t border-beige-300/80 bg-sage-50 py-20 md:py-28"
      >
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
          <Reveal>
            <div className="rounded-3xl border border-gold-300/80 bg-beige-50/95 px-7 py-12 sm:px-12 sm:py-16 text-center">
              <div className="inline-flex items-center justify-center gap-2.5 mb-4">
                <span className="h-px w-6 bg-gold-500" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-700">
                  Begin Gently
                </span>
                <span className="h-px w-6 bg-gold-500" aria-hidden="true" />
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-normal leading-tight text-ink-900 max-w-2xl mx-auto">
                There&apos;s No Perfect Way to Begin.
              </h2>

              <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-ink-500 font-light">
                You don&apos;t need to have it all figured out. Just take one
                small step towards feeling better. We&apos;ll help you explore
                what that step could look like.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <Button
                  href="/contact#book-a-session"
                  variant="primary"
                  size="lg"
                  withArrow
                >
                  Start Your Wellness Journey
                </Button>
                <Button href="/programmes" variant="outline" size="lg">
                  Explore Programmes
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
