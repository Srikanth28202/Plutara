"use client";

import { useState } from "react";
import { Handshake } from "lucide-react";
import {
  EmptyState,
  Panel,
  StatusBadge,
} from "@/components/dashboard/DashboardWidgets";
import { ADMIN_PARTNERSHIPS } from "@/lib/portal-data";

const CATEGORIES = [
  "All",
  "Gyms & Fitness Centres",
  "Schools & Colleges",
  "Corporate Organisations",
  "Wellness Professionals",
] as const;

export default function AdminPartnershipsPage() {
  const [category, setCategory] = useState<string>("All");

  const filtered = ADMIN_PARTNERSHIPS.filter((p) =>
    category === "All" ? true : p.category === category
  );

  return (
    <Panel
      title="Partnership Management"
      subtitle="Manage collaborations across gyms, schools and colleges, corporate organisations, and wellness professionals"
    >
      <div className="mb-6 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
              category === cat
                ? "border-sage-700 bg-sage-700 text-beige-50"
                : "border-beige-300 bg-beige-50 text-ink-700 hover:border-sage-500"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Handshake className="h-5 w-5" />}
          title="No partners in this category"
          description="Select another partnership track to view active or prospective collaborations."
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((partner) => (
            <article
              key={partner.id}
              className="rounded-2xl border border-beige-300/80 bg-beige-50/75 p-6 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold-700">
                  {partner.category}
                </span>
                <StatusBadge
                  label={partner.statusLabel}
                  variant={partner.status}
                />
              </div>

              <h3 className="font-display text-2xl text-ink-900">
                {partner.organisation}
              </h3>

              <p className="text-sm text-ink-500 font-light">{partner.scope}</p>

              <div className="border-t border-beige-300/70 pt-3 flex flex-wrap justify-between gap-2 text-xs text-ink-600">
                <span>Contact: {partner.contactName}</span>
                <span>{partner.location}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </Panel>
  );
}

