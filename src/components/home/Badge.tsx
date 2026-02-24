import React from "react";

type Props = {
  children: React.ReactNode;
};

export function Badge({ children }: Props) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1">
      <span className="h-1 w-1 rounded-full bg-emerald-400" />
      {children}
    </span>
  );
}

