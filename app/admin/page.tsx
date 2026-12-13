import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import DailyChart from "@/components/admin/DailyChart";
import RankedBars from "@/components/admin/RankedBars";
import { loadDashboard, RANGES, type Kpis, type Range } from "@/lib/analytics";
import { isAuthenticated } from "@/lib/auth";
import { WHATSAPP_BUTTONS } from "@/lib/events";
import { logout } from "./actions";

const DEVICE_NAMES: Record<string, string> = { mobile: "Celular", desktop: "Computador", tablet: "Tablet" };

const nf = (n: number) => n.toLocaleString("pt-BR");
const pct = (a: number, b: number) => (b ? (a / b) * 100 : 0);

function Delta({ now, before, suffix = "%" }: { now: number; before: number; suffix?: string }) {
  if (!before) return <span className="kpi-delta">sem dados do período anterior</span>;
  const diff = ((now - before) / before) * 100;
  const sign = diff > 0 ? "+" : diff < 0 ? "−" : "";
  const dir = diff > 0 ? "up" : diff < 0 ? "down" : "flat";
  return (
    <span className={`kpi-delta kpi-delta--${dir}`}>
      {dir === "up" ? "▲" : dir === "down" ? "▼" : "■"} {sign}
      {Math.abs(diff).toFixed(0)}
      {suffix} vs. período anterior
    </span>
  );
}

function KpiTile({ label, value, hint, children }: { label: string; value: string; hint?: string; children?: React.ReactNode }) {
  return (
    <div className="kpi">
      <span className="kpi-label">{label}</span>
      <span className="kpi-value">{value}</span>
      {hint && <span className="admin-muted kpi-hint">{hint}</span>}
      {children}
    </div>
  );
}

