"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        organizationName: formData.get("organizationName"),
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password"),
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setError(data?.error ?? "Erro ao criar conta");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-2 text-sm">
        <label htmlFor="organizationName" className="block">
          Nome da organização
        </label>
        <Input
          id="organizationName"
          name="organizationName"
          required
          placeholder="Minha Empresa LTDA"
        />
      </div>
      <div className="space-y-2 text-sm">
        <label htmlFor="name" className="block">
          Seu nome
        </label>
        <Input id="name" name="name" required />
      </div>
      <div className="space-y-2 text-sm">
        <label htmlFor="email" className="block">
          E-mail
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          placeholder="voce@empresa.com"
        />
      </div>
      <div className="space-y-2 text-sm">
        <label htmlFor="password" className="block">
          Senha
        </label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
        />
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Criando..." : "Criar conta"}
      </Button>
    </form>
  );
}
