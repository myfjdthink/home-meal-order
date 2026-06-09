import type { ReactNode } from 'react';

export interface StatCardProps {
  label: string;
  value: string;
  detail?: string;
  icon?: ReactNode;
}

export function StatCard({ detail, icon, label, value }: StatCardProps) {
  return (
    <section className="rounded-lg border border-stone-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-stone-500">{label}</span>
        {icon ? <span className="text-stone-400">{icon}</span> : null}
      </div>
      <strong className="mt-2 block text-2xl font-semibold text-stone-950">
        {value}
      </strong>
      {detail ? <p className="mt-1 text-sm text-stone-500">{detail}</p> : null}
    </section>
  );
}
