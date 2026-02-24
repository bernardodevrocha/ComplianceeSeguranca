"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type Provider = "google-workspace" | "aws" | "github";

type Props = {
  provider: Provider;
  initialConfig: any | null;
  initialStatus: string;
};

export function IntegrationConfigForm({
  provider,
  initialConfig,
  initialStatus
}: Props) {
  const [status, setStatus] = useState(initialStatus);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [googleWorkspace, setGoogleWorkspace] = useState({
    serviceAccountEmail: initialConfig?.serviceAccountEmail ?? "",
    adminEmail: initialConfig?.adminEmail ?? ""
  });

  const [aws, setAws] = useState({
    accessKeyId: initialConfig?.accessKeyId ?? "",
    secretAccessKey: initialConfig?.secretAccessKey ?? "",
    accountId: initialConfig?.accountId ?? "",
    region: initialConfig?.region ?? ""
  });

  const [github, setGithub] = useState({
    accessToken: initialConfig?.accessToken ?? "",
    organization: initialConfig?.organization ?? ""
  });

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    setError(null);

    const config =
      provider === "google-workspace"
        ? googleWorkspace
        : provider === "aws"
        ? aws
        : github;

    try {
      const res = await fetch(`/api/integrations/${provider}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ config })
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Erro ao salvar integração");
      }

      setStatus("ACTIVE");
      setMessage("Integração salva com sucesso.");
    } catch (err: any) {
      setError(err.message ?? "Erro ao salvar integração");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSave}
      className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/40 p-4 text-sm"
    >
      {provider === "google-workspace" && (
        <div className="space-y-3">
          <ConfigField
            label="Service Account E-mail"
            description="E-mail da service account com acesso ao Admin SDK do Google Workspace."
          >
            <Input
              value={googleWorkspace.serviceAccountEmail}
              onChange={e =>
                setGoogleWorkspace(cfg => ({
                  ...cfg,
                  serviceAccountEmail: e.target.value
                }))
              }
            />
          </ConfigField>
          <ConfigField
            label="Admin delegado"
            description="E-mail de um administrador que será usado para delegação."
          >
            <Input
              value={googleWorkspace.adminEmail}
              onChange={e =>
                setGoogleWorkspace(cfg => ({
                  ...cfg,
                  adminEmail: e.target.value
                }))
              }
            />
          </ConfigField>
        </div>
      )}

      {provider === "aws" && (
        <div className="space-y-3">
          <ConfigField
            label="Access Key ID"
            description="Chave de acesso de um usuário ou role com permissões de leitura."
          >
            <Input
              value={aws.accessKeyId}
              onChange={e =>
                setAws(cfg => ({ ...cfg, accessKeyId: e.target.value }))
              }
            />
          </ConfigField>
          <ConfigField
            label="Secret Access Key"
            description="Segredo da chave de acesso."
          >
            <Input
              value={aws.secretAccessKey}
              onChange={e =>
                setAws(cfg => ({ ...cfg, secretAccessKey: e.target.value }))
              }
            />
          </ConfigField>
          <ConfigField
            label="Account ID"
            description="ID da conta AWS que será monitorada."
          >
            <Input
              value={aws.accountId}
              onChange={e =>
                setAws(cfg => ({ ...cfg, accountId: e.target.value }))
              }
            />
          </ConfigField>
          <ConfigField
            label="Region"
            description="Região principal (ex: us-east-1)."
          >
            <Input
              value={aws.region}
              onChange={e =>
                setAws(cfg => ({ ...cfg, region: e.target.value }))
              }
            />
          </ConfigField>
        </div>
      )}

      {provider === "github" && (
        <div className="space-y-3">
          <ConfigField
            label="Token de acesso"
            description="Token de acesso pessoal ou GitHub App com permissões de leitura."
          >
            <Input
              value={github.accessToken}
              onChange={e =>
                setGithub(cfg => ({ ...cfg, accessToken: e.target.value }))
              }
            />
          </ConfigField>
          <ConfigField
            label="Organização"
            description="Nome da organização GitHub (ex: minha-empresa)."
          >
            <Input
              value={github.organization}
              onChange={e =>
                setGithub(cfg => ({ ...cfg, organization: e.target.value }))
              }
            />
          </ConfigField>
        </div>
      )}

      <p className="text-xs text-slate-400">
        Status atual:{" "}
        <span className="font-semibold">{status ?? "PENDING"}</span>
      </p>

      {message && <p className="text-xs text-emerald-400">{message}</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}

      <Button type="submit" disabled={saving}>
        {saving ? "Salvando..." : "Salvar integração"}
      </Button>
    </form>
  );
}

type ConfigFieldProps = {
  label: string;
  description?: string;
  children: React.ReactNode;
};

function ConfigField({ label, description, children }: ConfigFieldProps) {
  return (
    <div className="space-y-1 text-sm">
      <p className="font-medium text-slate-100">{label}</p>
      {description && (
        <p className="text-xs text-slate-400">{description}</p>
      )}
      <div className="pt-1">{children}</div>
    </div>
  );
}

