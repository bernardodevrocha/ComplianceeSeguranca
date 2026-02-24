import React from "react";

type Props = {
  title: string;
  children: React.ReactNode;
};

export function DashboardCard({ title, children }: Props) {
  return (
    <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-900/40 p-4 text-sm">
      <h2 className="text-sm font-semibold">{title}</h2>
      {children}
    </div>
  );
}

