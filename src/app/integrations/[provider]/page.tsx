import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ensureDb, Integration } from "@/lib/db";

const providerMap: Record<
  string,
  { label: string; description: string }
> = {
  "google-workspace": {
    label: "Google Workspace",
    description:
      "Conecte o Google Workspace para verificar 2FA dos usuários, grupos e acessos externos."
  },
  aws: {
    label: "AWS",
    description:
      "Conecte a AWS para verificar criptografia de bancos, IAM, roles e exposição de serviços."
  },
  github: {
    label: "GitHub",
    description:
      "Conecte o GitHub para verificar 2FA obrigatório, proteção de branches e revisões."
  }
};

type Props = {
  params: { provider: string };
};

export default async function IntegrationDetailPage({ params }: Props) {
  await ensureDb();

  const user = await getCurrentUser();
  if (!user) {
    return null;
  }

  const meta = providerMap[params.provider];
  if (!meta) {
    notFound();
  }

  const provider = mapToEnum(params.provider);

  const integration = await Integration.findOne({
    where: {
      organizationId: user.organizationId,
      provider
    }
  });

  const status = (integration?.get("status") as string | undefined) ?? "PENDING";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{meta.label}</h1>
        <p className="text-sm text-slate-300">{meta.description}</p>
      </div>
      <div className="space-y-3 rounded-lg border border-slate-800 bg-slate-900/40 p-4 text-sm">
        <p className="text-slate-300">
          Esta é apenas a base da integração. Aqui você irá armazenar
          credenciais de API (por exemplo, OAuth ou chaves de serviço) e
          configurar webhooks dos provedores.
        </p>
        <p className="text-xs text-slate-400">
          Status atual:{" "}
          <span className="font-semibold">
            {status}
          </span>
        </p>
      </div>
    </div>
  );
}

function mapToEnum(provider: string) {
  switch (provider) {
    case "google-workspace":
      return "GOOGLE_WORKSPACE";
    case "aws":
      return "AWS";
    case "github":
      return "GITHUB";
    default:
      throw new Error("Provider inválido");
  }
}

