import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { MediaFrame } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { MEMBERSHIP_TIERS } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Our Programmes",
  description:
    "Explore PLUTARA's online programmes: One-on-One Mentorship, Personal Fitness Training, Group Programmes, 21-Day Challenges, Yoga & Mindfulness, Women's & Student Programmes, Weekend Workshops, and Online Sessions.",
};

const PROGRAMME_ANCHORS = [
  { label: "1:1 Mentorship", href: "#personal-mentorship" },
  { label: "Personal Fitness", href: "#personal-fitness" },
  { label: "Group Programmes", href: "#group-programmes" },
  { label: "21-Day Challenges", href: "#wellness-challenges" },
  { label: "Yoga & Mindfulness", href: "#yoga-mindfulness" },
  { label: "Women's Wellness", href: "#womens-wellness" },
  { label: "Student Wellness", href: "#student-wellness" },
  { label: "Weekend Workshops", href: "#workshops" },
  { label: "Online Sessions", href: "#online-sessions" },
  { label: "Memberships", href: "#memberships" },
];

interface ProgrammeOffering {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  included: string[];
  imageSrc: string;
  imageAlt: string;
  surface: "ivory" | "sage" | "lavender" | "rose" | "beige";
  tone: "sage" | "beige" | "lavender" | "rose";
}

const NINE_PROGRAMMES: ProgrammeOffering[] = [
  {
    id: "personal-mentorship",
    number: "01",
    title: "One-on-One Wellness Mentorship",
    tagline: "Your goals. Your lifestyle. A more personal approach.",
    description:
      "Sometimes, all you need is someone to help you understand where to begin. Our one-on-one mentorship is designed around your personal wellness goals and everyday challenges.",
    included: [
      "Initial online consultation.",
      "Personal wellness goal setting.",
      "Weekly one-on-one video sessions.",
      "Daily habit tracking.",
      "Mindfulness and lifestyle guidance.",
      "Weekly progress reviews.",
      "A personalised wellness roadmap.",
    ],
    imageSrc: "/images/hero-sanctuary.jpg",
    imageAlt: "Quiet sunlit PLUTARA space representing one-on-one mentorship",
    surface: "ivory",
    tone: "beige",
  },
  {
    id: "personal-fitness",
    number: "02",
    title: "Personal Fitness Training",
    tagline: "Move better. Feel stronger. Build consistency.",
    description:
      "Get guided fitness support that considers your current fitness level, personal goals and available workout space.",
    included: [
      "Initial fitness assessment.",
      "Personalised workout schedule.",
      "Live online training sessions.",
      "Home workout alternatives.",
      "Exercise demonstrations.",
      "Weekly progress tracking.",
      "Trainer feedback and accountability.",
    ],
    imageSrc: "/images/pillar-move.jpg",
    imageAlt: "Minimalist sunlit movement studio for personal fitness training",
    surface: "sage",
    tone: "sage",
  },
  {
    id: "group-programmes",
    number: "03",
    title: "Group Wellness Programmes",
    tagline: "Better habits feel easier when you build them together.",
    description:
      "Join a community of people working towards healthier lifestyles through shared activities, guided sessions and positive encouragement.",
    included: [
      "Scheduled group video sessions.",
      "Group fitness and yoga.",
      "Wellness discussions.",
      "Weekly group challenges.",
      "Digital habit trackers.",
      "Community support.",
      "Monthly progress celebrations.",
    ],
    imageSrc: "/images/community-gathering.jpg",
    imageAlt: "Conservatory table welcoming small-group wellness programmes",
    surface: "lavender",
    tone: "lavender",
  },
  {
    id: "wellness-challenges",
    number: "04",
    title: "21-Day Wellness Challenges",
    tagline: "Start small. Stay consistent. See what you can build.",
    description:
      "A guided 21-day experience that encourages you to bring healthier habits into your everyday routine.",
    included: [
      "Daily wellness activities.",
      "Digital habit tracker.",
      "Daily WhatsApp community prompts.",
      "Weekly live group sessions.",
      "Fitness and mindfulness activities.",
      "Healthy lifestyle challenges.",
      "Digital completion certificate.",
    ],
    imageSrc: "/images/pillar-nourish.jpg",
    imageAlt: "Daily mindful tea ritual representing 21-day wellness habits",
    surface: "rose",
    tone: "rose",
  },
  {
    id: "yoga-mindfulness",
    number: "05",
    title: "Yoga & Mindfulness Sessions",
    tagline: "Find a little calm in your everyday routine.",
    description:
      "Make time for movement, breathing and relaxation through guided online yoga and mindfulness experiences suitable for different experience levels.",
    included: [
      "Beginner-friendly yoga.",
      "Live group yoga sessions.",
      "Breathing exercises.",
      "Guided meditation.",
      "Relaxation techniques.",
      "Recorded practice resources.",
      "Weekly mindfulness activities.",
    ],
    imageSrc: "/images/pillar-mind.jpg",
    imageAlt: "Minimalist mindfulness still life with lavender and sandstone dish",
    surface: "ivory",
    tone: "lavender",
  },
  {
    id: "womens-wellness",
    number: "06",
    title: "Women's Wellness Programmes",
    tagline: "A space to prioritise yourself, your health and your growth.",
    description:
      "Wellness deserves attention at every stage of life. Our women's programmes aim to create a supportive environment for fitness, self-care and overall wellbeing.",
    included: [
      "Live fitness and yoga sessions.",
      "Women's health education.",
      "Emotional wellbeing workshops.",
      "Nutrition awareness sessions.",
      "Self-care guidance.",
      "Expert-led webinars.",
      "Private community interaction.",
    ],
    imageSrc: "/images/women-wellness.jpg",
    imageAlt: "Warm living space with yoga mat and herbal tea for women's wellness",
    surface: "rose",
    tone: "rose",
  },
  {
    id: "student-wellness",
    number: "07",
    title: "Student Wellness Programmes",
    tagline:
      "Helping students take care of themselves while working towards their goals.",
    description:
      "Student life brings academic responsibilities, changing routines and everyday pressures. Our programmes encourage students to develop healthier habits alongside their education.",
    included: [
      "Academic stress-management workshops.",
      "Time management and productivity.",
      "Mindfulness and meditation.",
      "Home fitness routines.",
      "Confidence-building sessions.",
      "Healthy lifestyle education.",
      "Student group challenges.",
    ],
    imageSrc: "/images/student-wellness.jpg",
    imageAlt: "Minimal study desk with notebook, green tea and exercise mat",
    surface: "lavender",
    tone: "lavender",
  },
  {
    id: "workshops",
    number: "08",
    title: "Weekend Workshops",
    tagline: "Make your weekends a time for learning and growth.",
    description:
      "Explore new ideas, learn practical skills and connect with wellness experts through engaging online workshops.",
    included: [
      "Expert-led webinars.",
      "Fitness workshops.",
      "Nutrition education.",
      "Mental wellness awareness.",
      "Self-development sessions.",
      "Interactive group activities.",
    ],
    imageSrc: "/images/corporate-wellness.jpg",
    imageAlt: "Sunlit oak table set for interactive weekend wellness workshops",
    surface: "sage",
    tone: "sage",
  },
  {
    id: "online-sessions",
    number: "09",
    title: "Online Wellness Sessions",
    tagline: "Wellness that fits into your schedule.",
    description:
      "Not everyone has the same routine or availability. Our online sessions offer flexible ways to participate in wellness activities from wherever you are.",
    included: [
      "Live fitness classes.",
      "Online yoga sessions.",
      "Virtual consultations.",
      "Guided mindfulness.",
      "Recorded sessions.",
      "Digital wellness resources.",
    ],
    imageSrc: "/images/kids-wellness.jpg",
    imageAlt: "Warm sunlit home space for flexible online wellness sessions",
    surface: "beige",
    tone: "beige",
  },
];

