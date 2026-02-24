import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Feature } from "@/components/home/Feature";
import { Metric } from "@/components/home/Metric";
import { Badge } from "@/components/home/Badge";

export default function HomePage() {
  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center">
      <section className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-950/90 px-3 py-1 text-[11px] text-slate-300 shadow-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Monitor LGPD, SOC2 e ISO 27001 sem planilhas
        </div>
        <div className="space-y-3">
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Compliance de{" "}
            <span className="bg-gradient-to-r from-brand-300 via-emerald-300 to-cyan-400 bg-clip-text text-transparent">
              empresa grande
            </span>{" "}
            para PMEs brasileiras.
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-slate-300">
            Conecte seu Google Workspace, AWS e GitHub e deixe o VantaDrata
            coletar evidências, checar controles de segurança e gerar relatórios
            prontos para auditoria.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/register">
            <Button>Começar agora</Button>
          </Link>
          <Link href="/login">
            <Button variant="secondary">Já tenho conta</Button>
          </Link>
          <p className="text-xs text-slate-400">
            Sem cartão de crédito • Foco em PMEs
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-xs text-slate-400">
          <Badge>Google Workspace</Badge>
          <Badge>AWS</Badge>
          <Badge>GitHub</Badge>
          <Badge>Webhooks em tempo quase real</Badge>
        </div>
      </section>

      <section className="space-y-4">
        <div className="card-surface">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
            Visão de risco
          </p>
          <p className="mt-2 text-sm text-slate-200">
            Painel único com os principais riscos de segurança da sua empresa.
          </p>
          <div className="mt-4 grid gap-3 text-xs md:grid-cols-3">
            <Metric label="Contas sem 2FA" value="3" trend="-5 esta semana" />
            <Metric label="Bancos sem criptografia" value="0" trend="Conforme" />
            <Metric label="Repos sem proteção" value="2" trend="+1 hoje" />
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <Feature
            title="Integrações via API"
            description="Coleta automática em Google Workspace, AWS e GitHub usando APIs oficiais e webhooks."
          />
          <Feature
            title="Relatórios prontos"
            description="Evidências organizadas por controle, prontos para anexar em auditorias."
          />
        </div>
      </section>
    </div>
  );
}

