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
  ADMIN_TRAINERS,
  type AdminTrainerRecord,
} from "@/lib/portal-data";

const INPUT_CLASS =
  "w-full rounded-xl border border-beige-300 bg-white px-4 py-2.5 text-sm text-ink-900 focus:border-sage-700 focus:outline-none";

export default function AdminTrainersPage() {
  const [trainers, setTrainers] =
    useState<AdminTrainerRecord[]>(ADMIN_TRAINERS);
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<AdminTrainerRecord | null>(null);

  const [newName, setNewName] = useState("");
  const [newSpec, setNewSpec] = useState("Mind & Breathwork");
  const [newEmail, setNewEmail] = useState("");
  const [newSchedule, setNewSchedule] = useState("Tue, Thu · GMT");

  const [editSpec, setEditSpec] = useState("");
  const [editSchedule, setEditSchedule] = useState("");
  const [editStatus, setEditStatus] = useState<"active" | "paused">("active");

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const record: AdminTrainerRecord = {
      id: `tr-${Date.now()}`,
      name: newName.trim() || "New Practitioner",
      specialisation: newSpec,
      email: newEmail.trim() || "practitioner@plutara.placeholder",
      assignedProgrammes: 1,
      scheduleSummary: newSchedule,
      status: "active",
      statusLabel: "Active",
    };
    setTrainers((prev) => [record, ...prev]);
    setNewName("");
    setNewEmail("");
    setAddOpen(false);
  };

  const openEdit = (t: AdminTrainerRecord) => {
    setEditing(t);
    setEditSpec(t.specialisation);
    setEditSchedule(t.scheduleSummary);
    setEditStatus(t.status === "paused" ? "paused" : "active");
  };

  const handleSaveEdit = (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setTrainers((prev) =>
      prev.map((t) =>
        t.id === editing.id
          ? {
              ...t,
              specialisation: editSpec,
              scheduleSummary: editSchedule,
              status: editStatus,
              statusLabel: editStatus === "active" ? "Active" : "On Sabbatical",
            }
          : t
      )
    );
    setEditing(null);
  };

  return (
    <>
      <Panel
        title="Trainer Management"
        subtitle="View practitioners, add trainers, manage status, schedules, and programme assignments"
        action={
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => setAddOpen(true)}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Trainer</span>
          </Button>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead>
              <tr className="border-b border-beige-300 text-[11px] uppercase tracking-[0.14em] text-ink-400">
                <th className="py-3 pr-4 font-medium">Trainer</th>
                <th className="py-3 px-4 font-medium">Specialisation</th>
                <th className="py-3 px-4 font-medium">Assigned Programmes</th>
                <th className="py-3 px-4 font-medium">Schedule</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 pl-4 font-medium text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-beige-200/80">
              {trainers.map((trainer) => (
                <tr key={trainer.id} className="hover:bg-beige-50/70">
                  <td className="py-4 pr-4">
                    <div className="font-medium text-ink-900">
                      {trainer.name}
                    </div>
                    <div className="text-xs text-ink-400">{trainer.email}</div>
                  </td>
                  <td className="py-4 px-4 text-xs text-ink-700">
                    {trainer.specialisation}
                  </td>
                  <td className="py-4 px-4 text-xs text-ink-800">
                    {trainer.assignedProgrammes} programmes
                  </td>
                  <td className="py-4 px-4 text-xs text-ink-500">
                    {trainer.scheduleSummary}
                  </td>
                  <td className="py-4 px-4">
                    <StatusBadge
                      label={trainer.statusLabel}
                      variant={trainer.status}
                    />
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <button
                      type="button"
                      onClick={() => openEdit(trainer)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-beige-300 px-3 py-1 text-xs text-ink-700 hover:border-sage-500 hover:text-ink-900"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* Add Trainer Modal */}
      <PortalModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add New Trainer"
        subtitle="Create a practitioner profile (frontend demo state)"
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Trainer Name
            </label>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Full Name"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Email Address
            </label>
            <input
              type="email"
              required
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="name@plutara.placeholder"
              className={INPUT_CLASS}
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Specialisation
              </label>
              <input
                type="text"
                value={newSpec}
                onChange={(e) => setNewSpec(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Weekly Availability
              </label>
              <input
                type="text"
                value={newSchedule}
                onChange={(e) => setNewSchedule(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setAddOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Add Trainer
            </Button>
          </div>
        </form>
      </PortalModal>

      {/* Edit Trainer Modal */}
      <PortalModal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={`Edit ${editing?.name ?? "Trainer"}`}
        subtitle="Update profile details, schedule, and active status"
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Specialisation
            </label>
            <input
              type="text"
              value={editSpec}
              onChange={(e) => setEditSpec(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Schedule Summary
            </label>
            <input
              type="text"
              value={editSchedule}
              onChange={(e) => setEditSchedule(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
              Status
            </label>
            <select
              value={editStatus}
              onChange={(e) =>
                setEditStatus(e.target.value as "active" | "paused")
              }
              className={INPUT_CLASS}
            >
              <option value="active">Active</option>
              <option value="paused">On Sabbatical</option>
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
              Save Changes
            </Button>
          </div>
        </form>
      </PortalModal>
    </>
  );
}

