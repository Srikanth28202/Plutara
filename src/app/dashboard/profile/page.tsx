"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Panel } from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import { MOCK_CUSTOMER } from "@/lib/portal-data";

const INPUT_CLASS =
  "w-full rounded-xl border border-beige-300 bg-beige-50/75 px-4 py-2.5 text-sm text-ink-900 focus:border-sage-700 focus:bg-white focus:outline-none";

export default function CustomerProfilePage() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {saved && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-sage-300 bg-sage-50 px-5 py-3.5 text-sm text-ink-900">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-sage-700" />
            <span>
              Profile preferences preview updated (local demo state only).
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSaved(false)}
            className="text-xs uppercase tracking-[0.12em] text-sage-700"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Personal & Contact Details */}
        <Panel
          title="Personal & Contact Details"
          subtitle="Keep your sanctuary profile and regional timezone current"
        >
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Full Name
              </label>
              <input
                type="text"
                defaultValue={MOCK_CUSTOMER.name}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Email Address
              </label>
              <input
                type="email"
                defaultValue={MOCK_CUSTOMER.email}
                className={INPUT_CLASS}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                  Phone Number
                </label>
                <input
                  type="text"
                  defaultValue={MOCK_CUSTOMER.phone}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                  City &amp; Country
                </label>
                <input
                  type="text"
                  defaultValue={MOCK_CUSTOMER.location}
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          </div>
        </Panel>

        {/* Wellness Preferences & Account Settings */}
        <Panel
          title="Wellness Preferences & Settings"
          subtitle="Personalise your recommended programmes and reminders"
        >
          <div className="space-y-5">
            <div>
              <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Primary Focus Pillars
              </span>
              <div className="flex flex-wrap gap-2">
                {["Mind", "Move", "Nourish", "Women", "Corporate"].map(
                  (pillar, idx) => (
                    <label
                      key={pillar}
                      className="inline-flex items-center gap-2 rounded-full border border-beige-300 bg-beige-50 px-3.5 py-1.5 text-xs text-ink-800 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        defaultChecked={idx < 3}
                        className="accent-sage-700"
                      />
                      <span>{pillar}</span>
                    </label>
                  )
                )}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Preferred Session Window
              </label>
              <select className={INPUT_CLASS} defaultValue="morning">
                <option value="morning">Morning (07:00 – 10:00 Local)</option>
                <option value="midday">Midday Reset (12:00 – 14:00 Local)</option>
                <option value="evening">Evening Wind-Down (18:00 – 20:30 Local)</option>
              </select>
            </div>

            <div className="space-y-2.5 border-t border-beige-200 pt-4">
              <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Account Settings
              </span>
              <label className="flex items-center justify-between text-sm text-ink-700">
                <span>Session reminder notifications</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 accent-sage-700"
                />
              </label>
              <label className="flex items-center justify-between text-sm text-ink-700">
                <span>Weekly wellness journal digest</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 accent-sage-700"
                />
              </label>
            </div>
          </div>
        </Panel>
      </div>

      <div className="flex justify-end">
        <Button type="submit" variant="primary" size="md">
          Save Profile Preferences
        </Button>
      </div>
    </form>
  );
}

