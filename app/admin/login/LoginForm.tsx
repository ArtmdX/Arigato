"use client";

import { useActionState } from "react";
import { login, type LoginState } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="login-form">
      <label htmlFor="password" className="login-label">Senha</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required className="login-input" autoFocus />
      {state.error && <p className="login-error" role="alert">{state.error}</p>}
      <button type="submit" className="admin-btn" disabled={pending}>
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
