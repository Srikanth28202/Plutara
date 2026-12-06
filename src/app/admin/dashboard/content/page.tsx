"use client";

import { useState, type FormEvent } from "react";
import { Edit3, ExternalLink } from "lucide-react";
import {
  Panel,
  PortalModal,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import {
  ADMIN_CONTENT_SLOTS,
  type ContentSlotRecord,
} from "@/lib/portal-data";
import Link from "next/link";

const INPUT_CLASS =
  "w-full rounded-xl border border-beige-300 bg-white px-4 py-2.5 text-sm text-ink-900 focus:border-sage-700 focus:outline-none";

export default function AdminContentPage() {
  const [slots, setSlots] = useState<ContentSlotRecord[]>(ADMIN_CONTENT_SLOTS);
  const [areaFilter, setAreaFilter] = useState<string>("All");
  const [editing, setEditing] = useState<ContentSlotRecord | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editSummary, setEditSummary] = useState("");
  const [editStatus, setEditStatus] = useState<"active" | "draft" | "upcoming">(
    "active"
  );

  const filtered = slots.filter((s) =>
    areaFilter === "All" ? true : s.area === areaFilter
  );

  const openEditor = (slot: ContentSlotRecord) => {
    setEditing(slot);
    setEditTitle(slot.title);
    setEditSummary(slot.summary);
    setEditStatus(
      slot.status === "draft"
        ? "draft"
        : slot.status === "upcoming"
          ? "upcoming"
          : "active"
    );
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const statusLabels = {
      active: "Published",
      draft: "Awaiting Final Copy",
      upcoming: "Scheduled",
    };
    setSlots((prev) =>
      prev.map((s) =>
        s.id === editing.id
          ? {
              ...s,
              title: editTitle,
              summary: editSummary,
              status: editStatus,
              statusLabel: statusLabels[editStatus],
              lastUpdated: "06 Dec 2026",
            }
          : s
      )
    );
    setEditing(null);
  };

  return (
    <>
      <Panel
        title="Website Content Management"
        subtitle="Manage homepage sections, programme descriptions, pricing placeholders, articles, events, and gallery items"
        action={
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-beige-300 bg-beige-50 px-3.5 py-1.5 text-xs font-medium text-ink-700 hover:border-sage-500"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>View Public Website</span>
          </Link>
        }
      >
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            "All",
            "Homepage",
            "Programme Copy",
            "Pricing",
            "Article",
            "Event & Gallery",
          ].map((area) => (
            <button
              key={area}
              type="button"
              onClick={() => setAreaFilter(area)}
              className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                areaFilter === area
                  ? "border-sage-700 bg-sage-700 text-beige-50"
                  : "border-beige-300 bg-beige-50 text-ink-700 hover:border-sage-500"
              }`}
            >
              {area}
            </button>
          ))}
        </div>

        <div className="space-y-3.5">
          {filtered.map((slot) => (
            <div
              key={slot.id}
              className="flex flex-col gap-4 rounded-2xl border border-beige-300/80 bg-beige-50/75 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge
                    label={slot.statusLabel}
                    variant={slot.status}
                  />
                  <span className="rounded-full border border-beige-300 bg-white px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-gold-700">
                    {slot.area}
                  </span>
                  <span className="text-xs text-ink-400">
                    Updated {slot.lastUpdated}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-ink-900">
                  {slot.title}
                </h3>
                <p className="text-xs sm:text-sm text-ink-500 font-light">
                  {slot.summary}
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => openEditor(slot)}
                className="shrink-0"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>Edit Section</span>
              </Button>
            </div>
          ))}
        </div>
      </Panel>

      <PortalModal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={`Edit ${editing?.area ?? "Content"}`}
        subtitle="Update public website copy & publishing status (frontend preview)"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Section / Entry Title
            </label>
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Publishing Status
            </label>
            <select
              value={editStatus}
              onChange={(e) =>
                setEditStatus(
                  e.target.value as "active" | "draft" | "upcoming"
                )
              }
              className={INPUT_CLASS}
            >
              <option value="active">Published</option>
              <option value="upcoming">Scheduled</option>
              <option value="draft">Awaiting Final Copy</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Copy / Description Notes
            </label>
            <textarea
              rows={3}
              value={editSummary}
              onChange={(e) => setEditSummary(e.target.value)}
              className={INPUT_CLASS}
            />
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
              Update Preview
            </Button>
          </div>
        </form>
      </PortalModal>
    </>
  );
}

