"use client";

import { useState, type FormEvent } from "react";
import { Award, CheckCircle2 } from "lucide-react";
import { Panel } from "@/components/dashboard/DashboardWidgets";
import { Button } from "@/components/ui/Button";
import { MOCK_TRAINER } from "@/lib/portal-data";

const INPUT_CLASS =
  "w-full rounded-xl border border-beige-300 bg-beige-50/75 px-4 py-2.5 text-sm text-ink-900 focus:border-sage-700 focus:bg-white focus:outline-none";

export default function TrainerProfilePage() {
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {saved && (
        <div className="flex items-center justify-between rounded-2xl border border-sage-300 bg-sage-50 px-5 py-3.5 text-sm text-ink-900">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-sage-700" />
            Trainer profile changes previewed (mock state).
          </span>
          <button
            type="button"
            onClick={() => setSaved(false)}
            className="text-xs uppercase tracking-[0.12em] text-sage-700"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Panel
          title="Professional Information"
          subtitle="Displayed to assigned participants and in programme listings"
          className="lg:col-span-7"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue={MOCK_TRAINER.name}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                  Location &amp; Timezone
                </label>
                <input
                  type="text"
                  defaultValue={MOCK_TRAINER.location}
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Role / Title
              </label>
              <input
                type="text"
                defaultValue={MOCK_TRAINER.title}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Practitioner Bio
              </label>
              <textarea
                rows={4}
                defaultValue={MOCK_TRAINER.bio}
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </Panel>

        <Panel
          title="Qualifications & Expertise"
          subtitle="Credentials and assigned wellness pillars"
          className="lg:col-span-5"
        >
          <div className="space-y-5">
            <div>
              <span className="mb-2.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Verified Qualifications (Placeholder)
              </span>
              <ul className="space-y-2.5">
                {MOCK_TRAINER.qualifications.map((qual) => (
                  <li
                    key={qual}
                    className="flex items-start gap-2.5 rounded-xl border border-beige-200 bg-beige-50/80 p-3 text-xs text-ink-800"
                  >
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" />
                    <span>{qual}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="mb-2.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-700">
                Areas of Expertise
              </span>
              <div className="flex flex-wrap gap-2">
                {MOCK_TRAINER.expertise.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-sage-300 bg-sage-50 px-3 py-1 text-xs text-sage-900"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Panel>
      </div>

      <div className="flex justify-end">
        <Button type="submit" variant="primary" size="md">
          Save Trainer Profile
        </Button>
      </div>
    </form>
  );
}

