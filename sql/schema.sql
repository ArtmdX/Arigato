-- Eventos de uso da landing page. Um registro por interação, sem IP nem dados pessoais.
CREATE TABLE IF NOT EXISTS events (
  id            BIGSERIAL PRIMARY KEY,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  type          TEXT NOT NULL,      -- page_view | whatsapp_click | faq_open | carousel | scroll
  label         TEXT,               -- qual botão / pergunta / profundidade
  path          TEXT NOT NULL,
  visitor_id    TEXT,               -- id aleatório guardado no navegador (localStorage)
  session_id    TEXT,               -- id aleatório por aba (sessionStorage)
  referrer_host TEXT,
  utm_source    TEXT,
  utm_medium    TEXT,
  utm_campaign  TEXT,
  device        TEXT,               -- mobile | tablet | desktop
  city          TEXT,
  region        TEXT,
  country       TEXT
);

CREATE INDEX IF NOT EXISTS events_created_at_idx ON events (created_at);
CREATE INDEX IF NOT EXISTS events_type_created_at_idx ON events (type, created_at);
