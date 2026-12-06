"use client";

import { useState, type FormEvent } from "react";
import { Edit3 } from "lucide-react";
import {
  Panel,
  PortalModal,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import {
  ADMIN_TRAINERS,
  CUSTOMER_SESSIONS,
  TRAINER_SESSIONS,
  type PortalSession,
} from "@/lib/portal-data";

const ALL_INITIAL: PortalSession[] = [
  ...TRAINER_SESSIONS,
  ...CUSTOMER_SESSIONS.filter(
    (cs) => !TRAINER_SESSIONS.some((ts) => ts.title === cs.title)
  ),
];

const INPUT_CLASS =
  "w-full rounded-xl border border-beige-300 bg-white px-4 py-2.5 text-sm text-ink-900 focus:border-sage-700 focus:outline-none";

export default function AdminSessionsPage() {
  const [sessions, setSessions] = useState<PortalSession[]>(ALL_INITIAL);
  const [editing, setEditing] = useState<PortalSession | null>(null);
  const [editTime, setEditTime] = useState("");
  const [editTrainer, setEditTrainer] = useState("");

  const openEdit = (session: PortalSession) => {
    setEditing(session);
    setEditTime(session.time);
    setEditTrainer(session.trainer);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSessions((prev) =>
      prev.map((s) =>
        s.id === editing.id ? { ...s, time: editTime, trainer: editTrainer } : s
      )
    );
    setEditing(null);
  };

  return (
    <>
      <Panel
        title="Session Management"
        subtitle="View all scheduled sessions across PLUTARA, manage timings, assign trainers, and review attendance"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left text-sm">
            <thead>
              <tr className="border-b border-beige-300 text-[11px] uppercase tracking-[0.14em] text-ink-400">
                <th className="py-3 pr-4 font-medium">Session &amp; Programme</th>
                <th className="py-3 px-4 font-medium">Date &amp; Time</th>
                <th className="py-3 px-4 font-medium">Assigned Trainer</th>
                <th className="py-3 px-4 font-medium">Attendance / Cohort</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 pl-4 font-medium text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-beige-200/80">
              {sessions.map((session) => (
                <tr key={session.id} className="hover:bg-beige-50/70">
                  <td className="py-4 pr-4">
                    <div className="font-medium text-ink-900">
                      {session.title}
                    </div>
                    <div className="text-xs text-ink-400">
                      {session.programme} · {session.platform}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-xs text-ink-700">
                    <div>{session.date}</div>
                    <div className="text-ink-400">{session.time}</div>
                  </td>
                  <td className="py-4 px-4 text-xs font-medium text-ink-800">
                    {session.trainer}
                  </td>
                  <td className="py-4 px-4 text-xs text-ink-600">
                    {session.attendance ?? session.participant ?? "Open Cohort"}
                  </td>
                  <td className="py-4 px-4">
                    <StatusBadge
                      label={session.statusLabel}
                      variant={session.status}
                    />
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <button
                      type="button"
                      onClick={() => openEdit(session)}
                      className="inline-flex items-center gap-1 rounded-full border border-beige-300 px-3 py-1 text-xs text-ink-700 hover:border-sage-500 hover:text-ink-900"
                    >
                      <Edit3 className="h-3 w-3" />
                      <span>Reassign / Time</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <PortalModal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title="Manage Session Timing & Trainer"
        subtitle={editing?.title}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Session Timing
            </label>
            <input
              type="text"
              value={editTime}
              onChange={(e) => setEditTime(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Assigned Trainer
            </label>
            <select
              value={editTrainer}
              onChange={(e) => setEditTrainer(e.target.value)}
              className={INPUT_CLASS}
            >
              {ADMIN_TRAINERS.map((t) => (
                <option key={t.id} value={t.name}>
                  {t.name} ({t.specialisation})
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setEditing(null)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Update
            </Button>
          </div>
        </form>
      </PortalModal>
    </>
  );
}

