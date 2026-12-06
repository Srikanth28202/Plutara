"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Compass,
  CreditCard,
  Sparkles,
  Video,
} from "lucide-react";
import {
  Panel,
  PortalModal,
  ProgressBar,
  StatCard,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import {
  CUSTOMER_PROGRAMMES,
  CUSTOMER_SESSIONS,
  MOCK_CUSTOMER,
  type PortalSession,
} from "@/lib/portal-data";

export default function CustomerOverviewPage() {
  const [selectedSession, setSelectedSession] = useState<PortalSession | null>(
    null
  );

  const upcomingSessions = CUSTOMER_SESSIONS.filter(
    (s) => s.status === "upcoming"
  );
  const primaryProgramme = CUSTOMER_PROGRAMMES[0];

  return (
    <>
      {/* Welcome Banner */}
      <section className="rounded-3xl border border-gold-300/80 bg-gradient-to-br from-beige-100 via-beige-50 to-sage-50 p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-700">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Welcome Back</span>
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-ink-900">
              Good evening, {MOCK_CUSTOMER.name}.
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-ink-500 font-light">
              Your sanctuary rhythm is active. Your next guided session is{" "}
              <span className="font-medium text-ink-900">
                {upcomingSessions[0]?.title}
              </span>{" "}
              on {upcomingSessions[0]?.date}.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button href="/dashboard/sessions" variant="primary" size="sm" withArrow>
              My Sessions
            </Button>
            <Button href="/dashboard/journey" variant="champagne" size="sm">
              Wellness Journey
            </Button>
          </div>
        </div>
      </section>

      {/* Key Overview Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active Membership"
          value="3-Month"
          detail={`${MOCK_CUSTOMER.membershipPlan} · Expires ${MOCK_CUSTOMER.expiryDate}`}
          tone="champagne"
          icon={<CreditCard className="h-4 w-4" />}
        />
        <StatCard
          label="Selected Programme"
          value="Mind"
          detail={MOCK_CUSTOMER.selectedProgramme}
          tone="sage"
          icon={<BookOpen className="h-4 w-4" />}
        />
        <StatCard
          label="Upcoming Sessions"
          value={upcomingSessions.length}
          detail={`Next: ${upcomingSessions[0]?.date}`}
          tone="lavender"
          icon={<Calendar className="h-4 w-4" />}
        />
        <StatCard
          label="Journey Progress"
          value={`${MOCK_CUSTOMER.overallProgress}%`}
          detail="Weekly habits & cohort milestones"
          tone="rose"
          icon={<Compass className="h-4 w-4" />}
        />
      </div>

      {/* Main Split: Active Programme + Upcoming Sessions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Selected Wellness Programme & Progress */}
        <Panel
          title="Selected Wellness Programme"
          subtitle="Current focus & wellness journey overview"
          action={
            <Link
              href="/dashboard/programmes"
              className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.12em] text-sage-700 hover:text-ink-900"
            >
              <span>All Programmes</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
          className="lg:col-span-6"
        >
          <div className="rounded-2xl border border-sage-200 bg-sage-50/70 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-sage-700">
                  {primaryProgramme.pillar} Pillar · {primaryProgramme.duration}
                </span>
                <h3 className="mt-1 font-display text-2xl text-ink-900">
                  {primaryProgramme.title}
                </h3>
                <p className="mt-1 text-xs text-ink-500">
                  Guided by {primaryProgramme.trainer}
                </p>
              </div>
              <StatusBadge label={primaryProgramme.statusLabel} variant="active" />
            </div>

            <div className="mt-5">
              <ProgressBar
                value={primaryProgramme.progress}
                label="Programme Completion"
                tone="sage"
              />
            </div>

            <div className="mt-4 border-t border-sage-200/80 pt-3 text-xs text-ink-700">
              <span className="font-medium">Next Milestone:</span>{" "}
              {primaryProgramme.nextMilestone}
            </div>
          </div>

          {/* Wellness Journey Progress Snippet */}
          <div className="mt-5 space-y-3 rounded-2xl border border-beige-200 bg-beige-50/80 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-gold-700">
                Wellness Journey Progress
              </span>
              <Link
                href="/dashboard/journey"
                className="text-xs text-sage-700 hover:underline"
              >
                Open Tracker
              </Link>
            </div>
            <ProgressBar
              value={75}
              label="Winter Calm 21-Day Challenge"
              tone="lavender"
            />
            <ProgressBar
              value={64}
              label="Weekly Habit Rhythm (18 / 28 check-ins)"
              tone="gold"
            />
          </div>
        </Panel>

        {/* Upcoming Sessions */}
        <Panel
          title="Upcoming Sessions"
          subtitle="Scheduled online sessions with your practitioners"
          action={
            <Link
              href="/dashboard/sessions"
              className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.12em] text-sage-700 hover:text-ink-900"
            >
              <span>View Schedule</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
          className="lg:col-span-6"
        >
          <div className="space-y-4">
            {upcomingSessions.map((session) => (
              <div
                key={session.id}
                className="flex flex-col gap-4 rounded-2xl border border-beige-300/80 bg-beige-50/75 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge label={session.platform} variant="upcoming" />
                    <span className="text-xs text-ink-400">
                      {session.date} · {session.time}
                    </span>
                  </div>
                  <h3 className="font-display text-xl text-ink-900">
                    {session.title}
                  </h3>
                  <p className="text-xs text-ink-500">
                    {session.trainer} · {session.trainerRole}
                  </p>
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant="primary"
                  onClick={() => setSelectedSession(session)}
                  className="shrink-0"
                >
                  <Video className="h-3.5 w-3.5" />
                  <span>Join Session</span>
                </Button>
              </div>
            ))}
          </div>

          {/* Quick Access Buttons */}
          <div className="mt-6 border-t border-beige-200 pt-5">
            <span className="mb-3 block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-400">
              Quick Access
            </span>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <Link
                href="/dashboard/programmes"
                className="rounded-xl border border-beige-300 bg-white px-3 py-2.5 text-center text-xs font-medium text-ink-700 transition-colors hover:border-sage-500 hover:bg-sage-50"
              >
                My Programmes
              </Link>
              <Link
                href="/dashboard/journey"
                className="rounded-xl border border-beige-300 bg-white px-3 py-2.5 text-center text-xs font-medium text-ink-700 transition-colors hover:border-sage-500 hover:bg-sage-50"
              >
                Habit Tracker
              </Link>
              <Link
                href="/dashboard/membership"
                className="rounded-xl border border-beige-300 bg-white px-3 py-2.5 text-center text-xs font-medium text-ink-700 transition-colors hover:border-sage-500 hover:bg-sage-50"
              >
                Upgrade Plan
              </Link>
              <Link
                href="/dashboard/profile"
                className="rounded-xl border border-beige-300 bg-white px-3 py-2.5 text-center text-xs font-medium text-ink-700 transition-colors hover:border-sage-500 hover:bg-sage-50"
              >
                Preferences
              </Link>
            </div>
          </div>
        </Panel>
      </div>

      {/* Placeholder Join Session Modal */}
      <PortalModal
        open={Boolean(selectedSession)}
        onClose={() => setSelectedSession(null)}
        title={selectedSession?.title ?? "Join Session"}
        subtitle="Online session room placeholder"
      >
        {selectedSession && (
          <div className="space-y-4 text-sm text-ink-700 font-light">
            <div className="rounded-2xl border border-sage-200 bg-sage-50/80 p-4 space-y-2">
              <p>
                <span className="font-medium text-ink-900">Date &amp; Time:</span>{" "}
                {selectedSession.date} · {selectedSession.time}
              </p>
              <p>
                <span className="font-medium text-ink-900">Practitioner:</span>{" "}
                {selectedSession.trainer} ({selectedSession.trainerRole})
              </p>
              <p>
                <span className="font-medium text-ink-900">Platform:</span>{" "}
                {selectedSession.platform}
              </p>
              <p className="break-all text-xs text-sage-700">
                Placeholder Link: {selectedSession.meetingLink}
              </p>
            </div>
            <p className="text-xs text-ink-500">
              Live video conferencing integration is scoped for Phase 2. In the
              final release, this action will launch your scheduled{" "}
              {selectedSession.platform} room directly.
            </p>
            <div className="flex justify-end">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => setSelectedSession(null)}
              >
                Close Preview
              </Button>
            </div>
          </div>
        )}
      </PortalModal>
    </>
  );
}

