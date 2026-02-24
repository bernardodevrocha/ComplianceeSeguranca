"use client";
import { NextResponse } from "next/server";
import { ensureDb, Integration } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

type RouteContext = {
  params: { provider: string };
};

export async function GET(_req: Request, ctx: RouteContext) {
  await ensureDb();

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }

  const provider = mapToEnum(ctx.params.provider);

  const integration = await Integration.findOne({
    where: {
      organizationId: user.organizationId,
      provider,
    },
  });

  return NextResponse.json({ integration });
}

export async function POST(req: Request, ctx: RouteContext) {
  await ensureDb();

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }

  const provider = mapToEnum(ctx.params.provider);
  const body = await req.json().catch(() => ({}));

  const existing = await Integration.findOne({
    where: {
      organizationId: user.organizationId,
      provider,
    },
  });

  if (existing) {
    await existing.update({
      config: (body as any).config ?? existing.get("config"),
      status: "ACTIVE",
    });

    return NextResponse.json({ integration: existing });
  }

  const integration = await Integration.create({
    organizationId: user.organizationId,
    provider,
    status: "ACTIVE",
    config: (body as any).config ?? {},
  });

  return NextResponse.json({ integration });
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
