import type { ReactNode } from "react";

export type SectionSurface =
  | "ivory"
  | "beige"
  | "sage"
  | "lavender"
  | "rose"
  | "deep-sage";

interface SectionProps {
  id?: string;
  surface?: SectionSurface;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  headerAction?: ReactNode;
  children: ReactNode;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  ivory: "bg-beige-50 text-ink-900",
  beige: "bg-beige-100 text-ink-900",
  sage: "bg-sage-50 text-ink-900",
  lavender: "bg-lavender-50 text-ink-900",
  rose: "bg-rose-50 text-ink-900",
  "deep-sage": "bg-sage-900 text-beige-50",
};

export function Section({
  id,
  surface = "ivory",
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
  headerAction,
  children,
}: SectionProps) {
  const isDark = surface === "deep-sage";
  const alignClasses =
    align === "center"
      ? "mx-auto max-w-2xl text-center items-center"
      : "max-w-2xl text-left items-start";

  return (
    <section
      id={id}
      className={`relative py-20 md:py-28 transition-colors ${SURFACE_CLASSES[surface]} ${className}`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {(eyebrow || title || subtitle) && (
          <div
            className={`mb-12 md:mb-16 flex flex-col gap-6 ${
              headerAction && align === "left"
                ? "md:flex-row md:items-end md:justify-between max-w-none"
                : ""
            }`}
          >
            <div className={`flex flex-col gap-3.5 ${alignClasses}`}>
              {eyebrow && (
                <div className="inline-flex items-center gap-2.5">
                  <span
                    className={`h-px w-6 ${
                      isDark ? "bg-gold-300" : "bg-gold-500"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-[11px] font-medium uppercase tracking-[0.22em] ${
                      isDark ? "text-gold-300" : "text-gold-700"
                    }`}
                  >
                    {eyebrow}
                  </span>
                </div>
              )}
              {title && (
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.12] tracking-tight">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p
                  className={`text-base sm:text-[17px] leading-relaxed font-light ${
                    isDark ? "text-beige-200/85" : "text-ink-500"
                  }`}
                >
                  {subtitle}
                </p>
              )}
            </div>
            {headerAction && <div className="shrink-0">{headerAction}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

