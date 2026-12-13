// Cria a tabela de eventos no Neon. Uso: npm run db:migrate
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL não definida. Rode `vercel env pull .env.local` antes.");
  process.exit(1);
}

const sql = neon(url);
const statements = readFileSync(new URL("../sql/schema.sql", import.meta.url), "utf8")
  .split(";")
  .map((s) => s.replace(/--.*$/gm, "").trim())
  .filter(Boolean);

for (const stmt of statements) {
  await sql.query(stmt);
  console.log("ok:", stmt.split("\n")[0]);
}
console.log("Migração concluída.");
