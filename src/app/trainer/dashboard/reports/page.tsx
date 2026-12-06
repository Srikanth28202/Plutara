import {
  Panel,
  ProgressBar,
  StatCard,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { TRAINER_PARTICIPANTS } from "@/lib/portal-data";

export default function TrainerReportsPage() {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Average Attendance"
          value="94%"
          detail="Across last 12 facilitated sessions"
          tone="sage"
        />
        <StatCard
          label="Cohort Completion"
          value="78%"
          detail="Average participant milestone pace"
          tone="lavender"
        />
        <StatCard
          label="Weekly Summaries Logged"
          value="4 / 4"
          detail="All active cohorts up to date"
          tone="champagne"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Panel
          title="Participant Progress Tracking"
          subtitle="Individual completion & attendance overview"
          className="lg:col-span-7"
        >
          <div className="space-y-4">
            {TRAINER_PARTICIPANTS.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-beige-200 bg-beige-50/75 p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-sm font-medium text-ink-900">
                      {p.name}
                    </span>
                    <span className="ml-2 text-xs text-ink-500">
                      ({p.programme})
                    </span>
                  </div>
                  <span className="text-xs text-ink-700">
                    Attendance: <strong>{p.attendanceRate}</strong>
                  </span>
                </div>
                <ProgressBar value={p.progress} tone="sage" />
              </div>
            ))}
          </div>
        </Panel>

        <Panel
          title="Weekly Progress Summaries"
          subtitle="Recent cohort notes & attendance logs"
          className="lg:col-span-5"
        >
          <div className="space-y-4">
            {[
              {
                week: "Week of 01 Dec 2026",
                cohort: "Mindful Nervous System Reset",
                attendance: "13 / 14 attended",
                note: "Strong engagement in evening down-regulation breathwork.",
              },
              {
                week: "Week of 01 Dec 2026",
                cohort: "Corporate Focus & Clarity Cohort",
                attendance: "17 / 18 attended",
                note: "Teams requested an extra 10-minute midday audio cue.",
              },
              {
                week: "Week of 24 Nov 2026",
                cohort: "Women's Restorative Rhythm",
                attendance: "10 / 11 attended",
                note: "High completion on restorative sleep journaling.",
              },
            ].map((summary) => (
              <div
                key={summary.cohort + summary.week}
                className="rounded-2xl border border-beige-300/80 bg-white p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-gold-700">
                    {summary.week}
                  </span>
                  <StatusBadge label={summary.attendance} variant="active" />
                </div>
                <h3 className="font-display text-lg text-ink-900">
                  {summary.cohort}
                </h3>
                <p className="text-xs leading-relaxed text-ink-500 font-light">
                  {summary.note}
                </p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}

