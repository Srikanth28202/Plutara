"use client";

import { useState } from "react";
import { Eye, Search, Users } from "lucide-react";
import {
  EmptyState,
  Panel,
  PortalModal,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import {
  ADMIN_CUSTOMERS,
  type AdminCustomerRecord,
} from "@/lib/portal-data";

export default function AdminCustomersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<AdminCustomerRecord | null>(null);

  const filtered = ADMIN_CUSTOMERS.filter((c) => {
    const matchText =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.city.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || c.status === statusFilter;
    return matchText && matchStatus;
  });

  return (
    <>
      <Panel
        title="Customer Management"
        subtitle="Search, filter, and inspect customer profiles, memberships, and enrolment history"
      >
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, or city..."
              className="w-full rounded-full border border-beige-300 bg-beige-50/80 py-2 pl-10 pr-4 text-xs text-ink-900 placeholder:text-ink-400 focus:border-sage-700 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { key: "all", label: "All Customers" },
              { key: "active", label: "Active" },
              { key: "trial", label: "Trial" },
              { key: "expired", label: "Expired" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                  statusFilter === tab.key
                    ? "border-sage-700 bg-sage-700 text-beige-50"
                    : "border-beige-300 bg-beige-50 text-ink-700 hover:border-sage-500"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<Users className="h-5 w-5" />}
            title="No customers found"
            description="No customer records matched your current search or membership filter."
            action={
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("all");
                }}
              >
                Clear Filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-beige-300 text-[11px] uppercase tracking-[0.14em] text-ink-400">
                  <th className="py-3 pr-4 font-medium">Customer</th>
                  <th className="py-3 px-4 font-medium">Location</th>
                  <th className="py-3 px-4 font-medium">Membership</th>
                  <th className="py-3 px-4 font-medium">Enrolled Programme</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 pl-4 font-medium text-right">Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-beige-200/80">
                {filtered.map((customer) => (
                  <tr key={customer.id} className="hover:bg-beige-50/70">
                    <td className="py-4 pr-4">
                      <div className="font-medium text-ink-900">
                        {customer.name}
                      </div>
                      <div className="text-xs text-ink-400">{customer.email}</div>
                    </td>
                    <td className="py-4 px-4 text-xs text-ink-700">
                      {customer.city}
                    </td>
                    <td className="py-4 px-4 text-xs text-ink-800">
                      {customer.membership}
                    </td>
                    <td className="py-4 px-4 text-xs text-ink-700">
                      {customer.enrolledProgramme}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        label={customer.statusLabel}
                        variant={customer.status}
                      />
                    </td>
                    <td className="py-4 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelected(customer)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-beige-300 px-3 py-1 text-xs text-ink-700 hover:border-sage-500 hover:text-ink-900"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Details</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <PortalModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name ?? "Customer Profile"}
        subtitle={`Member since ${selected?.joinedDate ?? ""}`}
      >
        {selected && (
          <div className="space-y-4 text-sm text-ink-700 font-light">
            <div className="rounded-2xl border border-beige-300 bg-white p-4 space-y-2">
              <p>
                <strong className="font-medium text-ink-900">Email:</strong>{" "}
                {selected.email}
              </p>
              <p>
                <strong className="font-medium text-ink-900">City:</strong>{" "}
                {selected.city}
              </p>
              <p>
                <strong className="font-medium text-ink-900">
                  Membership:
                </strong>{" "}
                {selected.membership} ({selected.statusLabel})
              </p>
            </div>
            <div className="rounded-2xl border border-sage-200 bg-sage-50/75 p-4">
              <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-sage-700">
                Enrolment History (Placeholder)
              </span>
              <ul className="mt-2 space-y-1.5 text-xs text-ink-700">
                <li>• Current: {selected.enrolledProgramme}</li>
                <li>• Completed: Seasonal Nourishment Foundations</li>
              </ul>
            </div>
            <div className="flex justify-end">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => setSelected(null)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </PortalModal>
    </>
  );
}

