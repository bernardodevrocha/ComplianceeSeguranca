import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ensureDb, Integration } from "@/lib/db";
import { IntegrationConfigForm } from "./IntegrationConfigForm";

const providerMap: Record<
  string,
  { label: string; description: string; id: Provider }
> = {
  "google-workspace": {
    id: "google-workspace",
    label: "Google Workspace",
    description:
      "Conecte o Google Workspace para verificar 2FA dos usuários, grupos e acessos externos."
  },
  aws: {
    id: "aws",
    label: "AWS",
    description:
      "Conecte a AWS para verificar criptografia de bancos, IAM, roles e exposição de serviços."
  },
  github: {
    id: "github",
    label: "GitHub",
    description:
      "Conecte o GitHub para verificar 2FA obrigatório, proteção de branches e revisões."
  }
};

type Provider = "google-workspace" | "aws" | "github";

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

  const providerEnum = mapToEnum(params.provider);

  const integration = await Integration.findOne({
    where: {
      organizationId: user.organizationId,
      provider: providerEnum
    }
  });

  const status = (integration?.get("status") as string | undefined) ?? "PENDING";
  const config = (integration?.get("config") as any) ?? null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{meta.label}</h1>
        <p className="text-sm text-slate-300">{meta.description}</p>
      </div>

      <p className="text-xs text-slate-400">
        Use as credenciais abaixo apenas em ambientes seguros. Elas serão
        armazenadas criptografadas no banco de dados (na prática, aqui estamos
        apenas persistindo em JSON para fins de protótipo).
      </p>

      <IntegrationConfigForm
        provider={meta.id}
        initialConfig={config}
        initialStatus={status}
      />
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

