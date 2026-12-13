// Página desativada temporariamente: responde 404.
// Para reativar, apague o stub abaixo e descomente o bloco original.
import { notFound } from "next/navigation";

export default function DisabledPage() {
  notFound();
}

/* ===== Código original =====

import type { Metadata } from "next";
import Quiz from "@/components/Quiz";

export const metadata: Metadata = { title: "Quiz · Representante Arigatô" };

export default function QuizPage() {
  return (
    <main className="mobile-page">
      <Quiz />
    </main>
  );
}

===== fim do código original ===== */
