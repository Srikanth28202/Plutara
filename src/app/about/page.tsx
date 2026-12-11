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
    "PLUTARA — Wellness Beyond Limits. Explore our story, vision, mission, philosophy, founder's note from Amulya Divakar, and values.",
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
  "Make physical fitness and mental wellbeing part of everyday routines.",
  "Encourage healthier eating and mindful lifestyle choices.",
  "Provide guidance that respects individual needs and goals.",
  "Create opportunities for children, students and women to prioritise their wellbeing.",
  "Help organisations encourage healthier and more balanced working environments.",
  "Build communities where people motivate and support one another.",
];

const WELLNESS_DIMENSIONS = [
  {
    title: "Mental Wellness",
    description:
      "A healthier relationship with your thoughts and emotions through mindfulness, meditation, stress-management practices and personal wellbeing guidance.",
    tone: "bg-lavender-50/85 border-lavender-200/80",
  },
  {
    title: "Physical Fitness",
    description:
      "Movement that fits your lifestyle, including personal training, guided workouts and fitness programmes designed around individual goals.",
    tone: "bg-sage-50/85 border-sage-200/80",
  },
  {
    title: "Nutrition",
    description:
      "Developing a better understanding of food, balanced eating and everyday nutritional choices that support overall wellbeing.",
    tone: "bg-rose-50/85 border-rose-200/80",
  },
  {
    title: "Yoga & Mindfulness",
    description:
      "Making space to slow down through yoga, breathing exercises, meditation and mindful living practices.",
    tone: "bg-beige-100/85 border-beige-300/80",
  },
  {
    title: "Lifestyle Development",
    description:
      "Building everyday habits, healthier routines, self-awareness and personal growth that create lasting positive changes.",
    tone: "bg-gold-100/45 border-gold-300/80",
  },
];

const PHILOSOPHY_BELIEFS = [
  {
    number: "01",
    title: "Wellness is connected.",
    description:
      "The way we move, eat, think, sleep and interact with others all influence how we feel.",
  },
  {
    number: "02",
    title: "Progress matters more than perfection.",
    description:
      "You don't need to change everything overnight. Small, consistent efforts can make a meaningful difference.",
  },
  {
    number: "03",
    title: "Your journey is your own.",
    description:
      "Your goals, lifestyle and circumstances deserve an approach that feels right for you.",
  },
  {
    number: "04",
    title: "People grow better together.",
    description:
      "Encouragement, shared experiences and supportive communities can make healthy habits easier to maintain.",
  },
  {
    number: "05",
    title: "Wellness should fit real life.",
    description:
      "Healthy living should feel practical and achievable, not like another responsibility.",
  },
];

const TEAM_NETWORK = [
  {
    role: "Fitness trainers and movement instructors.",
    tone: "sage" as const,
  },
  {
    role: "Yoga and mindfulness practitioners.",
    tone: "lavender" as const,
  },
  {
    role: "Qualified nutrition professionals.",
    tone: "rose" as const,
  },
  {
    role: "Mental health professionals.",
    tone: "beige" as const,
  },
  {
    role: "Wellness mentors and programme facilitators.",
    tone: "sage" as const,
  },
  {
    role: "Community and programme coordinators.",
    tone: "lavender" as const,
  },
];

