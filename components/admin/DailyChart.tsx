"use client";

import { useState } from "react";

type Point = { day: string; value: number };

const fmtDay = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", opts);

function niceMax(v: number) {
  if (v <= 4) return 4;
  const pow = 10 ** Math.floor(Math.log10(v));
  const step = [1, 2, 2.5, 5, 10].find((s) => s * pow * 4 >= v)! * pow;
  return step * 4;
}

/** Barras diárias de uma única série, com tooltip no hover e no foco do teclado. */
export default function DailyChart({ title, unit, data }: { title: string; unit: string; data: Point[] }) {
  const [active, setActive] = useState<number | null>(null);
  const max = niceMax(Math.max(0, ...data.map((d) => d.value)));
  const ticks = [max, max / 2, 0];
  const labelEvery = Math.ceil(data.length / 7);
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <figure className="chart">
      <figcaption className="chart-head">
        <span className="chart-title">{title}</span>
        <span className="chart-sub">{total.toLocaleString("pt-BR")} no período</span>
      </figcaption>
      <div className="chart-plot">
        <div className="chart-axis" aria-hidden="true">
          {ticks.map((t) => (
            <span key={t}>{t.toLocaleString("pt-BR")}</span>
          ))}
        </div>
        <div className="chart-area" onPointerLeave={() => setActive(null)}>
          <div className="chart-grid" aria-hidden="true">
            <span /><span /><span />
          </div>
          <div className="chart-bars" style={{ gap: data.length > 40 ? 1 : 2 }}>
            {data.map((d, i) => (
              <div
                key={d.day}
                className={`chart-col${active === i ? " is-active" : ""}`}
                tabIndex={0}
                aria-label={`${fmtDay(d.day, { day: "2-digit", month: "long" })}: ${d.value} ${unit}`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
              >
                <div className="chart-bar" style={{ height: `${(d.value / max) * 100}%` }} />
              </div>
            ))}
          </div>
          {active !== null && (
            <div
              className="chart-tip"
              role="status"
              style={{ left: `${((active + 0.5) / data.length) * 100}%` }}
            >
              <strong>{data[active].value.toLocaleString("pt-BR")}</strong>
              <span>{unit} · {fmtDay(data[active].day, { weekday: "short", day: "2-digit", month: "short" })}</span>
            </div>
          )}
        </div>
      </div>
      <div className="chart-x" aria-hidden="true">
        {data.map((d, i) => (
          <span key={d.day}>{i % labelEvery === 0 || i === data.length - 1 ? fmtDay(d.day, { day: "2-digit", month: "2-digit" }) : ""}</span>
        ))}
      </div>
    </figure>
  );
}
