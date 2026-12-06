"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import {
  Panel,
  ProgressBar,
  StatCard,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { INITIAL_HABITS } from "@/lib/portal-data";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function CustomerJourneyPage() {
  const [habits, setHabits] = useState(INITIAL_HABITS);

  const toggleDay = (habitId: string, dayIdx: number) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const nextDays = [...h.daysCompleted];
        nextDays[dayIdx] = !nextDays[dayIdx];
        return { ...h, daysCompleted: nextDays };
      })
    );
  };

  const totalChecks = habits.reduce(
    (sum, h) => sum + h.daysCompleted.filter(Boolean).length,
    0
  );
  const maxChecks = habits.length * 7;
  const weeklyPercent = Math.round((totalChecks / maxChecks) * 100);

  return (
    <>
      {/* Top Journey Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Weekly Habit Completion"
          value={`${weeklyPercent}%`}
          detail={`${totalChecks} of ${maxChecks} mindful check-ins`}
          tone="sage"
        />
        <StatCard
          label="Active Challenge"
          value="Day 16 / 21"
          detail="Winter Calm 21-Day Challenge"
          tone="lavender"
        />
        <StatCard
          label="Completed Activities"
          value="24"
          detail="Sessions, reflections & breath practices"
          tone="champagne"
        />
      </div>

      {/* Personal Wellness Goals */}
      <Panel
        title="Personal Wellness Goals"
        subtitle="Your intentional focus areas for the current 3-month cycle"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              goal: "Establish steady evening wind-down & sleep cadence",
              pillar: "Mind",
              progress: 78,
              tone: "lavender" as const,
            },
            {
              goal: "Complete 3 gentle mobility flows per week",
              pillar: "Move",
              progress: 65,
              tone: "sage" as const,
            },
            {
              goal: "Adopt warm seasonal lunches & hydration rhythm",
              pillar: "Nourish",
              progress: 82,
              tone: "rose" as const,
            },
          ].map((item) => (
            <div
              key={item.goal}
              className="rounded-2xl border border-beige-300/80 bg-beige-50/75 p-5 space-y-4"
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-700">
                {item.pillar} Goal
              </span>
              <h3 className="font-display text-xl text-ink-900 leading-snug">
                {item.goal}
              </h3>
              <ProgressBar value={item.progress} label="Progress" tone={item.tone} />
            </div>
          ))}
        </div>
      </Panel>

      {/* Interactive Weekly Habit Tracker */}
      <Panel
        title="Weekly Habit Tracker"
        subtitle="Click any day circle below to toggle completion (demo state)"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead>
              <tr className="border-b border-beige-300/80 text-[11px] uppercase tracking-[0.14em] text-ink-400">
                <th className="py-3 pr-4 font-medium">Daily Ritual</th>
                <th className="py-3 px-2 font-medium">Pillar</th>
                {DAYS.map((d) => (
                  <th key={d} className="py-3 px-2 text-center font-medium">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-beige-200/80">
              {habits.map((habit) => (
                <tr key={habit.id}>
                  <td className="py-4 pr-4 font-medium text-ink-900">
                    {habit.label}
                  </td>
                  <td className="py-4 px-2">
                    <StatusBadge label={habit.pillar} variant="trial" />
                  </td>
                  {habit.daysCompleted.map((done, idx) => (
                    <td key={DAYS[idx]} className="py-4 px-2 text-center">
                      <button
                        type="button"
                        onClick={() => toggleDay(habit.id, idx)}
                        aria-label={`Toggle ${habit.label} for ${DAYS[idx]}`}
                        className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full border transition-all ${
                          done
                            ? "border-sage-700 bg-sage-700 text-beige-50"
                            : "border-beige-300 bg-white text-transparent hover:border-sage-500"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2} />
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* Challenge & Activity Progress */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Panel
          title="Challenge Progress"
          subtitle="Seasonal community practices"
        >
          <div className="space-y-4">
            <div className="rounded-2xl border border-lavender-200 bg-lavender-50/75 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-lavender-500">
                  <Sparkles className="h-3.5 w-3.5" />
                  Active Challenge
                </span>
                <StatusBadge label="Day 16 of 21" variant="upcoming" />
              </div>
              <h3 className="font-display text-2xl text-ink-900">
                Winter Calm 21-Day Challenge
              </h3>
              <ProgressBar value={76} label="Completion" tone="lavender" />
            </div>

            <div className="rounded-2xl border border-beige-300/80 bg-beige-50/75 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gold-700">
                  Completed Challenge
                </span>
                <StatusBadge label="Completed" variant="completed" />
              </div>
              <h3 className="font-display text-2xl text-ink-900">
                Autumn Nourishment Reset
              </h3>
              <ProgressBar value={100} label="Completion" tone="gold" />
            </div>
          </div>
        </Panel>

        <Panel
          title="Personal Progress Overview"
          subtitle="Balanced engagement across PLUTARA pillars"
        >
          <div className="space-y-5 pt-1">
            <ProgressBar value={82} label="Mind · Stillness & Breathwork" tone="lavender" />
            <ProgressBar value={64} label="Move · Somatic Mobility" tone="sage" />
            <ProgressBar value={74} label="Nourish · Seasonal Rituals" tone="rose" />
            <ProgressBar value={90} label="Session Attendance Consistency" tone="gold" />
          </div>
        </Panel>
      </div>
    </>
  );
}

