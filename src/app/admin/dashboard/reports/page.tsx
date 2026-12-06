import {
  Panel,
  ProgressBar,
  StatCard,
} from "@/components/dashboard/DashboardWidgets";
import { ADMIN_PROGRAMMES, ADMIN_TRAINERS } from "@/lib/portal-data";

const MONTHLY_GROWTH = [
  { month: "Jul", customers: 62, revenue: "£6,400" },
  { month: "Aug", customers: 78, revenue: "£7,950" },
  { month: "Sep", customers: 94, revenue: "£9,600" },
  { month: "Oct", customers: 112, revenue: "£11,450" },
  { month: "Nov", customers: 134, revenue: "£13,200" },
  { month: "Dec", customers: 148, revenue: "£14,820" },
];

export default function AdminReportsPage() {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Customer Growth (6M)"
          value="+138%"
          detail="62 to 148 customers (placeholder)"
          tone="sage"
        />
        <StatCard
          label="Renewal Retention"
          value="84%"
          detail="3-month & 6-month membership renewal"
          tone="champagne"
        />
        <StatCard
          label="Avg Programme Rating"
          value="4.9 / 5"
          detail="Placeholder feedback index"
          tone="lavender"
        />
        <StatCard
          label="Sessions Delivered (MTD)"
          value="42"
          detail="Across 4 practitioners"
          tone="rose"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Customer Growth & Revenue Bar Chart (Editorial CSS) */}
        <Panel
          title="Customer Growth & Revenue Overview"
          subtitle="6-month placeholder trajectory across active members"
          className="lg:col-span-7"
        >
          <div className="grid grid-cols-6 gap-3 items-end h-52 pt-6 pb-2 border-b border-beige-200">
            {MONTHLY_GROWTH.map((item) => {
              const heightPercent = Math.round((item.customers / 160) * 100);
              return (
                <div
                  key={item.month}
                  className="flex flex-col items-center justify-end h-full gap-2"
                >
                  <span className="text-[10px] font-medium text-ink-700">
                    {item.customers}
                  </span>
                  <div className="w-full max-w-10 rounded-t-xl bg-sage-300/80 hover:bg-sage-700 transition-colors" style={{ height: `${heightPercent}%` }} />
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-6 gap-3 pt-2 text-center">
            {MONTHLY_GROWTH.map((item) => (
              <div key={item.month}>
                <span className="block text-xs font-medium text-ink-900">
                  {item.month}
                </span>
                <span className="block text-[10px] text-ink-400">
                  {item.revenue}
                </span>
              </div>
            ))}
          </div>
        </Panel>

        {/* Membership Distribution */}
        <Panel
          title="Membership Distribution"
          subtitle="Breakdown by active plan tier"
          className="lg:col-span-5"
        >
          <div className="space-y-4 pt-1">
            <ProgressBar value={14} label="Trial Sanctuary Pass (14%)" tone="rose" />
            <ProgressBar value={26} label="1-Month Rhythm (26%)" tone="lavender" />
            <ProgressBar value={41} label="3-Month Integrated (41%)" tone="sage" />
            <ProgressBar value={19} label="6-Month Atelier (19%)" tone="gold" />
          </div>
        </Panel>
      </div>

      {/* Programme Performance & Trainer Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel
          title="Programme Performance"
          subtitle="Enrolment volume by programme"
        >
          <div className="space-y-4">
            {ADMIN_PROGRAMMES.map((prog) => (
              <ProgressBar
                key={prog.id}
                value={Math.min(100, Math.round((prog.enrolledCount / 30) * 100))}
                label={`${prog.title} (${prog.enrolledCount} enrolled)`}
                tone="sage"
              />
            ))}
          </div>
        </Panel>

        <Panel
          title="Trainer Activity"
          subtitle="Facilitated cohorts and active schedule load"
        >
          <div className="space-y-3.5">
            {ADMIN_TRAINERS.map((trainer) => (
              <div
                key={trainer.id}
                className="flex items-center justify-between rounded-2xl border border-beige-200 bg-beige-50/75 p-4"
              >
                <div>
                  <div className="text-sm font-medium text-ink-900">
                    {trainer.name}
                  </div>
                  <div className="text-xs text-ink-500">
                    {trainer.specialisation} · {trainer.scheduleSummary}
                  </div>
                </div>
                <span className="rounded-full border border-sage-200 bg-sage-50 px-3 py-1 text-xs font-medium text-sage-900">
                  {trainer.assignedProgrammes} cohorts
                </span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}

