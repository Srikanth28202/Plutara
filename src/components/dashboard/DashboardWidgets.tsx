"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";

export type WidgetTone = "neutral" | "sage" | "lavender" | "rose" | "champagne";

const STAT_TONES: Record<WidgetTone, string> = {
  neutral: "bg-white/85 border-beige-300/80",
  sage: "bg-sage-50/85 border-sage-200/90",
  lavender: "bg-lavender-50/85 border-lavender-200/90",
  rose: "bg-rose-50/85 border-rose-200/90",
  champagne: "bg-gold-100/50 border-gold-300/80",
};

interface StatCardProps {
  label: string;
  value: string | number;
  detail?: string;
  tone?: WidgetTone;
  icon?: ReactNode;
}

export function StatCard({
  label,
  value,
  detail,
  tone = "neutral",
  icon,
}: StatCardProps) {
  return (
    <div
      className={`rounded-2xl border p-5 sm:p-6 transition-all duration-300 hover:border-gold-500/70 ${STAT_TONES[tone]}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">
          {label}
        </span>
        {icon && (
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-beige-300/70 bg-beige-50/90 text-sage-700">
            {icon}
          </span>
        )}
      </div>
      <div className="mt-3 font-display text-3xl sm:text-[2rem] font-normal leading-none text-ink-900">
        {value}
      </div>
      {detail && (
        <p className="mt-2.5 text-xs text-ink-500 font-light">{detail}</p>
      )}
    </div>
  );
}

interface PanelProps {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function Panel({
  title,
  subtitle,
  action,
  children,
  className = "",
  noPadding = false,
}: PanelProps) {
  return (
    <section
      className={`rounded-2xl border border-beige-300/85 bg-white/85 ${
        noPadding ? "" : "p-5 sm:p-7"
      } ${className}`}
    >
      {(title || subtitle || action) && (
        <div
          className={`flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between ${
            noPadding ? "px-5 pt-5 pb-4 sm:px-7 sm:pt-6" : "mb-5 pb-4 border-b border-beige-200/80"
          }`}
        >
          <div>
            {title && (
              <h2 className="font-display text-2xl font-normal text-ink-900">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-0.5 text-xs sm:text-sm text-ink-500 font-light">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export type BadgeVariant =
  | "active"
  | "completed"
  | "upcoming"
  | "trial"
  | "expired"
  | "pending"
  | "paused"
  | "draft";

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  active: "bg-sage-100 text-sage-900 border-sage-300/80",
  completed: "bg-gold-100 text-gold-700 border-gold-300",
  upcoming: "bg-lavender-100 text-lavender-500 border-lavender-300/70",
  trial: "bg-beige-200 text-ink-700 border-beige-300",
  expired: "bg-rose-100 text-rose-500 border-rose-300/70",
  pending: "bg-gold-100/60 text-gold-700 border-gold-300/70",
  paused: "bg-beige-100 text-ink-500 border-beige-300",
  draft: "bg-lavender-50 text-ink-500 border-lavender-200",
};

export function StatusBadge({
  label,
  variant = "active",
}: {
  label: string;
  variant?: BadgeVariant;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-[0.06em] whitespace-nowrap ${BADGE_CLASSES[variant]}`}
    >
      {label}
    </span>
  );
}

interface ProgressBarProps {
  value: number;
  label?: string;
  tone?: "sage" | "lavender" | "rose" | "gold";
}

const PROGRESS_FILL = {
  sage: "bg-sage-500",
  lavender: "bg-lavender-500",
  rose: "bg-rose-500",
  gold: "bg-gold-500",
};

export function ProgressBar({
  value,
  label,
  tone = "sage",
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full">
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-ink-700">{label}</span>
          <span className="font-medium text-ink-900">{clamped}%</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-beige-200/90">
        <div
          className={`h-full rounded-full transition-all duration-500 ${PROGRESS_FILL[tone]}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-beige-300 bg-beige-50/70 px-6 py-12 text-center">
      {icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-beige-300 bg-white text-sage-700">
          {icon}
        </div>
      )}
      <h3 className="font-display text-2xl font-normal text-ink-900">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm text-ink-500 font-light">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function PortalModal({
  open,
  onClose,
  title,
  subtitle,
  children,
}: ModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-beige-300 bg-beige-50 p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-beige-300/70 pb-4">
          <div>
            <h3 className="font-display text-2xl font-normal text-ink-900">
              {title}
            </h3>
            {subtitle && (
              <p className="mt-1 text-xs sm:text-sm text-ink-500 font-light">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full border border-beige-300 p-1.5 text-ink-500 transition-colors hover:bg-beige-200 hover:text-ink-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

