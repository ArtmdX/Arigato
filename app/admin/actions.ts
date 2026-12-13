"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, createSessionToken, passwordMatches } from "@/lib/auth";
import { checkLoginAllowed, clientIpHash, recordLoginAttempt } from "@/lib/login-guard";

export type LoginState = { error?: string };

const slow = () => new Promise((r) => setTimeout(r, 800)); // freia tentativas em série

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const ipHash = await clientIpHash();

  let guard;
  try {
    guard = await checkLoginAllowed(ipHash);
  } catch {
    return { error: "Não foi possível verificar o acesso agora. Tente de novo em instantes." };
  }
  if (guard.blocked) {
    await slow();
    const m = guard.retryMinutes;
    return { error: `Muitas tentativas erradas. Tente de novo em ${m} minuto${m > 1 ? "s" : ""}.` };
  }

  // Campo-isca: invisível para pessoas, preenchido por robôs.
  const honeypot = String(formData.get("website") ?? "");
  const password = String(formData.get("password") ?? "");
  const ok = !honeypot && passwordMatches(password);

  await recordLoginAttempt(ipHash, ok).catch(() => {});
  if (!ok) {
    await slow();
    return { error: "Senha incorreta." };
  }

  const { token, maxAge } = createSessionToken();
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete({ name: SESSION_COOKIE, path: "/admin" });
  redirect("/admin/login");
}
