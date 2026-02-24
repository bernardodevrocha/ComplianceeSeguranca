import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { DashboardCard } from "@/components/dashboard/DashboardCard";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">
          Olá, {user.name ?? user.email}
        </h1>
        <p className="text-sm text-slate-300">
          Aqui você acompanha o nível de compliance e segurança da{" "}
          {user.organization?.name}.
        </p>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <DashboardCard title="Google Workspace">
          <p className="text-xs text-slate-300">
            Status de 2FA, contas órfãs, compartilhamentos externos e mais.
          </p>
        </DashboardCard>
        <DashboardCard title="AWS">
          <p className="text-xs text-slate-300">
            Criptografia de bancos, IAM, rotação de chaves e segurança de rede.
          </p>
        </DashboardCard>
        <DashboardCard title="GitHub">
          <p className="text-xs text-slate-300">
            Proteção de branches, obrigatoriedade de 2FA e revisões de código.
          </p>
        </DashboardCard>
      </section>
    </div>
  );
}

