import React from "react";
import Link from "next/link";

type Props = {
  children: React.ReactNode;
};

export function Layout({ children }: Props) {
  return (
    <>
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="subtle-gradient-border p-[1px]">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950">
                <span className="text-xs font-semibold text-brand-300">
                  VS
                </span>
              </div>
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-slate-50">
                VantaDrata SMB
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
                Compliance &amp; Security
              </p>
            </div>
          </Link>
          <nav className="flex items-center gap-3 text-sm text-slate-300">
            <Link
              href="/dashboard"
              className="rounded-full px-3 py-1.5 text-xs hover:bg-slate-900/70"
            >
              Dashboard
            </Link>
            <Link
              href="/integrations"
              className="rounded-full px-3 py-1.5 text-xs hover:bg-slate-900/70"
            >
              Integrações
            </Link>
            <Link
              href="/login"
              className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-900 hover:bg-white"
            >
              Entrar
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto flex max-w-6xl flex-1 px-4 py-10">
        <div className="w-full">{children}</div>
      </main>
      <footer className="border-t border-slate-800/80 bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} VantaDrata SMB.</p>
          <p className="hidden gap-3 md:flex">
            <span>LGPD-ready</span>
            <span>SOC2 / ISO 27001 friendly</span>
          </p>
        </div>
      </footer>
    </>
  );
}

