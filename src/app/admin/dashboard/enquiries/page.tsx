"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import {
  EmptyState,
  Panel,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import {
  ADMIN_ENQUIRIES,
  type AdminEnquiryRecord,
} from "@/lib/portal-data";

export default function AdminEnquiriesPage() {
  const [records, setRecords] = useState<AdminEnquiryRecord[]>(ADMIN_ENQUIRIES);
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const visible = records.filter((r) =>
    typeFilter === "all" ? true : r.type === typeFilter
  );

  const markResolved = (id: string) => {
    setRecords((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: "completed", statusLabel: "Resolved" }
          : r
      )
    );
  };

  return (
    <Panel
      title="Enquiries & Registrations"
      subtitle="Track website enquiries, session booking requests, and new member registrations"
    >
      <div className="mb-6 flex flex-wrap gap-2">
        {[
          { key: "all", label: "All Records" },
          { key: "Enquiry", label: "Website Enquiries" },
          { key: "Booking", label: "Session Bookings" },
          { key: "Registration", label: "New Registrations" },
          { key: "Archived", label: "Archived (0)" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setTypeFilter(tab.key)}
            className={`rounded-full border px-4 py-1.5 text-xs transition-colors ${
              typeFilter === tab.key
                ? "border-sage-700 bg-sage-700 text-beige-50"
                : "border-beige-300 bg-beige-50 text-ink-700 hover:border-sage-500"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={<Mail className="h-5 w-5" />}
          title="No archived enquiries"
          description="Resolved enquiries and registrations remain visible in the main list until archived."
          action={
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setTypeFilter("all")}
            >
              Show All Records
            </Button>
          }
        />
      ) : (
        <div className="space-y-3.5">
          {visible.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-2xl border border-beige-300/80 bg-beige-50/75 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge
                    label={item.statusLabel}
                    variant={item.status}
                  />
                  <span className="rounded-full border border-beige-300 bg-white px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-gold-700">
                    {item.type}
                  </span>
                  <span className="text-xs text-ink-400">{item.date}</span>
                </div>
                <h3 className="font-display text-2xl text-ink-900">
                  {item.name}
                </h3>
                <p className="text-xs text-ink-500">
                  {item.email} · {item.subject}
                </p>
              </div>

              <div className="shrink-0">
                {item.status !== "completed" ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => markResolved(item.id)}
                  >
                    Mark Resolved
                  </Button>
                ) : (
                  <span className="text-xs uppercase tracking-[0.12em] text-ink-400">
                    Completed
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}