function conversion(k: Kpis) {
  return pct(k.clickers, k.visitors);
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ dias?: string }> }) {
  if (!(await isAuthenticated())) redirect("/admin/login");

  const { dias } = await searchParams;
  const days: Range = RANGES.find((r) => String(r) === dias) ?? 30;
  const data = await loadDashboard(days);

  return (
    <>
      <header className="admin-header">
        <div className="admin-container admin-header-row">
          <div className="admin-brand">
            <Image src="/images/logo-arigato.png" alt="Arigatô Pescados" width={43} height={36} style={{ height: 36, width: "auto" }} />
            <div>
              <span className="admin-brand-title">Painel da landing page</span>
              <span className="admin-muted admin-brand-sub">Promar · representante Arigatô Pescados</span>
            </div>
          </div>
          <form action={logout}>
            <button type="submit" className="admin-btn admin-btn--ghost">Sair</button>
          </form>
        </div>
      </header>

      <main className="admin-container admin-main">
        <nav className="range" aria-label="Período">
          {RANGES.map((r) => (
            <Link key={r} href={`/admin?dias=${r}`} className={`range-opt${r === days ? " is-active" : ""}`} aria-current={r === days ? "page" : undefined}>
              Últimos {r} dias
            </Link>
          ))}
        </nav>

        {!data ? (
          <div className="panel">
            <h2 className="panel-title">Banco de dados não configurado</h2>
            <p className="admin-muted">Defina DATABASE_URL e rode <code>npm run db:migrate</code>.</p>
          </div>
        ) : (
          <>
            <section className="kpis" aria-label="Resumo do período">
              <KpiTile label="Visitas" value={nf(data.current.views)} hint="páginas abertas">
                <Delta now={data.current.views} before={data.previous.views} />
              </KpiTile>
              <KpiTile label="Visitantes únicos" value={nf(data.current.visitors)} hint="pessoas (por navegador)">
                <Delta now={data.current.visitors} before={data.previous.visitors} />
              </KpiTile>
              <KpiTile label="Cliques no WhatsApp" value={nf(data.current.clicks)} hint="em qualquer botão">
                <Delta now={data.current.clicks} before={data.previous.clicks} />
              </KpiTile>
              <KpiTile
                label="Conversão"
                value={`${conversion(data.current).toFixed(1).replace(".", ",")}%`}
                hint={`${nf(data.current.clickers)} de ${nf(data.current.visitors)} visitantes chamaram no WhatsApp`}
              />
            </section>

            <section className="grid-2">
              <div className="panel">
                <DailyChart title="Visitas por dia" unit="visitas" data={data.daily.map((d) => ({ day: d.day, value: d.views }))} />
              </div>
              <div className="panel">
                <DailyChart title="Cliques no WhatsApp por dia" unit="cliques" data={data.daily.map((d) => ({ day: d.day, value: d.clicks }))} />
              </div>
            </section>

            <details className="panel table-view">
              <summary>Ver dados diários em tabela</summary>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th scope="col">Dia</th><th scope="col">Visitas</th><th scope="col">Cliques no WhatsApp</th></tr>
                  </thead>
                  <tbody>
                    {[...data.daily].reverse().map((d) => (
                      <tr key={d.day}>
                        <td>{new Date(`${d.day}T12:00:00`).toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" })}</td>
                        <td>{nf(d.views)}</td>
                        <td>{nf(d.clicks)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>

            <section className="grid-2">
              <div className="panel">
                <h2 className="panel-title">Funil da visita</h2>
                <p className="admin-muted panel-sub">Sessões que chegaram a cada etapa.</p>
                <RankedBars
                  base={data.current.sessions}
                  items={[
                    { label: "Abriram a página", value: data.current.sessions },
                    { label: "Rolaram até a metade", value: data.current.s50 },
                    { label: "Chegaram ao fim da página", value: data.current.s90 },
                    { label: "Chamaram no WhatsApp", value: data.current.waSessions },
                  ]}
                />
              </div>
              <div className="panel">
                <h2 className="panel-title">Qual botão de WhatsApp foi clicado</h2>
                <p className="admin-muted panel-sub">Mostra quais chamadas da página funcionam melhor.</p>
                <RankedBars items={data.buttons.map((b) => ({ label: WHATSAPP_BUTTONS[b.label] ?? b.label, value: b.value }))} />
              </div>
            </section>

            <section className="grid-3">
              <div className="panel">
                <h2 className="panel-title">De onde vieram</h2>
                <p className="admin-muted panel-sub">Link de origem ou UTM (utm_source).</p>
                <RankedBars items={data.sources} />
              </div>
              <div className="panel">
                <h2 className="panel-title">Cidades</h2>
                <p className="admin-muted panel-sub">Estimada pela conexão; pode variar.</p>
                <RankedBars items={data.cities} empty="Sem dados de cidade ainda." />
              </div>
              <div className="panel">
                <h2 className="panel-title">Dispositivo</h2>
                <p className="admin-muted panel-sub">Visitantes únicos.</p>
                <RankedBars items={data.devices.map((d) => ({ label: DEVICE_NAMES[d.label] ?? d.label, value: d.value }))} />
              </div>
            </section>

            <section className="grid-2">
              <div className="panel">
                <h2 className="panel-title">Dúvidas mais abertas</h2>
                <p className="admin-muted panel-sub">Perguntas da seção “Dúvidas comuns”.</p>
                <RankedBars items={data.faq} empty="Ninguém abriu as dúvidas ainda." />
              </div>
              <div className="panel">
                <h2 className="panel-title">Últimos cliques no WhatsApp</h2>
                <p className="admin-muted panel-sub">Os 15 mais recentes, de qualquer período.</p>
                {data.recent.length ? (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr><th scope="col">Quando</th><th scope="col">Botão</th><th scope="col">Cidade</th><th scope="col">Origem</th></tr>
                      </thead>
                      <tbody>
                        {data.recent.map((r) => (
                          <tr key={r.at + r.label}>
                            <td>{new Date(r.at).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</td>
                            <td>{(r.label && WHATSAPP_BUTTONS[r.label]?.split(" · ")[0]) ?? r.label ?? "—"}</td>
                            <td>{r.city ?? "—"}</td>
                            <td>{r.source}{r.device ? ` · ${DEVICE_NAMES[r.device] ?? r.device}` : ""}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="admin-muted">Nenhum clique ainda.</p>
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </>
  );
}
