import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { RegisterForm } from "./RegisterForm";

export default async function RegisterPage() {
  const user = await getCurrentUser();

  // Se já estiver logado, manda direto para o dashboard
  if (user) {
    redirect("/dashboard");
  }

  return (
    <div className="mx-auto max-w-md space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Criar conta</h1>
        <p className="text-sm text-slate-300">
          Crie a organização da sua empresa para começar a monitorar compliance.
        </p>
      </div>
      <RegisterForm />
    </div>
  );
}
