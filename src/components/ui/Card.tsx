import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export type CardAccent = "neutral" | "sage" | "lavender" | "rose" | "champagne";

const ACCENT_STYLES: Record<CardAccent, string> = {
  neutral: "bg-white/75 border-beige-300/80 hover:border-gold-500/70",
  sage: "bg-sage-50/70 border-sage-100 hover:border-sage-300",
  lavender: "bg-lavender-50/80 border-lavender-100 hover:border-lavender-300",
  rose: "bg-rose-50/80 border-rose-100 hover:border-rose-300",
  champagne: "bg-gold-100/40 border-gold-300/70 hover:border-gold-500",
};

interface EditorialCardProps {
  accent?: CardAccent;
  eyebrow?: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  imageAspect?: "landscape" | "portrait" | "square";
  meta?: string;
  href?: string;
  ctaLabel?: string;
  children?: ReactNode;
  className?: string;
}

const ASPECT_CLASSES = {
  landscape: "aspect-[16/10]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
};

export function EditorialCard({
  accent = "neutral",
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt = "PLUTARA editorial placeholder",
  imageAspect = "landscape",
  meta,
  href,
  ctaLabel = "Explore",
  children,
  className = "",
}: EditorialCardProps) {
  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-300 ease-out hover:-translate-y-0.5 ${ACCENT_STYLES[accent]} ${className}`}
    >
      <div>
        {imageSrc && (
          <div
            className={`relative mb-6 w-full overflow-hidden rounded-xl bg-beige-200/70 ${ASPECT_CLASSES[imageAspect]}`}
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        )}

        {(eyebrow || meta) && (
          <div className="mb-3 flex items-center justify-between gap-3">
            {eyebrow && (
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-700">
                {eyebrow}
              </span>
            )}
            {meta && (
              <span className="text-[11px] tracking-[0.06em] text-ink-400">
                {meta}
              </span>
            )}
          </div>
        )}

        <h3 className="font-display text-2xl font-normal leading-snug text-ink-900">
          {title}
        </h3>

        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink-500 font-light">
          {description}
        </p>

        {children && <div className="mt-5">{children}</div>}
      </div>

      {href && (
        <div className="mt-6 pt-4 border-t border-beige-300/60">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-sage-700 transition-colors hover:text-ink-900"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </Link>
        </div>
      )}
    </article>
  );
}

interface MediaFrameProps {
  src?: string;
  alt: string;
  caption?: string;
  aspect?: "landscape" | "portrait" | "wide" | "square";
  tone?: "sage" | "beige" | "lavender" | "rose";
  className?: string;
}

const FRAME_ASPECTS = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[4/5]",
  wide: "aspect-[16/9]",
  square: "aspect-square",
};

const FRAME_TONES = {
  sage: "bg-sage-100/70 border-sage-300/50",
  beige: "bg-beige-200/70 border-beige-300",
  lavender: "bg-lavender-100/70 border-lavender-300/50",
  rose: "bg-rose-100/70 border-rose-300/50",
};

export function MediaFrame({
  src,
  alt,
  caption,
  aspect = "landscape",
  tone = "beige",
  className = "",
}: MediaFrameProps) {
  return (
    <figure className={`group ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-2xl border ${FRAME_ASPECTS[aspect]} ${FRAME_TONES[tone]}`}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <span className="mb-2 h-px w-10 bg-gold-500/70" />
            <span className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
              Placeholder Imagery
            </span>
            <span className="mt-1 font-display text-lg text-ink-500">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs tracking-wide text-ink-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

