import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { loginSchema } from "@/lib/validation";
import { ensureDb, sequelize, User, Session } from "@/lib/db";

const SESSION_COOKIE_NAME =
  process.env.SESSION_COOKIE_NAME || "compliance_session";
const SESSION_TTL_HOURS = Number(process.env.SESSION_TTL_HOURS || "12");

export async function POST(req: Request) {
  try {
    await ensureDb();

    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
    }

    const { email, password } = parsed.data;

    const user = await User.findOne({
      where: { email }
    });

    if (!user) {
      return NextResponse.json(
        { error: "Credenciais inválidas" },
        { status: 401 }
      );
    }

    const valid = await bcrypt.compare(
      password,
      user.get("passwordHash") as string
    );

    if (!valid) {
      return NextResponse.json(
        { error: "Credenciais inválidas" },
        { status: 401 }
      );
    }

    const session = await Session.create({
      userId: user.get("id") as string,
      token: crypto.randomUUID(),
      expiresAt: new Date(Date.now() + SESSION_TTL_HOURS * 60 * 60 * 1000)
    });

    const response = NextResponse.json({ ok: true });

    response.cookies.set(SESSION_COOKIE_NAME, session.get("token") as string, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: SESSION_TTL_HOURS * 60 * 60,
      path: "/"
    });

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro ao autenticar" }, { status: 500 });
  }
}

