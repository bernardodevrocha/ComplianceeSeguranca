import React from "react";

type Props = {
  label: string;
  value: string;
  trend: string;
};

export function Metric({ label, value, trend }: Props) {
  return (
    <div className="rounded-2xl bg-slate-950/70 p-3">
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-50">{value}</p>
      <p className="mt-0.5 text-[11px] text-emerald-300/80">{trend}</p>
    </div>
  );
}

