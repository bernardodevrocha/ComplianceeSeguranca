import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { registerSchema } from "@/lib/validation";
import { ensureDb, sequelize, Organization, User, Session } from "@/lib/db";

const SESSION_COOKIE_NAME =
  process.env.SESSION_COOKIE_NAME || "compliance_session";
const SESSION_TTL_HOURS = Number(process.env.SESSION_TTL_HOURS || "12");

export async function POST(req: Request) {
  try {
    await ensureDb();

    const body = await req.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
    }

    const { organizationName, name, email, password } = parsed.data;

    const existingUser = await User.findOne({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "E-mail já cadastrado" },
        { status: 400 },
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const tx = await sequelize.transaction();

    try {
      const organization = await Organization.create(
        {
          name: organizationName,
        },
        { transaction: tx },
      );

      const user = await User.create(
        {
          name,
          email,
          passwordHash,
          role: "OWNER",
          organizationId: organization.get("id") as string,
        },
        { transaction: tx },
      );

      const session = await Session.create(
        {
          userId: user.get("id") as string,
          token: crypto.randomUUID(),
          expiresAt: new Date(Date.now() + SESSION_TTL_HOURS * 60 * 60 * 1000),
        },
        { transaction: tx },
      );

      await tx.commit();

      const response = NextResponse.json({ ok: true });

      response.cookies.set(
        SESSION_COOKIE_NAME,
        session.get("token") as string,
        {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          maxAge: SESSION_TTL_HOURS * 60 * 60,
          path: "/",
        },
      );

      return response;
    } catch (err) {
      await tx.rollback();
      throw err;
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro ao criar conta" }, { status: 500 });
  }
}
