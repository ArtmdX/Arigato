import Image from "next/image";
import HeroCarousel from "@/components/HeroCarousel";
import { BowlIcon, CartIcon, FishIcon, HouseIcon, WhatsAppIcon } from "@/components/Icons";
import { products } from "@/lib/products";
import { PHONE_DISPLAY, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";

const WA = waLink("Olá! Vim pelo site e quero conhecer os produtos da Arigatô Pescados.");

const segments = [
  { icon: <BowlIcon />, title: "FoodService", text: "Regularidade de entrega para o seu cardápio não parar." },
  { icon: <FishIcon />, title: "Distribuidores e Peixarias", text: "Mix para vitrine e balcão, montado com você." },
  { icon: <CartIcon />, title: "Mercados e empórios", text: "Congelados e resfriados para a sua seção de pescados." },
  { icon: <HouseIcon />, title: "Hotéis, buffets e cozinhas", text: "Volume e frequência combinados com a sua operação." },
];

const reasons = [
  { title: "Um contato só", text: "Você fala sempre com a mesma pessoa, no WhatsApp, do primeiro pedido ao pós-venda." },
  { title: "Consultoria de mix", text: "Indico os produtos que combinam com o seu cardápio ou com a sua vitrine." },
  { title: "Pedido sem complicação", text: "Manda a sua lista do jeito que for, que eu monto o pedido e confirmo com você." },
];

const steps = [
  { title: "Chame no WhatsApp", text: "Conte o tipo do seu negócio e a sua cidade." },
  { title: "Receba lista e condições", text: "Mando os produtos disponíveis, preços e formas de pagamento." },
  { title: "Faça o pedido", text: "Confirmado o pedido, a entrega chega em até 48 horas." },
];

const faqs = [
  { q: "Vocês atendem a minha cidade?", a: "Nosso foco é Brasília e entorno. Para outras cidades, me chama no WhatsApp que eu verifico." },
  { q: "Existe pedido mínimo?", a: "O pedido mínimo é de uma caixa. A caixa não é porcionada." },
  { q: "Quais as formas de pagamento?", a: "Sob consulta. Me chama no WhatsApp que eu passo as opções." },
  { q: "Preciso ter CNPJ?", a: "Não. Atendemos tanto CNPJ quanto CPF." },
  { q: "Qual é o prazo de entrega?", a: "Confirmado o pedido, a entrega chega em até 48 horas." },
  { q: "Qual é o horário de atendimento?", a: "De segunda a sábado, das 8h às 20h, pelo WhatsApp." },
];

// Dados estruturados (schema.org) para o Google entender o negócio, a região e as dúvidas.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WholesaleStore",
      "@id": `${SITE_URL}/#negocio`,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/logo-arigato.png`,
      image: `${SITE_URL}/opengraph-image`,
      telephone: PHONE_DISPLAY,
      brand: { "@type": "Brand", name: "Arigatô Pescados" },
      areaServed: [
        { "@type": "City", name: "Brasília" },
        { "@type": "AdministrativeArea", name: "Distrito Federal" },
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "20:00",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: PHONE_DISPLAY,
        availableLanguage: "Portuguese",
        areaServed: "BR-DF",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Linhas de produto",
        itemListElement: products.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name: p.name, brand: "Arigatô Pescados" } })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="site-header">
        <div className="container header-row">
          <a href="/" aria-label="Início">
            <Image src="/images/logo-arigato.png" alt="Arigatô Pescados" width={67} height={56} priority style={{ height: 56, width: "auto" }} />
          </a>
          <a href={WA} target="_blank" rel="noopener" className="btn btn--wa btn--sm" data-track="whatsapp_click" data-track-label="header">
            <WhatsAppIcon />
            Chamar no WhatsApp
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-row">
            <div className="hero-copy">
              <span className="pill">Para restaurantes, peixarias e mercados de Brasília e entorno</span>
              <h1 className="hero-title">
                Pescados Arigatô no atacado para o seu negócio em Brasília, com atendimento de quem está na sua região.
              </h1>
              <p className="hero-lead">
                Fale direto pelo WhatsApp: tire suas dúvidas, receba a lista de produtos e combine o seu primeiro pedido.
              </p>
              <div className="hero-actions">
                <a href={WA} target="_blank" rel="noopener" className="btn btn--wa btn--lg" data-track="whatsapp_click" data-track-label="hero">
                  <WhatsAppIcon size={24} />
                  Quero a lista de produtos
                </a>
                <a href="#como-funciona" className="text-link">Como funciona</a>
              </div>
              <span className="hero-meta">Atendimento: segunda a sábado, das 8h às 20h · Entrega em até 48 horas</span>
            </div>
            <div className="hero-media">
              <HeroCarousel />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container stack-40">
            <div className="section-head">
              <h2 className="h2">Quem eu atendo</h2>
              <p className="section-lead">Se o pescado está no seu cardápio ou na sua vitrine, a gente conversa.</p>
            </div>
            <div className="grid grid-240">
              {segments.map((s) => (
                <div key={s.title} className="card">
                  {s.icon}
                  <h3 className="h3">{s.title}</h3>
                  <p className="card-text">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--navy">
          <div className="container stack-40">
            <h2 className="h2 h2--light" style={{ maxWidth: 760 }}>
              Por que comprar com um representante, e não de um catálogo qualquer
            </h2>
            <div className="grid grid-280">
              {reasons.map((r) => (
                <div key={r.title} className="reason">
                  <h3 className="h3 h3--lg">{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container stack-40">
            <div className="products-head">
              <div className="section-head">
                <h2 className="h2">Linhas de produto</h2>
                <p className="section-lead">
                  Camarões, filés e postas, peixes inteiros, frutos do mar e embalados da Arigatô Pescados, vendidos por caixa
                  e entregues em Brasília e entorno.
                </p>
              </div>
              <a href={WA} target="_blank" rel="noopener" className="text-link" data-track="whatsapp_click" data-track-label="produtos">
                Pedir a lista completa no WhatsApp
              </a>
            </div>
            <div className="grid grid-200">
              {products.map((p) => (
                <div key={p.name} className="product">
                  <div className="product-img">
                    <Image src={p.image} alt={`${p.name} Arigatô Pescados`} fill sizes="(max-width: 640px) 100vw, 240px" />
                  </div>
                  <span className="product-name">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="como-funciona" className="section section--soft">
          <div className="container stack-40">
            <h2 className="h2">Como funciona</h2>
            <div className="grid grid-280">
              {steps.map((s, i) => (
                <div key={s.title} className="step">
                  <span className="step-num">{i + 1}</span>
                  <h3 className="h3 h3--lg">{s.title}</h3>
                  <p className="card-text">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container container--narrow stack-32">
            <h2 className="h2">Dúvidas comuns</h2>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q} data-track="faq_open" data-track-label={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="container cta-row">
            <div className="cta-copy">
              <h2 className="h2 h2--light">Vamos montar o seu primeiro pedido?</h2>
              <p>Uma mensagem e eu te mando a lista ainda hoje, em horário comercial.</p>
            </div>
            <a href={WA} target="_blank" rel="noopener" className="btn btn--white btn--lg" data-track="whatsapp_click" data-track-label="cta_final">
              <WhatsAppIcon size={24} />
              Falar no WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-row">
          <Image src="/images/logo-arigato.png" alt="Arigatô Pescados" width={53} height={44} style={{ height: 44, width: "auto" }} />
          <div className="footer-info">
            <span className="muted-sm">Atendimento comercial Promar, representante da Arigatô Pescados</span>
            <span className="muted-sm">
              Brasília e entorno · Segunda a sábado, das 8h às 20h · WhatsApp{" "}
              <a href={WA} target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="rodape">
                {PHONE_DISPLAY}
              </a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
