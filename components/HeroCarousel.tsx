"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { products } from "@/lib/products";
import { ChevronLeft, ChevronRight } from "./Icons";

const INTERVAL = 5000;

export default function HeroCarousel() {
  const total = products.length;
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => setSlide((s) => (s + 1) % total), INTERVAL);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, total]);

  const go = useCallback(
    (i: number) => {
      setPaused(true);
      setSlide(((i % total) + total) % total);
    },
    [total],
  );

  const current = products[slide];

  return (
    <div className="carousel">
      <div className="carousel-frame" aria-roledescription="carrossel" aria-label="Linhas de produto">
        {products.map((p, i) => (
          <Image
            key={p.name}
            src={p.image}
            alt={p.name}
            fill
            sizes="(max-width: 900px) 100vw, 480px"
            priority={i === 0}
            className={`carousel-img${i === slide ? " is-active" : ""}`}
            aria-hidden={i !== slide}
          />
        ))}
        <div className="carousel-card">
          <div className="carousel-card-text" aria-live="polite">
            <span className="carousel-eyebrow">
              LINHAS DE PRODUTO · {slide + 1}/{total}
            </span>
            <span className="carousel-name">{current.name}</span>
          </div>
          <div className="carousel-controls">
            <button type="button" className="carousel-btn" onClick={() => go(slide - 1)} aria-label="Produto anterior" data-track="carousel" data-track-label="anterior">
              <ChevronLeft />
            </button>
            <button type="button" className="carousel-btn carousel-btn--solid" onClick={() => go(slide + 1)} aria-label="Próximo produto" data-track="carousel" data-track-label="próximo">
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
      <div className="carousel-dots">
        {products.map((p, i) => (
          <button
            key={p.name}
            type="button"
            className="carousel-dot"
            onClick={() => go(i)}
            data-track="carousel"
            data-track-label={p.name}
            aria-label={`Ver linha de produto ${i + 1}: ${p.name}`}
            aria-current={i === slide}
          >
            <span className={i === slide ? "dot dot--active" : "dot"} />
          </button>
        ))}
      </div>
    </div>
  );
}
