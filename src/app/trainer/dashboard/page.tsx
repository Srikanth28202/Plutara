import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import {
  Panel,
  ProgressBar,
  StatCard,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import {
  MOCK_TRAINER,
  TRAINER_PARTICIPANTS,
  TRAINER_PROGRAMMES,
  TRAINER_SESSIONS,
} from "@/lib/portal-data";

export default function TrainerOverviewPage() {
  const upcoming = TRAINER_SESSIONS.filter((s) => s.status === "upcoming");
  const activeProgrammes = TRAINER_PROGRAMMES.filter(
    (p) => p.status === "active"
  );

  return (
    <>
      {/* Welcome Header */}
      <section className="rounded-3xl border border-lavender-200 bg-gradient-to-br from-lavender-50 via-beige-50 to-sage-50 p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-sage-700">
              <Sparkles className="h-3.5 w-3.5 text-gold-700" />
              <span>Practitioner Studio</span>
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-ink-900">
              Welcome, {MOCK_TRAINER.name}.
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-ink-500 font-light">
              {MOCK_TRAINER.title}. You have{" "}
              <span className="font-medium text-ink-900">
                {upcoming.length} scheduled online sessions
              </span>{" "}
              and {activeProgrammes.length} active cohorts this week.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              href="/trainer/dashboard/sessions"
              variant="primary"
              size="sm"
              withArrow
            >
              Manage Sessions
            </Button>
            <Button
              href="/trainer/dashboard/participants"
              variant="outline"
              size="sm"
            >
              View Participants
            </Button>
          </div>
        </div>
      </section>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Assigned Participants"
          value={TRAINER_PARTICIPANTS.length}
          detail="Across individual & cohort tracks"
          tone="sage"
          icon={<Users className="h-4 w-4" />}
        />
        <StatCard
          label="Upcoming Sessions"
          value={upcoming.length}
          detail={`Next: ${upcoming[0]?.date}`}
          tone="lavender"
          icon={<Video className="h-4 w-4" />}
        />
        <StatCard
          label="Programmes Handled"
          value={TRAINER_PROGRAMMES.length}
          detail={`${activeProgrammes.length} active · 1 completed`}
          tone="champagne"
          icon={<BookOpen className="h-4 w-4" />}
        />
        <StatCard
          label="Weekly Attendance"
          value="94%"
          detail="Average across current cohorts"
          tone="rose"
          icon={<Calendar className="h-4 w-4" />}
        />
      </div>

      {/* Weekly Schedule + Assigned Participants */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Panel
          title="Weekly Schedule"
          subtitle="Upcoming facilitated sessions & meeting platforms"
          action={
            <Link
              href="/trainer/dashboard/sessions"
              className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.12em] text-sage-700 hover:text-ink-900"
            >
              <span>Session Manager</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
          className="lg:col-span-7"
        >
          <div className="space-y-3.5">
            {upcoming.map((sess) => (
              <div
                key={sess.id}
                className="flex flex-col gap-3 rounded-2xl border border-beige-300/80 bg-beige-50/75 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge label={sess.platform} variant="upcoming" />
                    <span className="text-xs text-ink-500">
                      {sess.date} · {sess.time}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl text-ink-900">
                    {sess.title}
                  </h3>
                  <p className="text-xs text-ink-500">
                    {sess.programme} · {sess.participant}
                  </p>
                </div>
                <Link
                  href="/trainer/dashboard/sessions"
                  className="inline-flex items-center justify-center rounded-full border border-sage-700 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.1em] text-sage-700 transition-colors hover:bg-sage-700 hover:text-beige-50 shrink-0"
                >
                  Open Details
                </Link>
              </div>
            ))}
          </div>
        </Panel>

        <Panel
          title="Assigned Participants"
          subtitle="Recent progress snapshot"
          action={
            <Link
              href="/trainer/dashboard/participants"
              className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.12em] text-sage-700 hover:text-ink-900"
            >
              <span>All Participants</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
          className="lg:col-span-5"
        >
          <div className="space-y-4">
            {TRAINER_PARTICIPANTS.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-beige-200 bg-beige-50/70 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-medium text-ink-900">
                      {p.name}
                    </div>
                    <div className="text-xs text-ink-500">{p.programme}</div>
                  </div>
                  <StatusBadge label={p.statusLabel} variant={p.status} />
                </div>
                <ProgressBar value={p.progress} tone="sage" />
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}

