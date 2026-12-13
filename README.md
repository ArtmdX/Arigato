# LP Arigatô · Promar

Landing page do atendimento comercial Promar, representante da Arigatô Pescados, com painel de uso em `/admin`.

Next.js 16 (App Router) · Vercel · Neon (Postgres).

## Rodar localmente

```bash
npm install
cp .env.example .env.local   # ou: vercel env pull .env.local
npm run db:migrate           # cria a tabela de eventos no Neon
npm run dev
```

## Variáveis de ambiente

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_PHONE` | Número do WhatsApp dos botões (só dígitos, com 55 + DDD) |
| `DATABASE_URL` | Conexão do Neon. Sem ela a LP funciona, mas não registra eventos |
| `ADMIN_PASSWORD` | Senha do painel `/admin` |
| `ADMIN_SESSION_SECRET` | Segredo do cookie de login (mín. 32 caracteres: `openssl rand -base64 48`) |

## Rotas

- `/` – landing page
- `/admin` – painel de uso (protegido por senha)
- `/api/track` – recebe os eventos da LP
- `/quiz` e `/lista` – desativadas (404); o código original está comentado nos arquivos `page.tsx`

## O que é registrado

Eventos anônimos na tabela `events` (`sql/schema.sql`): visitas, cliques em cada botão de WhatsApp
(`data-track="whatsapp_click"`), perguntas frequentes abertas, uso do carrossel e rolagem de 50% / 90%.
Junto vão origem (UTM ou site de origem), tipo de dispositivo e cidade estimada pela Vercel.
Não são guardados IP, nome, telefone nem cookies de terceiros.

Para medir uma campanha, use UTM no link, por exemplo `https://<domínio>/?utm_source=panfleto`.