export default function ProgrammesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Programmes"
        title="A little guidance can make a big difference."
        description="You don't have to figure everything out on your own. Whether you prefer personal guidance, group activities or flexible online experiences, PLUTARA offers different ways to get started."
        anchors={PROGRAMME_ANCHORS}
        primaryCta={{ label: "Book a Session", href: "/contact#book-a-session" }}
        secondaryCta={{
          label: "Become Part of Our Community",
          href: "/community#join-community",
        }}
        surface="beige"
      />

      {NINE_PROGRAMMES.map((prog, index) => {
        const reversed = index % 2 === 1;

        return (
          <Section
            key={prog.id}
            id={prog.id}
            surface={prog.surface}
            eyebrow={`Programme ${prog.number}`}
            title={prog.title}
          >
            <Reveal>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center">
                <div
                  className={`lg:col-span-5 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <MediaFrame
                    src={prog.imageSrc}
                    alt={prog.imageAlt}
                    aspect="landscape"
                    tone={prog.tone}
                  />
                </div>

                <div
                  className={`lg:col-span-7 space-y-5 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <p className="font-display text-2xl italic text-sage-700">
                    {prog.tagline}
                  </p>

                  <p className="text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
                    {prog.description}
                  </p>

                  <div className="rounded-2xl border border-beige-300/80 bg-white/80 p-6">
                    <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold-700 mb-3.5">
                      What&apos;s Included
                    </span>
                    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-sm text-ink-700 font-light">
                      {prog.included.map((item) => (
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

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Button
                      href="/contact#book-a-session"
                      variant="primary"
                      withArrow
                    >
                      Get Started
                    </Button>
                    <Button href="/contact#enquiry-form" variant="outline">
                      Ask a Question
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </Section>
        );
      })}

      {/* MEMBERSHIPS */}
      <Section
        id="memberships"
        surface="ivory"
        eyebrow="Memberships"
        title="Consistent access, shaped around your pace."
        subtitle="Membership tiers are structured below — final pricing details will be published soon."
        align="center"
      >
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {MEMBERSHIP_TIERS.map((tier, idx) => (
            <Reveal key={tier.name} delayMs={idx * 80}>
              <div
                className={`flex h-full flex-col justify-between rounded-3xl border p-8 ${
                  tier.featured
                    ? "border-gold-500 bg-beige-100/70"
                    : "border-beige-300 bg-white/75"
                }`}
              >
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-sage-700">
                    {tier.name}
                  </span>
                  <p className="mt-2 text-sm text-ink-500 font-light">
                    {tier.tagline}
                  </p>

                  <div className="mt-6 border-y border-beige-300/80 py-5">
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
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    href="/contact#enquiry-form"
                    variant={tier.featured ? "primary" : "outline"}
                    className="w-full"
                  >
                    Enquire About Membership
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
