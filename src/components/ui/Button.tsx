import React from "react";
import clsx from "clsx";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ variant = "primary", className, ...props }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-60";
  const styles =
    variant === "primary"
      ? "bg-brand-500 text-slate-950 shadow-soft hover:bg-brand-400 focus:ring-brand-400"
      : variant === "secondary"
      ? "bg-slate-900/80 text-slate-100 border border-slate-700 hover:bg-slate-800 focus:ring-slate-500"
      : "bg-transparent text-slate-300 hover:bg-slate-900/60 focus:ring-slate-700";

  return (
    <button className={clsx(base, styles, className)} {...props}>
      {props.children}
    </button>
  );
}

