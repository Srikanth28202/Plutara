import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, ShieldCheck, Sparkles, User } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Portal Preview",
  description:
    "Preview PLUTARA Customer, Trainer, and Admin dashboards independently without authentication.",
};

const ROLE_CARDS = [
  {
    role: "Customer Experience",
    route: "/dashboard",
    cta: "Open Customer Dashboard",
    tone: "bg-sage-50/90 border-sage-200 hover:border-sage-500",
    icon: <User className="h-5 w-5 text-sage-700" strokeWidth={1.6} />,
    persona: "Preview Persona: Ananya Sharma (3-Month Integrated Member)",
    summary:
      "Member sanctuary for tracking active programmes, joining scheduled online sessions, logging weekly wellness habits, and managing memberships.",
    sections: [
      "Overview & quick actions",
      "My Programmes & progress",
      "My Sessions (Zoom / Meet placeholders)",
      "My Wellness Journey & habit tracker",
      "Membership & Pricing tiers",
      "Profile & wellness preferences",
    ],
  },
  {
    role: "Trainer Experience",
    route: "/trainer/dashboard",
    cta: "Open Trainer Dashboard",
    tone: "bg-lavender-50/90 border-lavender-200 hover:border-lavender-500",
    icon: <Compass className="h-5 w-5 text-lavender-500" strokeWidth={1.6} />,
    persona: "Preview Persona: Meera Nair (Breathwork & Mindfulness Specialist)",
    summary:
      "Practitioner workspace to oversee assigned participants, schedule online sessions with meeting links, manage cohorts, and review attendance.",
    sections: [
      "Trainer Overview & weekly schedule",
      "My Participants directory",
      "Session Management & link builder",
      "My Programmes & cohorts",
      "Progress & Attendance Reports",
      "Trainer Profile & expertise",
    ],
  },
  {
    role: "Admin / Founder Experience",
    route: "/admin/dashboard",
    cta: "Open Admin Dashboard",
    tone: "bg-gold-100/45 border-gold-300/80 hover:border-gold-700",
    icon: <ShieldCheck className="h-5 w-5 text-gold-700" strokeWidth={1.6} />,
    persona: "Preview Persona: PLUTARA Founder & Business Operations",
    summary:
      "Comprehensive command workspace spanning customers, trainers, programmes, memberships, enquiries, partnerships, analytics, and website content.",
    sections: [
      "Business Overview & revenue metrics",
      "Customer & Trainer Management",
      "Programme & Membership plans",
      "Session Scheduling & Enquiries",
      "Partnerships, Analytics & CMS",
    ],
  },
];

export default function PortalSelectorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Role Preview Mode"
        title="Explore PLUTARA's three portal experiences."
        description="Temporary unauthenticated demo switcher built for Phase 1 frontend review. Select any role below to inspect its dedicated sidebar navigation, placeholder workflows, and responsive layout."
        surface="beige"
        primaryCta={{ label: "Customer Dashboard", href: "/dashboard" }}
        secondaryCta={{ label: "Back to Public Home", href: "/" }}
      />

      <section className="bg-beige-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gold-300/80 bg-gold-100/40 px-6 py-4">
            <div className="flex items-center gap-3">
              <Sparkles className="h-4 w-4 text-gold-700 shrink-0" />
              <p className="text-xs sm:text-sm text-ink-700 font-light">
                <strong className="font-medium text-ink-900">
                  Frontend Skeleton Notice:
                </strong>{" "}
                All metrics, sessions, forms, and actions use realistic mock
                data. Authentication, database persistence, and live video will
                be connected in Phase 2.
              </p>
            </div>
            <Link
              href="/"
              className="text-xs font-medium uppercase tracking-[0.14em] text-sage-700 hover:text-ink-900"
            >
              Public Website &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
            {ROLE_CARDS.map((card) => (
              <article
                key={card.route}
                className={`flex flex-col justify-between rounded-3xl border p-7 sm:p-8 transition-all duration-300 hover:-translate-y-0.5 ${card.tone}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-beige-300/80 bg-white">
                      {card.icon}
                    </span>
                    <span className="rounded-full border border-beige-300 bg-white/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-ink-500">
                      {card.route}
                    </span>
                  </div>

                  <h2 className="mt-6 font-display text-3xl font-normal text-ink-900">
                    {card.role}
                  </h2>

                  <p className="mt-1.5 text-xs font-medium text-sage-700">
                    {card.persona}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-ink-500 font-light">
                    {card.summary}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-beige-300/70 pt-5 text-xs sm:text-[13px] text-ink-700 font-light">
                    {card.sections.map((sec) => (
                      <li key={sec} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold-500 shrink-0" />
                        <span>{sec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <Button
                    href={card.route}
                    variant="primary"
                    className="w-full justify-between"
                  >
                    <span>{card.cta}</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

