import type { LucideIcon } from 'lucide-react';
import { useReveal } from './Terminal';

export function SectionHeading({
  index,
  title,
  eyebrow,
}: {
  index: string;
  title: string;
  eyebrow?: string;
}) {
  return (
    <div className="reveal flex items-end justify-between gap-4 mb-10 sm:mb-14">
      <div>
        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400/80 mb-3">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50">
          {title}
        </h2>
      </div>
      <span className="font-mono text-sm text-zinc-600 pb-1 select-none">{index}</span>
    </div>
  );
}

export function StatCard({
  metric,
  title,
  description,
  delay,
}: {
  metric: string;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <div
      className="reveal glass rounded-2xl p-6 flex flex-col gap-3 hover:border-emerald-400/30 hover:-translate-y-1 transition-all duration-300 group"
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      <span className="font-mono text-2xl sm:text-3xl font-semibold text-emerald-300 tracking-tight">
        {metric}
      </span>
      <h3 className="font-display text-lg font-medium text-zinc-100 leading-snug">{title}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
    </div>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-zinc-300 hover:border-emerald-400/40 hover:text-emerald-200 hover:bg-emerald-400/[0.06] transition-colors duration-200 cursor-default">
      {children}
    </span>
  );
}

export function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="reveal flex items-start gap-4">
      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-emerald-300">
        <Icon size={16} strokeWidth={1.75} />
      </div>
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">{label}</p>
        <p className="mt-1 text-sm text-zinc-200 leading-relaxed">{value}</p>
      </div>
    </div>
  );
}

export function useSectionReveal() {
  return useReveal<HTMLElement>();
}
