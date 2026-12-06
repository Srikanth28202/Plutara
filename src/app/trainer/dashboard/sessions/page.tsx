"use client";

import { useState, type FormEvent } from "react";
import { Calendar, Edit3, Plus, Video } from "lucide-react";
import {
  EmptyState,
  Panel,
  PortalModal,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import {
  TRAINER_PROGRAMMES,
  TRAINER_SESSIONS,
  type PortalSession,
} from "@/lib/portal-data";

const INPUT_CLASS =
  "w-full rounded-xl border border-beige-300 bg-white px-4 py-2.5 text-sm text-ink-900 focus:border-sage-700 focus:outline-none";

export default function TrainerSessionsPage() {
  const [sessions, setSessions] = useState<PortalSession[]>(TRAINER_SESSIONS);
  const [tab, setTab] = useState<"upcoming" | "history" | "drafts">("upcoming");
  const [createOpen, setCreateOpen] = useState(false);
  const [editingSession, setEditingSession] = useState<PortalSession | null>(
    null
  );

  // Create form state
  const [newTitle, setNewTitle] = useState("");
  const [newProgramme, setNewProgramme] = useState(TRAINER_PROGRAMMES[0].title);
  const [newDate, setNewDate] = useState("Friday, 12 Dec 2026");
  const [newTime, setNewTime] = useState("10:00 – 10:45 GMT");
  const [newPlatform, setNewPlatform] = useState<"Zoom" | "Google Meet">("Zoom");
  const [newLink, setNewLink] = useState("https://zoom.us/j/plutara-new");

  // Edit link state
  const [editLink, setEditLink] = useState("");
  const [editTime, setEditTime] = useState("");

  const visible = sessions.filter((s) => {
    if (tab === "upcoming") return s.status === "upcoming";
    if (tab === "history") return s.status === "completed";
    return false;
  });

  const handleCreateSession = (e: FormEvent) => {
    e.preventDefault();
    const created: PortalSession = {
      id: `ts-${Date.now()}`,
      title: newTitle.trim() || "Guided Holistic Practice",
      programme: newProgramme,
      date: newDate,
      time: newTime,
      trainer: "Meera Nair",
      trainerRole: "Lead Facilitator",
      participant: "Assigned Cohort",
      platform: newPlatform,
      meetingLink: newLink,
      status: "upcoming",
      statusLabel: "Scheduled",
    };
    setSessions((prev) => [created, ...prev]);
    setNewTitle("");
    setCreateOpen(false);
    setTab("upcoming");
  };

  const openEditor = (session: PortalSession) => {
    setEditingSession(session);
    setEditLink(session.meetingLink);
    setEditTime(session.time);
  };

  const handleSaveEdit = (e: FormEvent) => {
    e.preventDefault();
    if (!editingSession) return;
    setSessions((prev) =>
      prev.map((s) =>
        s.id === editingSession.id
          ? { ...s, meetingLink: editLink, time: editTime }
          : s
      )
    );
    setEditingSession(null);
  };

  return (
    <>
      <Panel
        title="Session Management"
        subtitle="Create online sessions, attach Google Meet or Zoom links, and review history"
        action={
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => setCreateOpen(true)}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Schedule Session</span>
          </Button>
        }
      >
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            {
              key: "upcoming" as const,
              label: `Upcoming (${
                sessions.filter((s) => s.status === "upcoming").length
              })`,
            },
            {
              key: "history" as const,
              label: `Session History (${
                sessions.filter((s) => s.status === "completed").length
              })`,
            },
            { key: "drafts" as const, label: "Pending Requests (0)" },
          ].map((item) => (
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

        {visible.length === 0 ? (
          <EmptyState
            icon={<Calendar className="h-5 w-5" />}
            title="No pending session requests"
            description="Any 1:1 session requests awaiting confirmation will appear here."
            action={
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCreateOpen(true)}
              >
                Create New Session
              </Button>
            }
          />
        ) : (
          <div className="space-y-4">
            {visible.map((session) => (
              <div
                key={session.id}
                className="flex flex-col gap-4 rounded-2xl border border-beige-300/80 bg-beige-50/75 p-5 md:flex-row md:items-center md:justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge
                      label={session.statusLabel}
                      variant={session.status}
                    />
                    <span className="inline-flex items-center gap-1 rounded-full border border-beige-300 bg-white px-2.5 py-0.5 text-[11px] text-ink-700">
                      <Video className="h-3 w-3 text-sage-700" />
                      {session.platform}
                    </span>
                    <span className="text-xs text-ink-500">
                      {session.date} · {session.time}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl text-ink-900">
                    {session.title}
                  </h3>
                  <p className="text-xs text-ink-500">
                    {session.programme} · {session.participant}
                    {session.attendance ? ` · ${session.attendance}` : ""}
                  </p>
                  <p className="text-xs text-sage-700 break-all">
                    Meeting Link: {session.meetingLink}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  {session.status === "upcoming" && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => openEditor(session)}
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Edit Link / Time</span>
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Panel>

      {/* Create Session Modal */}
      <PortalModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Schedule Online Session"
        subtitle="Add a new session with Zoom or Google Meet placeholder link"
      >
        <form onSubmit={handleCreateSession} className="space-y-4">
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Session Title
            </label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g., Afternoon Breath & Clarity Reset"
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Programme
            </label>
            <select
              value={newProgramme}
              onChange={(e) => setNewProgramme(e.target.value)}
              className={INPUT_CLASS}
            >
              {TRAINER_PROGRAMMES.map((prog) => (
                <option key={prog.id} value={prog.title}>
                  {prog.title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Date
              </label>
              <input
                type="text"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Time Window
              </label>
              <input
                type="text"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Platform
              </label>
              <select
                value={newPlatform}
                onChange={(e) =>
                  setNewPlatform(e.target.value as "Zoom" | "Google Meet")
                }
                className={INPUT_CLASS}
              >
                <option value="Zoom">Zoom</option>
                <option value="Google Meet">Google Meet</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Meeting URL
              </label>
              <input
                type="url"
                value={newLink}
                onChange={(e) => setNewLink(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setCreateOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Add Session
            </Button>
          </div>
        </form>
      </PortalModal>

      {/* Edit Session Modal */}
      <PortalModal
        open={Boolean(editingSession)}
        onClose={() => setEditingSession(null)}
        title="Update Session Details"
        subtitle={editingSession?.title}
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Time Window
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
              Google Meet / Zoom Link
            </label>
            <input
              type="url"
              value={editLink}
              onChange={(e) => setEditLink(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setEditingSession(null)}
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

