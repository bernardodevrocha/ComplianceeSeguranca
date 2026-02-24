import { NextResponse } from "next/server";
import { ensureDb, Session } from "@/lib/db";

const SESSION_COOKIE_NAME =
  process.env.SESSION_COOKIE_NAME || "compliance_session";

export async function POST(req: Request) {
  await ensureDb();

  const cookieHeader = req.headers.get("cookie") || "";
  const match = cookieHeader.match(
    new RegExp(`${SESSION_COOKIE_NAME}=([^;]+)`)
  );
  const token = match?.[1];

  if (token) {
    await Session.destroy({
      where: { token }
    }).catch(() => {});
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 0,
    path: "/"
  });

  return response;
}

