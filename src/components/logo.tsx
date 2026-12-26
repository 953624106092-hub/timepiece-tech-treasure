import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-display text-lg font-bold tracking-[0.18em]", className)}>
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
        <circle cx="16" cy="16" r="11" fill="none" stroke="var(--primary)" strokeWidth="3" />
        <path d="M16 9.5V16l4.5 3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      TIME<span className="-ml-2 text-primary">PRO</span>
    </span>
  );
}
