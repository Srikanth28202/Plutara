"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import {
  EmptyState,
  Panel,
  ProgressBar,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import { CUSTOMER_PROGRAMMES } from "@/lib/portal-data";

type ProgrammeTab = "all" | "active" | "completed" | "archived";

export default function CustomerProgrammesPage() {
  const [tab, setTab] = useState<ProgrammeTab>("all");

  const filtered = CUSTOMER_PROGRAMMES.filter((item) => {
    if (tab === "all") return true;
    if (tab === "active") return item.status === "active";
    if (tab === "completed") return item.status === "completed";
    return false; // archived shows empty state
  });

  return (
    <Panel
      title="My Programmes"
      subtitle="Track your active cohorts, durations, completion status, and upcoming milestones"
      action={
        <Button href="/programmes" variant="outline" size="sm">
          Browse Catalogue
        </Button>
      }
    >
      {/* Filter Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {(
          [
            { key: "all", label: "All Enrolled (3)" },
            { key: "active", label: "In Progress (2)" },
            { key: "completed", label: "Completed (1)" },
            { key: "archived", label: "Saved / Waitlist (0)" },
          ] as const
        ).map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key)}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
              tab === item.key
                ? "border-sage-700 bg-sage-700 text-beige-50"
                : "border-beige-300 bg-beige-50 text-ink-700 hover:border-sage-500"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-5 w-5" />}
          title="No saved or waitlisted programmes"
          description="You do not have any saved or waitlisted programmes right now. Explore PLUTARA's seasonal offerings to add one."
          action={
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setTab("all")}
            >
              View Enrolled Programmes
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((prog) => (
            <article
              key={prog.id}
              className="flex flex-col justify-between rounded-2xl border border-beige-300/80 bg-beige-50/75 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-700">
                    {prog.pillar} · {prog.duration}
                  </span>
                  <StatusBadge label={prog.statusLabel} variant={prog.status} />
                </div>

                <h3 className="mt-3 font-display text-2xl text-ink-900">
                  {prog.title}
                </h3>
                <p className="mt-1 text-xs text-ink-500">
                  Trainer: {prog.trainer}
                </p>

                <div className="mt-5">
                  <ProgressBar
                    value={prog.progress}
                    label="Progress"
                    tone={prog.status === "completed" ? "gold" : "sage"}
                  />
                </div>
              </div>

              <div className="mt-5 border-t border-beige-300/70 pt-4">
                <span className="block text-[10px] uppercase tracking-[0.14em] text-ink-400">
                  Next Milestone
                </span>
                <p className="mt-1 text-xs text-ink-700">{prog.nextMilestone}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </Panel>
  );
}

