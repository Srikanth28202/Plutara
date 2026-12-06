"use client";

import { useState, type FormEvent } from "react";
import { Edit3, Plus } from "lucide-react";
import {
  Panel,
  PortalModal,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import {
  ADMIN_PROGRAMMES,
  ADMIN_TRAINERS,
  type AdminProgrammeRecord,
} from "@/lib/portal-data";

const INPUT_CLASS =
  "w-full rounded-xl border border-beige-300 bg-white px-4 py-2.5 text-sm text-ink-900 focus:border-sage-700 focus:outline-none";

export default function AdminProgrammesPage() {
  const [programmes, setProgrammes] =
    useState<AdminProgrammeRecord[]>(ADMIN_PROGRAMMES);
  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [pillar, setPillar] = useState("Mind");
  const [duration, setDuration] = useState("6 Weeks");
  const [price, setPrice] = useState("£200");
  const [trainer, setTrainer] = useState(ADMIN_TRAINERS[0].name);
  const [availability, setAvailability] = useState<"active" | "upcoming" | "draft">(
    "active"
  );
  const [description, setDescription] = useState("");

  const openCreate = () => {
    setModalMode("create");
    setEditingId(null);
    setTitle("");
    setPillar("Mind");
    setDuration("6 Weeks");
    setPrice("£200");
    setTrainer(ADMIN_TRAINERS[0].name);
    setAvailability("active");
    setDescription("");
  };

  const openEdit = (prog: AdminProgrammeRecord) => {
    setModalMode("edit");
    setEditingId(prog.id);
    setTitle(prog.title);
    setPillar(prog.pillar);
    setDuration(prog.duration);
    setPrice(prog.price);
    setTrainer(prog.trainer);
    setAvailability(
      prog.availability === "upcoming"
        ? "upcoming"
        : prog.availability === "draft"
          ? "draft"
          : "active"
    );
    setDescription(prog.description);
  };

  const labelMap = {
    active: "Open",
    upcoming: "Next Cohort",
    draft: "Draft",
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (modalMode === "create") {
      const created: AdminProgrammeRecord = {
        id: `ap-${Date.now()}`,
        title: title.trim() || "New Wellness Programme",
        pillar,
        duration,
        price,
        trainer,
        enrolledCount: 0,
        availability,
        availabilityLabel: labelMap[availability],
        description:
          description.trim() ||
          "Holistic structured curriculum placeholder.",
      };
      setProgrammes((prev) => [created, ...prev]);
    } else if (modalMode === "edit" && editingId) {
      setProgrammes((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                title,
                pillar,
                duration,
                price,
                trainer,
                availability,
                availabilityLabel: labelMap[availability],
                description,
              }
            : p
        )
      );
    }
    setModalMode(null);
  };

  return (
    <>
      <Panel
        title="Programme Management"
        subtitle="Add or edit programmes, durations, pricing, assigned trainers, and availability"
        action={
          <Button type="button" variant="primary" size="sm" onClick={openCreate}>
            <Plus className="h-3.5 w-3.5" />
            <span>Add Programme</span>
          </Button>
        }
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {programmes.map((prog) => (
            <article
              key={prog.id}
              className="flex flex-col justify-between rounded-2xl border border-beige-300/80 bg-beige-50/75 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-700">
                    {prog.pillar} · {prog.duration} · {prog.price}
                  </span>
                  <StatusBadge
                    label={prog.availabilityLabel}
                    variant={prog.availability}
                  />
                </div>
                <h3 className="mt-2 font-display text-2xl text-ink-900">
                  {prog.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-ink-500 font-light">
                  {prog.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-beige-300/70 pt-4 text-xs">
                <span className="text-ink-700">
                  Trainer: <strong>{prog.trainer}</strong> · {prog.enrolledCount}{" "}
                  enrolled
                </span>
                <button
                  type="button"
                  onClick={() => openEdit(prog)}
                  className="inline-flex items-center gap-1 rounded-full border border-beige-300 px-3 py-1 text-xs text-ink-700 hover:border-sage-500 hover:text-ink-900"
                >
                  <Edit3 className="h-3 w-3" />
                  <span>Edit</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </Panel>

      <PortalModal
        open={Boolean(modalMode)}
        onClose={() => setModalMode(null)}
        title={modalMode === "create" ? "Add Programme" : "Edit Programme"}
        subtitle="Configure curriculum details, duration, pricing, and trainer assignment"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Programme Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Pillar
              </label>
              <select
                value={pillar}
                onChange={(e) => setPillar(e.target.value)}
                className={INPUT_CLASS}
              >
                {["Mind", "Move", "Nourish", "Kids", "Student", "Women", "Corporate"].map(
                  (p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  )
                )}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Duration
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Pricing
              </label>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Assign Trainer
              </label>
              <select
                value={trainer}
                onChange={(e) => setTrainer(e.target.value)}
                className={INPUT_CLASS}
              >
                {ADMIN_TRAINERS.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Availability
              </label>
              <select
                value={availability}
                onChange={(e) =>
                  setAvailability(
                    e.target.value as "active" | "upcoming" | "draft"
                  )
                }
                className={INPUT_CLASS}
              >
                <option value="active">Open</option>
                <option value="upcoming">Next Cohort</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setModalMode(null)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              {modalMode === "create" ? "Create Programme" : "Save Changes"}
            </Button>
          </div>
        </form>
      </PortalModal>
    </>
  );
}

