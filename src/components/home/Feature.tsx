import React from "react";

type Props = {
  title: string;
  description: string;
};

export function Feature({ title, description }: Props) {
  return (
    <div className="card-surface text-sm">
      <h2 className="text-sm font-semibold">{title}</h2>
      <p className="mt-2 text-slate-300">{description}</p>
    </div>
  );
}

