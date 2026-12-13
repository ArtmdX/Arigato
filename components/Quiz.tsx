// Componente do quiz. Fica fora do ar enquanto app/quiz/page.tsx estiver comentado.
"use client";

import Image from "next/image";
import { useState } from "react";
import { waLink } from "@/lib/whatsapp";
import { ChevronRight, WhatsAppIcon } from "./Icons";

const questions = [
  {
    title: "Qual é o seu tipo de negócio?",
    options: ["Restaurante ou japonês", "Peixaria", "Mercado ou empório", "Hotel, buffet ou cozinha industrial", "Outro"],
  },
  {
    title: "Quanto de pescado você compra por semana?",
    options: ["Até 20 kg", "De 20 a 100 kg", "Mais de 100 kg", "Ainda não trabalho com pescado"],
  },
];

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const total = questions.length;
  const done = step >= total;

  const message = done
    ? `Olá! Meu negócio: ${answers[0]}. Compro por semana: ${answers[1]}. Quero conhecer os produtos da Arigatô Pescados.`
    : "";

  const pick = (label: string) => {
    setAnswers(answers.slice(0, step).concat(label));
    setStep(step + 1);
  };

  const q = questions[Math.min(step, total - 1)];
  const progress = `${Math.round((Math.min(step, total) / total) * 100)}%`;

  return (
    <div className="mobile">
      <div className="quiz-head">
        <div className="quiz-head-row">
          <div className="quiz-logo">
            <Image src="/images/logo-arigato.png" alt="Arigatô Pescados" width={48} height={40} style={{ height: 40, width: "auto" }} />
          </div>
          <span className="quiz-step">{done ? "Tudo certo" : `Pergunta ${step + 1} de ${total}`}</span>
        </div>
        <div className="quiz-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={parseInt(progress)}>
          <div className="quiz-bar-fill" style={{ width: progress }} />
        </div>
        <p className="quiz-intro">2 perguntas rápidas e eu já te respondo no WhatsApp com o que faz sentido para o seu negócio.</p>
      </div>

      {!done ? (
        <div className="quiz-body">
          <h1 className="quiz-title">{q.title}</h1>
          <div className="quiz-options">
            {q.options.map((label) => (
              <button key={label} type="button" className="quiz-option" onClick={() => pick(label)}>
                <span>{label}</span>
                <ChevronRight color="#1F2F86" strokeWidth={2} />
              </button>
            ))}
          </div>
          {step > 0 && (
            <button type="button" className="link-btn" onClick={() => setStep(Math.max(0, step - 1))}>
              Voltar
            </button>
          )}
        </div>
      ) : (
        <div className="quiz-body">
          <h1 className="quiz-title">Pronto! Sua mensagem já está escrita.</h1>
          <div className="quiz-message">{message}</div>
          <a href={waLink(message)} target="_blank" rel="noopener" className="btn btn--wa btn--block">
            <WhatsAppIcon size={22} />
            Enviar no WhatsApp
          </a>
          <button
            type="button"
            className="link-btn link-btn--center"
            onClick={() => {
              setStep(0);
              setAnswers([]);
            }}
          >
            Refazer respostas
          </button>
        </div>
      )}

      <div className="mobile-foot mobile-foot--border">Atendimento comercial Promar, representante da Arigatô Pescados</div>
    </div>
  );
}
