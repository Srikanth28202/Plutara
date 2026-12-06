"use client";

import { useState } from "react";
import { Search, Users } from "lucide-react";
import {
  EmptyState,
  Panel,
  ProgressBar,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import { TRAINER_PARTICIPANTS } from "@/lib/portal-data";

export default function TrainerParticipantsPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = TRAINER_PARTICIPANTS.filter((p) => {
    const matchesQuery =
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.programme.toLowerCase().includes(query.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || p.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  return (
    <Panel
      title="My Participants"
      subtitle="Assigned customers, programme enrolments, attendance, and progress overview"
    >
      {/* Search & Status Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search participant or programme..."
            className="w-full rounded-full border border-beige-300 bg-beige-50/80 py-2 pl-10 pr-4 text-xs text-ink-900 placeholder:text-ink-400 focus:border-sage-700 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { key: "all", label: "All" },
            { key: "active", label: "Active" },
            { key: "trial", label: "New Intake" },
            { key: "completed", label: "Completed" },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setStatusFilter(item.key)}
              className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                statusFilter === item.key
                  ? "border-sage-700 bg-sage-700 text-beige-50"
                  : "border-beige-300 bg-beige-50 text-ink-700 hover:border-sage-500"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Users className="h-5 w-5" />}
          title="No matching participants"
          description="Try adjusting your search query or status filter to view assigned participants."
          action={
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setQuery("");
                setStatusFilter("all");
              }}
            >
              Reset Filters
            </Button>
          }
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-beige-300 text-[11px] uppercase tracking-[0.14em] text-ink-400">
                <th className="py-3 pr-4 font-medium">Participant</th>
                <th className="py-3 px-4 font-medium">Programme &amp; Membership</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Attendance</th>
                <th className="py-3 pl-4 font-medium w-44">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-beige-200/80">
              {filtered.map((participant) => (
                <tr key={participant.id} className="hover:bg-beige-50/70">
                  <td className="py-4 pr-4">
                    <div className="font-medium text-ink-900">
                      {participant.name}
                    </div>
                    <div className="text-xs text-ink-400">
                      Last session: {participant.lastSession}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-ink-800">{participant.programme}</div>
                    <div className="text-xs text-ink-400">
                      {participant.membership}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <StatusBadge
                      label={participant.statusLabel}
                      variant={participant.status}
                    />
                  </td>
                  <td className="py-4 px-4 text-xs font-medium text-ink-700">
                    {participant.attendanceRate}
                  </td>
                  <td className="py-4 pl-4">
                    <ProgressBar value={participant.progress} tone="sage" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}

