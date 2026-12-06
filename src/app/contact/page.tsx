import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import {
  BookSessionCard,
  EnquiryFormCard,
  PartnerFormCard,
} from "@/components/sections/ContactWorkspace";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with PLUTARA for general enquiries, session bookings, and organisational partnerships.",
};

const CONTACT_ANCHORS = [
  { label: "Enquiry Form", href: "#enquiry-form" },
  { label: "Book a Session", href: "#book-a-session" },
  { label: "Partner With Us", href: "#partner-with-us" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Begin a conversation with PLUTARA."
        description="[Page overview placeholder — Reach out with general questions, schedule a 1:1 discovery or practice session, or explore institutional partnerships.]"
        anchors={CONTACT_ANCHORS}
        surface="beige"
      />

      {/* 1. ENQUIRY FORM */}
      <Section
        id="enquiry-form"
        surface="ivory"
        eyebrow="General Correspondence"
        title="Enquiry Form"
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-base leading-relaxed text-ink-500 font-light">
                [Placeholder guidance — Use this form for general programme
                questions, membership enquiries, or press and editorial requests.]
              </p>

              <div className="rounded-2xl border border-beige-300 bg-beige-100/75 p-6 space-y-4">
                <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold-700">
                  Direct Contact Placeholders
                </span>
                <div className="space-y-3 text-sm text-ink-700 font-light">
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-ink-400">
                      Email
                    </span>
                    <span>[email@plutara.placeholder]</span>
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-ink-400">
                      Phone / Concierge
                    </span>
                    <span>[+00 0000 000 000]</span>
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-ink-400">
                      Hours &amp; Location
                    </span>
                    <span>[Studio Hours &amp; City Placeholder]</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl border border-beige-300 bg-white/85 p-7 sm:p-10">
              <EnquiryFormCard />
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 2. BOOK A SESSION */}
      <Section
        id="book-a-session"
        surface="sage"
        eyebrow="Appointments"
        title="Book a Session"
        subtitle="[Booking overview placeholder — Request an individual consultation, mentorship intake, or single guided session.]"
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-sage-300/60 bg-beige-50/90 p-6 space-y-4">
                <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-sage-700">
                  Session Pathway Placeholders
                </span>
                <ul className="space-y-3 text-sm text-ink-700 font-light">
                  <li className="border-b border-beige-200 pb-3">
                    <strong className="font-medium text-ink-900 block">
                      Introductory Discovery Call
                    </strong>
                    [Duration &amp; format placeholder]
                  </li>
                  <li className="border-b border-beige-200 pb-3">
                    <strong className="font-medium text-ink-900 block">
                      1:1 Personal Mentorship
                    </strong>
                    [Duration &amp; format placeholder]
                  </li>
                  <li>
                    <strong className="font-medium text-ink-900 block">
                      Specialist Pillar Consultation
                    </strong>
                    [Mind, Move, or Nourish placeholder]
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl border border-sage-300/60 bg-white/85 p-7 sm:p-10">
              <BookSessionCard />
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 3. PARTNER WITH US */}
      <Section
        id="partner-with-us"
        surface="lavender"
        eyebrow="Collaborations"
        title="Partner With Us"
        subtitle="[Partnership intake placeholder — For gyms, fitness centres, schools, colleges, corporate teams, and wellness professionals.]"
      >
        <Reveal>
          <div className="rounded-3xl border border-lavender-300/60 bg-white/85 p-7 sm:p-10 max-w-4xl">
            <PartnerFormCard />
          </div>
        </Reveal>
      </Section>
    </>
  );
}

