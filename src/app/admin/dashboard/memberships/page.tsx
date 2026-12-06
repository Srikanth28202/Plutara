"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";
import {
  EmptyState,
  Panel,
  PortalModal,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import {
  ADMIN_CUSTOMERS,
  MEMBERSHIP_PLANS,
  type MembershipPlanOption,
} from "@/lib/portal-data";

export default function AdminMembershipsPage() {
  const [filter, setFilter] = useState<"active" | "trial" | "expired">(
    "active"
  );
  const [editingPlan, setEditingPlan] = useState<MembershipPlanOption | null>(
    null
  );

  const memberList = ADMIN_CUSTOMERS.filter((c) => c.status === filter);

  return (
    <>
      {/* 4 Membership Tiers: Trial, 1-month, 3-month, 6-month */}
      <Panel
        title="Membership Plans"
        subtitle="Manage Trial, 1-Month, 3-Month, and 6-Month sanctuary plans (placeholder pricing)"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {MEMBERSHIP_PLANS.map((plan) => (
            <div
              key={plan.id}
              className="flex flex-col justify-between rounded-2xl border border-beige-300/80 bg-beige-50/80 p-5"
            >
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-700">
                  {plan.duration}
                </span>
                <h3 className="mt-1 font-display text-2xl text-ink-900">
                  {plan.name}
                </h3>
                <div className="mt-2 font-display text-2xl text-sage-700">
                  {plan.price}
                </div>
                <p className="mt-1 text-xs text-ink-400">{plan.billingNote}</p>
              </div>
              <div className="mt-5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => setEditingPlan(plan)}
                >
                  Manage Plan Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Active / Trial / Expired Memberships */}
      <Panel
        title="Member Subscriptions"
        subtitle="View active, trial, and expired customer memberships"
      >
        <div className="mb-5 flex flex-wrap gap-2">
          {[
            { key: "active" as const, label: "Active Memberships" },
            { key: "trial" as const, label: "Trial Members" },
            { key: "expired" as const, label: "Expired Memberships" },
          ].map((tab) => (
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

        {memberList.length === 0 ? (
          <EmptyState
            icon={<CreditCard className="h-5 w-5" />}
            title="No memberships in this category"
            description="No customer subscriptions currently match this status."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-beige-300 text-[11px] uppercase tracking-[0.14em] text-ink-400">
                  <th className="py-3 pr-4 font-medium">Customer</th>
                  <th className="py-3 px-4 font-medium">Plan</th>
                  <th className="py-3 px-4 font-medium">Joined</th>
                  <th className="py-3 pl-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-beige-200/80">
                {memberList.map((m) => (
                  <tr key={m.id}>
                    <td className="py-3.5 pr-4">
                      <div className="font-medium text-ink-900">{m.name}</div>
                      <div className="text-xs text-ink-400">{m.email}</div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-ink-800">
                      {m.membership}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-ink-500">
                      {m.joinedDate}
                    </td>
                    <td className="py-3.5 pl-4">
                      <StatusBadge label={m.statusLabel} variant={m.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <PortalModal
        open={Boolean(editingPlan)}
        onClose={() => setEditingPlan(null)}
        title={editingPlan?.name ?? "Plan Details"}
        subtitle="Membership configuration placeholder"
      >
        {editingPlan && (
          <div className="space-y-4 text-sm text-ink-700 font-light">
            <div className="rounded-2xl border border-beige-300 bg-white p-4 space-y-2">
              <p>
                <strong className="font-medium text-ink-900">Duration:</strong>{" "}
                {editingPlan.duration}
              </p>
              <p>
                <strong className="font-medium text-ink-900">Price:</strong>{" "}
                {editingPlan.price} ({editingPlan.billingNote})
              </p>
              <ul className="pt-2 space-y-1 text-xs">
                {editingPlan.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
            </div>
            <div className="flex justify-end">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => setEditingPlan(null)}
              >
                Close Preview
              </Button>
            </div>
          </div>
        )}
      </PortalModal>
    </>
  );
}

