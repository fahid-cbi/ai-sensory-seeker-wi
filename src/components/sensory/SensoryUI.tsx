import React from "react";

export const GoldLabel = ({ children }: { children: React.ReactNode }) => (
  <span className="text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-accent font-semibold block mb-2 sm:mb-3">
    {children}
  </span>
);

export const GoldDivider = () => (
  <div className="flex justify-center py-6 sm:py-8" aria-hidden="true">
    <div className="flex h-2.5 w-44 sm:w-56 overflow-hidden rounded-full shadow-sm">
      <div className="flex-1 bg-stripe-1" />
      <div className="flex-1 bg-stripe-2" />
      <div className="flex-1 bg-stripe-3" />
      <div className="flex-1 bg-stripe-4" />
      <div className="flex-1 bg-stripe-5" />
    </div>
  </div>
);

export const CtaButton = ({
  onClick,
  className = "",
  label = "Get the Toolkit · $27",
  anchor = true,
  style,
}: {
  onClick: () => void;
  className?: string;
  label?: string;
  anchor?: boolean;
  style?: React.CSSProperties;
}) => (
  <button
    type="button"
    onClick={onClick}
    style={style}
    className={`btn-cta ${anchor ? "cta-anchor" : ""} ${className}`}
  >
    {label}
  </button>
);

export const BUNDLE_URL = "https://bundle.modernmomuniversity.com";

/**
 * Secondary CTA linking to the Sensory + ADHD bundle.
 * Opens in a new tab. Styled as a high-contrast navy/gold button.
 */
export const BundleButton = ({ className = "" }: { className?: string }) => (
  <a
    href={BUNDLE_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`btn-bundle ${className}`}
  >
    <span>Get Both Toolkits · $44</span>
    <span className="btn-bundle__sub">Sensory + ADHD Bundle (Save 50%)</span>
  </a>
);

/**
 * Wraps a primary CTA + the bundle CTA side by side (stacked on mobile).
 */
export const CtaWithBundle = ({
  onCheckout,
  ctaLabel = "Get the Toolkit · $27",
  className = "",
}: {
  onCheckout: () => void;
  ctaLabel?: string;
  className?: string;
}) => (
  <div
    className={`flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 ${className}`}
  >
    <CtaButton
      onClick={onCheckout}
      label={ctaLabel}
      className="w-full sm:w-auto"
    />
    <BundleButton className="w-full sm:w-auto" />
  </div>
);

/**
 * Elegant "VALUED AT / $77" price block shown above every Toolkit CTA.
 * - Line 1: "VALUED AT" — Montserrat 12px, weight 600, 0.3em tracking, gold.
 * - Line 2: "$77" — Cormorant Garamond, weight 500, 64px mobile / 72px desktop,
 *   gold with a 2px rust line-through. On dark sections, lighter gold #E6C48A.
 * - A 60px gold hairline divider, 16px space above and below.
 */
export const ToolkitValueBadge = ({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) => (
  <div className={`flex flex-col items-center gap-0 ${className}`}>
    <p
      className="font-sans font-semibold uppercase text-[12px] leading-tight"
      style={{ letterSpacing: "0.3em", color: "hsl(var(--accent))" }}
    >
      Valued at
    </p>
    <p
      className="font-serif font-bold text-[64px] leading-none sm:text-[72px] mt-1"
      style={{ color: "hsl(var(--accent))" }}
    >
      <span
        className="price-slash"
        style={
          variant === "dark" ? { color: "hsl(var(--accent-light))" } : undefined
        }
      >
        $77
      </span>
    </p>
    <div
      className="h-px bg-[hsl(var(--accent))] mt-4 mb-4"
      style={{ width: "60px" }}
      aria-hidden="true"
    />
  </div>
);
