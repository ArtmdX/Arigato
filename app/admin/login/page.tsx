import Image from "next/image";
import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  if (await isAuthenticated()) redirect("/admin");
  return (
    <main className="login">
      <div className="login-card">
        <Image src="/images/logo-arigato.png" alt="Arigatô Pescados" width={60} height={50} style={{ height: 50, width: "auto" }} />
        <div>
          <h1 className="login-title">Painel da landing page</h1>
          <p className="admin-muted">Acesso do representante Promar.</p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
