import React from "react";
import clsx from "clsx";

type Props = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: Props) {
  return (
    <input
      className={clsx(
        "w-full rounded-xl border border-slate-800/80 bg-slate-900/70 px-3 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 shadow-soft/40 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-500/60",
        className
      )}
      {...props}
    />
  );
}

