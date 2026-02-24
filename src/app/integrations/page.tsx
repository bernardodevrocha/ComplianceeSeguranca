import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";

const providers = [
  {
    id: "google-workspace",
    name: "Google Workspace",
    description:
      "Sincroniza usuários, grupos e enforcement de 2FA da sua organização.",
  },
  {
    id: "aws",
    name: "AWS",
    description:
      "Verifica criptografia de bancos, políticas IAM e exposição de serviços.",
  },
  {
    id: "github",
    name: "GitHub",
    description:
      "Garante 2FA obrigatório, proteção de branches e revisões de código.",
  },
];

export default async function IntegrationsPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Integrações</h1>
        <p className="text-sm text-slate-300">
          Conecte os provedores que sua empresa utiliza para coletar evidências
          de segurança automaticamente.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {providers.map((provider) => (
          <div
            key={provider.id}
            className="space-y-2 rounded-lg border border-slate-800 bg-slate-900/40 p-4 text-sm"
          >
            <h2 className="text-sm font-semibold">{provider.name}</h2>
            <p className="text-slate-300">{provider.description}</p>
            <Link
              href={`/integrations/${provider.id}`}
              className="text-xs font-medium text-emerald-400 hover:underline"
            >
              Configurar
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
