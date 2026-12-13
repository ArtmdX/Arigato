// Página desativada temporariamente: responde 404.
// Para reativar, apague o stub abaixo e descomente o bloco original.
import { notFound } from "next/navigation";

export default function DisabledPage() {
  notFound();
}

/* ===== Código original =====

import type { Metadata } from "next";
import Image from "next/image";
import { CheckIcon, WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Lista da semana · Representante Arigatô" };

const ORIGENS = ["panfleto", "cartão de visita", "caixa de entrega", "indicação"];

const items = [
  { title: "Produtos disponíveis", text: "O que tem para entrega naquela semana." },
  { title: "Preços e condições", text: "Valores, pedido mínimo e formas de pagamento." },
  { title: "Novidades e oportunidades", text: "Aviso quando chega produto novo na linha." },
];

// Use ?origem=panfleto | cartao | caixa | indicacao no QR code para saber de onde o lead veio.
function resolveOrigem(raw?: string): string {
  const map: Record<string, string> = { cartao: "cartão de visita", caixa: "caixa de entrega" };
  const v = raw ? (map[raw] ?? raw) : "panfleto";
  return ORIGENS.includes(v) ? v : "panfleto";
}

export default async function ListaPage({ searchParams }: { searchParams: Promise<{ origem?: string }> }) {
  const { origem } = await searchParams;
  const href = waLink(
    `Olá! Quero receber a lista de pescados da semana da Arigatô. (vim pelo ${resolveOrigem(origem)})`,
  );

  return (
    <main className="mobile-page">
      <div className="mobile">
        <div className="lista-head">
          <Image src="/images/logo-arigato.png" alt="Arigatô Pescados" width={72} height={60} priority style={{ height: 60, width: "auto", alignSelf: "flex-start" }} />
          <span className="badge">TODA SEMANA</span>
          <h1 className="lista-title">Receba a lista de pescados da semana no seu WhatsApp.</h1>
          <p className="lista-lead">O que tem disponível, preços e condições para o seu negócio, direto no seu celular.</p>
          <a href={href} target="_blank" rel="noopener" className="btn btn--wa btn--block">
            <WhatsAppIcon size={22} />
            Quero receber a lista
          </a>
          <span className="muted-xs center">Para parar de receber, é só responder SAIR.</span>
        </div>

        <div className="lista-body">
          <h2 className="lista-h2">O que vem na lista</h2>
          {items.map((it) => (
            <div key={it.title} className="lista-item">
              <CheckIcon />
              <div className="lista-item-text">
                <strong>{it.title}</strong>
                <span>{it.text}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mobile-foot">Atendimento comercial Promar, representante da Arigatô Pescados</div>
      </div>
    </main>
  );
}

===== fim do código original ===== */
