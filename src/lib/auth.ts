import { cookies } from "next/headers";
import { ensureDb, Session, User, Organization } from "./db";

const SESSION_COOKIE_NAME =
  process.env.SESSION_COOKIE_NAME || "compliance_session";

type CurrentUser = {
  id: string;
  email: string;
  name: string | null;
  role: string;
  organizationId: string;
  organization: {
    id: string;
    name: string;
    domain: string | null;
  } | null;
};

export async function getCurrentUser(): Promise<CurrentUser | null> {
  await ensureDb();

  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token) return null;

  const session = await Session.findOne({
    where: { token },
    include: [
      {
        model: User,
        include: [Organization]
      }
    ]
  });

  if (!session) return null;

  const expiresAt = session.get("expiresAt") as Date;
  if (expiresAt < new Date()) {
    await Session.destroy({ where: { id: session.get("id") as string } });
    return null;
  }

  const s: any = session;
  const user = s.User as any | undefined;
  if (!user) return null;

  const org = user.Organization as any | undefined;

  return {
    id: user.id,
    email: user.email,
    name: user.name ?? null,
    role: user.role,
    organizationId: user.organizationId,
    organization: org
      ? {
          id: org.id,
          name: org.name,
          domain: org.domain ?? null
        }
      : null
  };
}

