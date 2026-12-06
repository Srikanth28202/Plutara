import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  CreditCard,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Panel,
  ProgressBar,
  StatCard,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import {
  ADMIN_CUSTOMERS,
  ADMIN_ENQUIRIES,
  ADMIN_PROGRAMMES,
  ADMIN_TRAINERS,
  TRAINER_SESSIONS,
} from "@/lib/portal-data";

export default function AdminOverviewPage() {
  const activeMemberships = ADMIN_CUSTOMERS.filter(
    (c) => c.status === "active"
  ).length;
  const activeProgrammes = ADMIN_PROGRAMMES.filter(
    (p) => p.availability === "active"
  ).length;
  const upcomingSessions = TRAINER_SESSIONS.filter(
    (s) => s.status === "upcoming"
  ).length;

  return (
    <>
      {/* Founder Welcome Banner */}
      <section className="rounded-3xl border border-gold-300/80 bg-gradient-to-br from-beige-100 via-beige-50 to-gold-100/45 p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
              Founder Command Workspace
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-ink-900">
              PLUTARA Business Overview
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ink-500 font-light">
              Central operations preview across customers, trainers, programmes,
              memberships, partnerships, and public website content
              (placeholder metrics).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              href="/admin/dashboard/programmes"
              variant="primary"
              size="sm"
              withArrow
            >
              Manage Programmes
            </Button>
            <Button href="/admin/dashboard/content" variant="outline" size="sm">
              Website Content
            </Button>
          </div>
        </div>
      </section>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          label="Registered Customers"
          value="148"
          detail="+14 this month (placeholder)"
          tone="sage"
          icon={<Users className="h-4 w-4" />}
        />
        <StatCard
          label="Active Memberships"
          value={96 + activeMemberships}
          detail="Trial, 1M, 3M & 6M tiers"
          tone="champagne"
          icon={<CreditCard className="h-4 w-4" />}
        />
        <StatCard
          label="Total Trainers"
          value={ADMIN_TRAINERS.length}
          detail="3 active · 1 sabbatical"
          tone="lavender"
          icon={<ShieldCheck className="h-4 w-4" />}
        />
        <StatCard
          label="Active Programmes"
          value={activeProgrammes}
          detail={`${ADMIN_PROGRAMMES.length} total in catalogue`}
          tone="neutral"
          icon={<BookOpen className="h-4 w-4" />}
        />
        <StatCard
          label="Upcoming Sessions"
          value={upcomingSessions}
          detail="Across online rooms"
          tone="rose"
          icon={<Calendar className="h-4 w-4" />}
        />
        <StatCard
          label="Monthly Revenue"
          value="£14,820"
          detail="Placeholder revenue metric"
          tone="champagne"
          icon={<TrendingUp className="h-4 w-4" />}
        />
      </div>

      {/* Revenue Snapshot + Recent Registrations */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Panel
          title="Revenue Overview (Placeholder)"
          subtitle="Monthly distribution across memberships, mentorship, and corporate partnerships"
          action={
            <Link
              href="/admin/dashboard/reports"
              className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.12em] text-sage-700 hover:text-ink-900"
            >
              <span>Full Analytics</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
          className="lg:col-span-6"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3 rounded-2xl border border-beige-200 bg-beige-50 p-4 text-center">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.14em] text-ink-400">
                  Memberships
                </span>
                <span className="mt-1 block font-display text-2xl text-ink-900">
                  £8,940
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.14em] text-ink-400">
                  1:1 &amp; Cohorts
                </span>
                <span className="mt-1 block font-display text-2xl text-ink-900">
                  £3,680
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.14em] text-ink-400">
                  Corporate
                </span>
                <span className="mt-1 block font-display text-2xl text-ink-900">
                  £2,200
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <ProgressBar
                value={60}
                label="Membership Subscriptions (60%)"
                tone="sage"
              />
              <ProgressBar
                value={25}
                label="Personal Mentorship & Group Cohorts (25%)"
                tone="gold"
              />
              <ProgressBar
                value={15}
                label="Corporate & Institutional Partnerships (15%)"
                tone="lavender"
              />
            </div>
          </div>
        </Panel>

        <Panel
          title="Recent Registrations & Enquiries"
          subtitle="Latest customer onboarding and website requests"
          action={
            <Link
              href="/admin/dashboard/enquiries"
              className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.12em] text-sage-700 hover:text-ink-900"
            >
              <span>All Enquiries</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
          className="lg:col-span-6"
        >
          <div className="space-y-3">
            {ADMIN_ENQUIRIES.map((enq) => (
              <div
                key={enq.id}
                className="flex flex-col gap-2 rounded-2xl border border-beige-200 bg-beige-50/75 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-gold-700">
                      {enq.type}
                    </span>
                    <span className="text-xs text-ink-400">· {enq.date}</span>
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-ink-900">
                    {enq.name}
                  </div>
                  <div className="text-xs text-ink-500">{enq.subject}</div>
                </div>
                <StatusBadge label={enq.statusLabel} variant={enq.status} />
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}

