"use client";

import { useState } from "react";
import { Calendar, Video } from "lucide-react";
import {
  EmptyState,
  Panel,
  PortalModal,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import { CUSTOMER_SESSIONS, type PortalSession } from "@/lib/portal-data";

export default function CustomerSessionsPage() {
  const [filter, setFilter] = useState<"upcoming" | "previous" | "cancelled">(
    "upcoming"
  );
  const [activeSession, setActiveSession] = useState<PortalSession | null>(
    null
  );

  const visibleSessions = CUSTOMER_SESSIONS.filter((s) => {
    if (filter === "upcoming") return s.status === "upcoming";
    if (filter === "previous") return s.status === "completed";
    return false;
  });

  return (
    <>
      <Panel
        title="My Sessions"
        subtitle="Manage your upcoming online sessions, trainer details, and past attendance"
        action={
          <Button href="/contact#book-a-session" variant="champagne" size="sm">
            Request 1:1 Session
          </Button>
        }
      >
        <div className="mb-6 flex flex-wrap gap-2">
          {(
            [
              { key: "upcoming", label: "Upcoming Sessions (2)" },
              { key: "previous", label: "Previous Sessions (2)" },
              { key: "cancelled", label: "Rescheduled / Cancelled (0)" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                filter === tab.key
                  ? "border-sage-700 bg-sage-700 text-beige-50"
                  : "border-beige-300 bg-beige-50 text-ink-700 hover:border-sage-500"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {visibleSessions.length === 0 ? (
          <EmptyState
            icon={<Calendar className="h-5 w-5" />}
            title="No rescheduled or cancelled sessions"
            description="All of your scheduled sessions are currently on track."
            action={
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setFilter("upcoming")}
              >
                View Upcoming Sessions
              </Button>
            }
          />
        ) : (
          <div className="space-y-4">
            {visibleSessions.map((session) => (
              <div
                key={session.id}
                className="flex flex-col gap-4 rounded-2xl border border-beige-300/80 bg-beige-50/75 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge
                      label={session.statusLabel}
                      variant={session.status}
                    />
                    <span className="rounded-full border border-beige-300 bg-white px-2.5 py-0.5 text-[11px] text-ink-700">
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
                    Programme: <span className="text-ink-800">{session.programme}</span>
                  </p>
                  <p className="text-xs text-ink-500">
                    Trainer:{" "}
                    <span className="font-medium text-ink-900">
                      {session.trainer}
                    </span>{" "}
                    — {session.trainerRole}
                  </p>
                </div>

                <div className="shrink-0">
                  {session.status === "upcoming" ? (
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={() => setActiveSession(session)}
                    >
                      <Video className="h-3.5 w-3.5" />
                      <span>Join Session</span>
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveSession(session)}
                    >
                      View Summary
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Panel>

      <PortalModal
        open={Boolean(activeSession)}
        onClose={() => setActiveSession(null)}
        title={activeSession?.title ?? "Session Preview"}
        subtitle={
          activeSession?.status === "upcoming"
            ? "Placeholder video session link"
            : "Completed session notes placeholder"
        }
      >
        {activeSession && (
          <div className="space-y-4 text-sm text-ink-700 font-light">
            <div className="rounded-2xl border border-beige-300 bg-white p-4 space-y-2">
              <p>
                <strong className="font-medium text-ink-900">Schedule:</strong>{" "}
                {activeSession.date} ({activeSession.time})
              </p>
              <p>
                <strong className="font-medium text-ink-900">Trainer:</strong>{" "}
                {activeSession.trainer} · {activeSession.trainerRole}
              </p>
              <p className="text-xs text-sage-700 break-all">
                {activeSession.platform} URL: {activeSession.meetingLink}
              </p>
            </div>
            <p className="text-xs text-ink-500">
              {activeSession.status === "upcoming"
                ? "This is a placeholder Join Session preview. Live video conferencing will be enabled once backend scheduling is connected."
                : "Session reflection notes and recordings (if enabled) will appear here in Phase 2."}
            </p>
            <div className="flex justify-end">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => setActiveSession(null)}
              >
                Done
              </Button>
            </div>
          </div>
        )}
      </PortalModal>
    </>
  );
}

