"use client";

import { useState } from "react";
import { Check, CreditCard } from "lucide-react";
import {
  Panel,
  PortalModal,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import {
  MEMBERSHIP_PLANS,
  MOCK_CUSTOMER,
  type MembershipPlanOption,
} from "@/lib/portal-data";

export default function CustomerMembershipPage() {
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlanOption | null>(
    null
  );

  return (
    <>
      {/* Current Membership Summary */}
      <Panel
        title="Current Membership"
        subtitle="Active plan status, renewal window, and included sanctuary access"
      >
        <div className="flex flex-col gap-6 rounded-2xl border border-gold-300/80 bg-gold-100/40 p-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <StatusBadge label="Active" variant="active" />
              <span className="text-xs text-ink-500">
                Member: {MOCK_CUSTOMER.name}
              </span>
            </div>
            <h3 className="font-display text-3xl text-ink-900">
              {MOCK_CUSTOMER.membershipPlan}
            </h3>
            <p className="text-sm text-ink-700 font-light">
              Expiry / Next Renewal Date:{" "}
              <span className="font-medium text-ink-900">
                {MOCK_CUSTOMER.expiryDate}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => setSelectedPlan(MEMBERSHIP_PLANS[3])}
            >
              Upgrade to 6-Month Atelier
            </Button>
          </div>
        </div>
      </Panel>

      {/* Available Membership Plans */}
      <Panel
        title="Available Membership Plans"
        subtitle="Trial, 1-month, 3-month, and 6-month membership options (placeholder pricing)"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {MEMBERSHIP_PLANS.map((plan) => {
            const isCurrent = plan.id === "plan-3m";
            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${
                  isCurrent
                    ? "border-gold-500 bg-beige-100/80"
                    : "border-beige-300/80 bg-beige-50/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-sage-700">
                      {plan.duration}
                    </span>
                    {isCurrent && (
                      <StatusBadge label="Current Plan" variant="completed" />
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-2xl text-ink-900">
                    {plan.name}
                  </h3>

                  <div className="mt-4 border-y border-beige-300/70 py-4">
                    <div className="font-display text-3xl text-ink-900">
                      {plan.price}
                    </div>
                    <div className="mt-0.5 text-xs text-ink-400">
                      {plan.billingNote}
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-ink-700 font-light">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage-700"
                          strokeWidth={1.8}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Button
                    type="button"
                    variant={isCurrent ? "secondary" : "outline"}
                    size="sm"
                    className="w-full"
                    disabled={isCurrent}
                    onClick={() => setSelectedPlan(plan)}
                  >
                    {isCurrent ? "Active Plan" : "Select / Upgrade"}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </Panel>

      <PortalModal
        open={Boolean(selectedPlan)}
        onClose={() => setSelectedPlan(null)}
        title="Membership Change Preview"
        subtitle="Payment gateway & billing processing will be integrated in Phase 2"
      >
        {selectedPlan && (
          <div className="space-y-4 text-sm text-ink-700 font-light">
            <div className="flex items-start gap-3 rounded-2xl border border-gold-300 bg-gold-100/40 p-4">
              <CreditCard className="mt-0.5 h-5 w-5 text-gold-700 shrink-0" />
              <div>
                <p className="font-medium text-ink-900">{selectedPlan.name}</p>
                <p className="text-xs text-ink-500">
                  {selectedPlan.duration} · {selectedPlan.price} (
                  {selectedPlan.billingNote})
                </p>
              </div>
            </div>
            <p className="text-xs text-ink-500">
              In production, confirming here will transition your membership
              securely via checkout without interrupting active sessions.
            </p>
            <div className="flex justify-end gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSelectedPlan(null)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => setSelectedPlan(null)}
              >
                Confirm Preview
              </Button>
            </div>
          </div>
        )}
      </PortalModal>
    </>
  );
}

