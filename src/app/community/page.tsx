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
    "Explore PLUTARA events, gallery, member stories, and how to join our international holistic community.",
};

const COMMUNITY_ANCHORS = [
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Member Stories", href: "#member-stories" },
  { label: "Join Our Community", href: "#join-community" },
];

export default function CommunityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Community"
        title="An international circle rooted in shared presence."
        description="[Page overview placeholder — Discover upcoming gatherings, visual moments from PLUTARA circles, member reflections, and ways to join.]"
        anchors={COMMUNITY_ANCHORS}
        primaryCta={{ label: "Join PLUTARA", href: "#join-community" }}
        secondaryCta={{ label: "Book a Session", href: "/contact#book-a-session" }}
        surface="rose"
      />

      {/* 1. EVENTS */}
      <Section
        id="events"
        surface="ivory"
        eyebrow="Events"
        title="Upcoming gatherings & seasonal circles."
        subtitle="[Events schedule placeholder — Dates, locations, and online registration links will be added as events are confirmed.]"
      >
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {[1, 2, 3].map((slot, idx) => (
            <Reveal key={slot} delayMs={idx * 80}>
              <EditorialCard
                accent={idx === 0 ? "sage" : idx === 1 ? "lavender" : "rose"}
                eyebrow={`[Date & Time Placeholder · 0${slot}]`}
                meta="[Location / Online]"
                title={`[Event Title Placeholder ${slot}]`}
                description="[Short event description placeholder — Theme, facilitator format, and who this gathering welcomes.]"
                href="/contact#book-a-session"
                ctaLabel="Register Interest"
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 2. GALLERY */}
      <Section
        id="gallery"
        surface="beige"
        eyebrow="Gallery"
        title="Moments from the sanctuary."
        subtitle="[Gallery placeholder — A curated visual archive of retreats, studio workshops, and quiet rituals.]"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal>
            <MediaFrame
              src="/images/hero-sanctuary.jpg"
              alt="Sanctuary Light Placeholder"
              caption="[Gallery Caption 01 Placeholder]"
              aspect="portrait"
              tone="beige"
            />
          </Reveal>
          <Reveal delayMs={70}>
            <MediaFrame
              src="/images/community-gathering.jpg"
              alt="Community Table Placeholder"
              caption="[Gallery Caption 02 Placeholder]"
              aspect="portrait"
              tone="rose"
            />
          </Reveal>
          <Reveal delayMs={140}>
            <MediaFrame
              src="/images/pillar-nourish.jpg"
              alt="Tea Ritual Placeholder"
              caption="[Gallery Caption 03 Placeholder]"
              aspect="portrait"
              tone="sage"
            />
          </Reveal>
        </div>
      </Section>

      {/* 3. MEMBER STORIES */}
      <Section
        id="member-stories"
        surface="lavender"
        eyebrow="Member Stories"
        title="Journeys in their own words."
        subtitle="[Member stories placeholder — Long-form reflections and verified testimonials will be published here once provided.]"
      >
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {[1, 2].map((slot, idx) => (
            <Reveal key={slot} delayMs={idx * 90}>
              <article className="rounded-3xl border border-lavender-300/60 bg-beige-50/90 p-8 sm:p-10">
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
                  Member Story {slot}
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-normal text-ink-900">
                  &ldquo;[Story Headline Placeholder]&rdquo;
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-500 font-light">
                  [Narrative placeholder — A thoughtful reflection from a
                  PLUTARA member sharing how consistent practice integrated into
                  their work, family, or personal rhythm.]
                </p>
                <div className="mt-6 border-t border-beige-300/70 pt-4 flex items-center justify-between text-xs text-ink-400">
                  <span className="font-medium text-ink-900">
                    [Member Name Placeholder]
                  </span>
                  <span>[Programme / City Placeholder]</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4. JOIN OUR COMMUNITY */}
      <Section
        id="join-community"
        surface="sage"
        eyebrow="Join Our Community"
        title="Stay close to seasonal invitations & circles."
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 rounded-3xl border border-sage-300/60 bg-beige-50/90 p-8 sm:p-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-display text-3xl font-normal text-ink-900">
                Become part of the PLUTARA circle.
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-ink-500 font-light">
                [Community invitation placeholder — Receive gentle monthly
                notes, early access to workshops and gatherings, and community
                dialogue across regions.]
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Button href="/contact#enquiry-form" variant="primary" withArrow>
                  Join PLUTARA
                </Button>
                <Button href="/programmes#memberships" variant="outline">
                  View Memberships
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-beige-300 bg-white/80 p-6 space-y-3">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-700">
                  Community Benefits Placeholders
                </span>
                <ul className="space-y-2.5 text-sm text-ink-700 font-light">
                  <li>[Monthly quiet newsletter placeholder]</li>
                  <li>[Member-only circle invitations placeholder]</li>
                  <li>[International city meetups placeholder]</li>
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

