import Link from "next/link";
import { Users } from "lucide-react";
import { Panel, StatusBadge } from "@/components/dashboard/DashboardWidgets";
import { TRAINER_PROGRAMMES } from "@/lib/portal-data";

export default function TrainerProgrammesPage() {
  return (
    <Panel
      title="My Programmes"
      subtitle="Wellness programmes assigned to you, participant counts, and cohort schedules"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {TRAINER_PROGRAMMES.map((prog) => (
          <article
            key={prog.id}
            className="flex flex-col justify-between rounded-2xl border border-beige-300/80 bg-beige-50/75 p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-700">
                  {prog.pillar} Pillar · {prog.duration}
                </span>
                <StatusBadge label={prog.statusLabel} variant={prog.status} />
              </div>

              <h3 className="mt-3 font-display text-2xl text-ink-900">
                {prog.title}
              </h3>

              <p className="mt-1.5 text-xs text-ink-500">
                Schedule: {prog.schedule}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-beige-300/70 pt-4 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink-800">
                <Users className="h-3.5 w-3.5 text-sage-700" />
                {prog.participants} Participants
              </span>
              <Link
                href="/trainer/dashboard/participants"
                className="font-medium uppercase tracking-[0.12em] text-sage-700 hover:text-ink-900"
              >
                View Roster &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Panel>
  );
}

