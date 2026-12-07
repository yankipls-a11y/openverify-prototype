import type { Actor } from "@/lib/steps";
import { cn } from "cn";

export function ActorGlyph({
  actor,
  className,
}: {
  actor: Actor;
  className?: string;
}) {
  const common = cn("size-full", className);
  switch (actor) {
    case "user":
      return (
        <svg viewBox="0 0 48 48" className={common} aria-hidden>
          <circle cx="24" cy="16" r="8" fill="currentColor" opacity="0.9" />
          <path
            d="M8 40c0-8.8 7.2-14 16-14s16 5.2 16 14"
            fill="currentColor"
            opacity="0.75"
          />
        </svg>
      );
    case "platform":
      return (
        <svg viewBox="0 0 48 48" className={common} aria-hidden>
          <rect x="8" y="10" width="32" height="22" rx="3" fill="currentColor" />
          <rect x="18" y="34" width="12" height="3" fill="currentColor" />
          <rect x="14" y="37" width="20" height="2" fill="currentColor" opacity="0.7" />
        </svg>
      );
    case "openverify":
      return (
        <svg viewBox="0 0 48 48" className={common} aria-hidden>
          <circle
            cx="24"
            cy="24"
            r="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M16 24.5l5 5 11-12"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "wallet":
      return (
        <svg viewBox="0 0 48 48" className={common} aria-hidden>
          <rect x="8" y="14" width="32" height="22" rx="4" fill="currentColor" />
          <rect
            x="28"
            y="21"
            width="12"
            height="8"
            rx="2"
            fill="var(--ov-ink)"
            opacity="0.35"
          />
          <circle cx="34" cy="25" r="2" fill="currentColor" />
        </svg>
      );
    case "idv":
      return (
        <svg viewBox="0 0 48 48" className={common} aria-hidden>
          <rect x="10" y="12" width="28" height="24" rx="3" fill="currentColor" />
          <circle cx="20" cy="22" r="4" fill="var(--ov-ink)" opacity="0.4" />
          <rect
            x="27"
            y="19"
            width="8"
            height="2"
            fill="var(--ov-ink)"
            opacity="0.4"
          />
          <rect
            x="27"
            y="24"
            width="6"
            height="2"
            fill="var(--ov-ink)"
            opacity="0.4"
          />
        </svg>
      );
    case "issuance":
      return (
        <svg viewBox="0 0 48 48" className={common} aria-hidden>
          <path
            d="M24 8l14 8v12c0 8-6.5 14.5-14 16-7.5-1.5-14-8-14-16V16l14-8z"
            fill="currentColor"
          />
          <path
            d="M18 24l4.5 4.5L31 20"
            fill="none"
            stroke="var(--ov-ink)"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      );
    case "registry":
      return (
        <svg viewBox="0 0 48 48" className={common} aria-hidden>
          <rect x="12" y="10" width="24" height="28" rx="3" fill="currentColor" />
          <rect
            x="16"
            y="16"
            width="16"
            height="2.5"
            fill="var(--ov-ink)"
            opacity="0.4"
          />
          <rect
            x="16"
            y="22"
            width="16"
            height="2.5"
            fill="var(--ov-ink)"
            opacity="0.4"
          />
          <rect
            x="16"
            y="28"
            width="10"
            height="2.5"
            fill="var(--ov-ink)"
            opacity="0.4"
          />
        </svg>
      );
    case "verifiers":
      return (
        <svg viewBox="0 0 48 48" className={common} aria-hidden>
          <circle cx="16" cy="20" r="6" fill="currentColor" />
          <circle cx="32" cy="20" r="6" fill="currentColor" />
          <circle cx="24" cy="32" r="6" fill="currentColor" opacity="0.85" />
        </svg>
      );
  }
}

export function QrMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <rect width="80" height="80" rx="8" fill="var(--ov-paper)" />
      <rect x="8" y="8" width="24" height="24" rx="3" fill="var(--ov-ink)" />
      <rect x="14" y="14" width="12" height="12" fill="var(--ov-paper)" />
      <rect x="48" y="8" width="24" height="24" rx="3" fill="var(--ov-ink)" />
      <rect x="54" y="14" width="12" height="12" fill="var(--ov-paper)" />
      <rect x="8" y="48" width="24" height="24" rx="3" fill="var(--ov-ink)" />
      <rect x="14" y="54" width="12" height="12" fill="var(--ov-paper)" />
      <rect x="48" y="48" width="8" height="8" fill="var(--ov-ink)" />
      <rect x="60" y="48" width="8" height="8" fill="var(--ov-ink)" />
      <rect x="48" y="60" width="8" height="8" fill="var(--ov-ink)" />
      <rect x="64" y="64" width="8" height="8" fill="var(--ov-ink)" />
      <rect x="36" y="36" width="8" height="8" fill="var(--ov-ink)" />
    </svg>
  );
}
