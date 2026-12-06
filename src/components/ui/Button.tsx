import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode, ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "champagne" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  onClick?: () => void;
}

interface NativeButtonProps
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: undefined;
}

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-sage-700 text-beige-50 border border-sage-700 hover:bg-sage-900 hover:border-sage-900",
  secondary:
    "bg-beige-200 text-ink-900 border border-beige-300 hover:bg-beige-300/80",
  outline:
    "bg-transparent text-ink-900 border border-ink-900/20 hover:border-sage-700 hover:bg-sage-50",
  champagne:
    "bg-gold-100/70 text-ink-900 border border-gold-500/60 hover:bg-gold-100 hover:border-gold-700",
  ghost:
    "bg-transparent text-sage-700 border border-transparent hover:text-sage-900 hover:bg-sage-50/70",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs tracking-[0.08em]",
  md: "px-6 py-3 text-xs sm:text-[13px] tracking-[0.09em]",
  lg: "px-7 py-3.5 text-xs sm:text-sm tracking-[0.1em]",
};

export function Button({
  variant = "primary",
  size = "md",
  withArrow = false,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-full font-medium uppercase transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-700 cursor-pointer select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(" ");

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.6}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (typeof (rest as LinkButtonProps).href === "string") {
    const { href, onClick } = rest as LinkButtonProps;
    return (
      <Link href={href} onClick={onClick} className={`group ${classes}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      className={`group ${classes}`}
    >
      {content}
    </button>
  );
}