const CORE_VALUES = [
  {
    title: "Empathy",
    description: "Understanding every person's journey without judgement.",
    surface: "bg-rose-50/75 border-rose-200/70",
  },
  {
    title: "Integrity",
    description: "Being honest, transparent and responsible in everything we do.",
    surface: "bg-sage-50/75 border-sage-200/70",
  },
  {
    title: "Inclusivity",
    description:
      "Making wellness welcoming to people from different backgrounds and walks of life.",
    surface: "bg-lavender-50/80 border-lavender-200/70",
  },
  {
    title: "Growth",
    description:
      "Encouraging learning, self-discovery and continuous improvement.",
    surface: "bg-gold-100/45 border-gold-300/70",
  },
  {
    title: "Community",
    description:
      "Creating meaningful connections and supporting one another.",
    surface: "bg-sage-50/75 border-sage-200/70",
  },
  {
    title: "Consistency",
    description: "Valuing everyday efforts over temporary changes.",
    surface: "bg-beige-100/80 border-beige-300/80",
  },
  {
    title: "Innovation",
    description:
      "Finding better and more engaging ways to make wellness accessible.",
    surface: "bg-lavender-50/80 border-lavender-200/70",
  },
  {
    title: "Purpose",
    description:
      "Making every initiative contribute towards a healthier way of living.",
    surface: "bg-rose-50/75 border-rose-200/70",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="PLUTARA · Wellness Beyond Limits."
        title="Looking after ourselves should be part of everyday life."
        description="PLUTARA brings together personalised guidance, wellness programmes and supportive communities so taking care of your mind and body becomes easier to begin and easier to continue."
        anchors={ABOUT_ANCHORS}
        primaryCta={{ label: "Explore Our Programmes", href: "/programmes" }}
        secondaryCta={{ label: "Get in Touch", href: "/contact" }}
        surface="beige"
      />

      {/* 1. OUR STORY */}
      <Section
        id="our-story"
        surface="ivory"
        eyebrow="01 · Our Story"
        title="A better life begins with taking care of yourself."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              <p>
                Wellness is often something we think about only when life gets
                difficult. We postpone exercise, ignore our mental wellbeing and
                keep putting our own needs at the bottom of the list.
              </p>
              <p className="font-display text-2xl italic text-sage-700 py-1">
                PLUTARA was created with a different thought: looking after
                ourselves should be part of everyday life.
              </p>
              <p>
                We believe that a healthier life is not built through one big
                change. It comes from the small decisions we make every day —
                moving our bodies, eating better, managing stress, finding time
                to relax and developing habits that make us feel good.
              </p>
              <p>
                PLUTARA brings these different aspects of wellbeing together
                through personalised guidance, wellness programmes and
                supportive communities.
              </p>
              <p>
                Whether someone wants to become more active, improve their daily
                routine, practise mindfulness or simply make time for
                themselves, we want to make that journey easier to begin and
                easier to continue.
              </p>
              <p>
                Our approach extends across individuals, families, students,
                women and organisations. Every person has different needs, and
                we believe their wellness journey should reflect that.
              </p>
              <p>
                We are not here to define what a perfect lifestyle looks like.
                We are here to help people discover a healthier version of their
                own.
              </p>
              <p className="pt-2 font-medium text-ink-900">
                A better life begins with taking care of yourself.
              </p>
            </div>

            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <MediaFrame
                src="/images/hero-sanctuary.jpg"
                alt="Sunlit PLUTARA sanctuary with linen curtains, travertine stone and sage branches"
                caption="Wellness Beyond Limits — small daily decisions that support how you live and feel."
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
        eyebrow="02 & 03 · Vision & Mission"
        title="Empowering everyday wellbeing."
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 2. OUR VISION */}
          <Reveal className="lg:col-span-5">
            <div
              id="our-vision"
              className="flex h-full flex-col justify-between rounded-3xl border border-sage-300/60 bg-beige-50/95 p-8 sm:p-10"
            >
              <div>
                <span className="inline-block text-[11px] font-medium uppercase tracking-[0.2em] text-sage-700">
                  Our Vision
                </span>
                <h3 className="mt-3 font-display text-3xl font-normal leading-tight text-ink-900">
                  A natural part of everyday life.
                </h3>
                <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-ink-600 font-light">
                  <p>
                    To make holistic wellness a natural part of everyday life,
                    where people feel empowered to care for their minds, bodies
                    and overall wellbeing.
                  </p>
                  <p>
                    We aspire to build a world where healthier choices are
                    easier to make, personal growth is encouraged and wellness
                    becomes something people experience together.
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-beige-300/70 pt-5 text-xs uppercase tracking-[0.16em] text-gold-700">
                Empowerment · Shared Growth
              </div>
            </div>
          </Reveal>

          {/* 3. OUR MISSION */}
          <Reveal delayMs={90} className="lg:col-span-7">
            <div
              id="our-mission"
              className="h-full rounded-3xl border border-gold-300/70 bg-beige-50/95 p-8 sm:p-10"
            >
              <span className="inline-block text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                Our Mission
              </span>
              <h3 className="mt-3 font-display text-3xl font-normal leading-tight text-ink-900">
                Accessible, practical and meaningful experiences.
              </h3>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-ink-600 font-light">
                Our mission is to bring different dimensions of wellness
                together through accessible, practical and meaningful
                experiences.
              </p>

              <div className="mt-6 border-t border-beige-300/70 pt-6">
                <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-sage-700 mb-4">
                  We Strive To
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
        eyebrow="04 · What Wellness Means to PLUTARA"
        title="More than exercise, diet plans or meditation."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center mb-12">
            <div className="lg:col-span-5">
              <MediaFrame
                src="/images/pillar-move.jpg"
                alt="Sunlit movement studio representing balanced everyday wellness"
                aspect="landscape"
                tone="sage"
              />
            </div>

            <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              <p>
                We see wellness as more than exercise, diet plans or meditation.
              </p>
              <p>
                It is about having the energy to enjoy your day, the awareness
                to understand your emotions, the confidence to take care of
                yourself and the motivation to keep growing.
              </p>
              <p>
                At PLUTARA, we bring together five important dimensions — and we
                believe that every small step towards better wellbeing matters.
              </p>

              <blockquote className="mt-4 rounded-2xl border border-gold-300/80 bg-gold-100/45 px-6 py-5 sm:px-8 sm:py-6">
                <p className="font-display text-2xl sm:text-3xl italic font-normal text-ink-900">
                  &ldquo;Wellness is not a destination. It is a way of
                  living.&rdquo;
                </p>
              </blockquote>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {WELLNESS_DIMENSIONS.map((dim, idx) => (
            <Reveal key={dim.title} delayMs={idx * 60}>
              <article
                className={`flex h-full flex-col justify-between rounded-2xl border p-6 ${dim.tone}`}
              >
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-700">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-normal text-ink-900">
                    {dim.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600 font-light">
                    {dim.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 5. OUR PHILOSOPHY */}
      <Section
        id="philosophy"
        surface="beige"
        eyebrow="05 · Our Philosophy"
        title="Five simple beliefs."
        subtitle="We don't believe in one-size-fits-all wellness. What works for one person may not work for another. That's why our approach is built around five simple beliefs."
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PHILOSOPHY_BELIEFS.map((belief, idx) => (
            <Reveal
              key={belief.title}
              delayMs={idx * 70}
              className={idx === 4 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <article className="flex h-full flex-col justify-between rounded-2xl border border-beige-300/90 bg-beige-50/90 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/80">
                <div>
                  <span className="font-display text-3xl font-light text-gold-700">
                    {belief.number}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-normal text-ink-900">
                    {belief.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink-600 font-light">
                    {belief.description}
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
        eyebrow="06 · Founder's Message"
        title="A personal note from Amulya Divakar."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start rounded-3xl border border-lavender-300/60 bg-beige-50/95 p-7 sm:p-12">
            {/* Clean Founder Image Placeholder */}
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

            <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              <p>
                &ldquo;PLUTARA started with a simple thought: what if taking
                care of ourselves became as important as everything else we do in
                life?
              </p>
              <p>
                We often spend so much time working towards our goals that we
                forget to look after the person behind those goals. I believe
                personal growth is not just about achievements. It is also about
                our health, our mindset, our relationships and the way we live
                every day.
              </p>
              <p>
                I wanted to create a platform that brings these different
                aspects of wellbeing together and gives people an opportunity to
                grow at their own pace.
              </p>
              <p>
                With PLUTARA, I hope to create a welcoming space where
                individuals, families and communities can explore healthier
                habits, find the right guidance and feel supported throughout
                their journeys.
              </p>
              <p>
                We are at the beginning of something meaningful, and I look
                forward to building it with people who share this belief.
              </p>
              <p>Welcome to PLUTARA.</p>
              <p className="font-display text-2xl italic text-sage-700">
                Wellness Beyond Limits.&rdquo;
              </p>

              <div className="border-t border-beige-300/80 pt-5 mt-6">
                <div className="font-display text-2xl font-normal text-ink-900">
                  &mdash; Amulya Divakar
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
        eyebrow="07 · Our Team & Mentors"
        title="Guidance built around listening and care."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start mb-12">
            <div className="lg:col-span-6 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-700 font-light">
              <p>
                Behind every positive change is someone who offers guidance,
                encouragement or a helping hand.
              </p>
              <p>
                At PLUTARA, we aim to bring together people who are passionate
                about helping others live healthier and more balanced lives.
              </p>
              <p>
                We believe good guidance begins with listening, understanding
                individual needs and creating an environment where people feel
                comfortable learning and growing.
              </p>
            </div>

            <div className="lg:col-span-6 rounded-3xl border border-beige-300/85 bg-beige-100/75 p-7 sm:p-9">
              <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700 mb-4">
                Our Professional Network Includes
              </span>
              <ul className="space-y-3 text-sm sm:text-[15px] text-ink-800 font-light">
                {TEAM_NETWORK.map((item) => (
                  <li key={item.role} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-700"
                      aria-hidden="true"
                    />
                    <span>{item.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_NETWORK.map((slot, idx) => (
            <Reveal key={slot.role} delayMs={(idx % 3) * 70}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-beige-300/80 bg-white/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/70">
                <div>
                  <MediaFrame
                    alt="Practitioner Profile Placeholder"
                    aspect="landscape"
                    tone={slot.tone}
                  />
                  <div className="mt-5">
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-sage-700">
                      Network Discipline
                    </span>
                    <h3 className="mt-1.5 font-display text-xl text-ink-900">
                      {slot.role}
                    </h3>
                    <p className="mt-2 text-sm text-ink-500 font-light">
                      Practitioner profiles will be published here as our
                      collaborative network launches.
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={120}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-beige-300/80 bg-beige-100/70 px-6 py-5">
            <p className="text-sm text-ink-700 font-light">
              Interested in collaborating with PLUTARA as a wellness
              professional?
            </p>
            <Button
              href="/contact#partner-with-us"
              variant="outline"
              size="sm"
              withArrow
            >
              Partner With Us
            </Button>
          </div>
        </Reveal>
      </Section>

      {/* 8. OUR VALUES */}
      <Section
        id="our-values"
        surface="rose"
        eyebrow="08 · Our Values"
        title="What guides everything we do."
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

      <CtaBanner />
    </>
  );
}
