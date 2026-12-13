type Item = { label: string; value: number };

/** Barras horizontais ordenadas, com valor e percentual escritos ao lado de cada barra. */
export default function RankedBars({
  items,
  empty = "Sem dados no período.",
  base,
}: {
  items: Item[];
  empty?: string;
  /** Total usado para o percentual. Padrão: soma dos itens. */
  base?: number;
}) {
  if (!items.length) return <p className="admin-muted">{empty}</p>;
  const max = Math.max(...items.map((i) => i.value), 1);
  const sum = base ?? items.reduce((s, i) => s + i.value, 0);
  return (
    <ul className="ranked">
      {items.map((it) => {
        const pct = sum ? Math.round((it.value / sum) * 100) : 0;
        return (
          <li key={it.label} className="ranked-row">
            <div className="ranked-top">
              <span className="ranked-label">{it.label}</span>
              <span className="ranked-value">
                {it.value.toLocaleString("pt-BR")} <span className="admin-muted">· {pct}%</span>
              </span>
            </div>
            <div className="ranked-track" aria-hidden="true">
              <div className="ranked-bar" style={{ width: `${(it.value / max) * 100}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
