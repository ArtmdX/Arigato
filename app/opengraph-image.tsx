import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Pescados Arigatô no atacado em Brasília – Promar, representante Arigatô Pescados";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/images/logo-arigato.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 64, padding: 80, background: "#E8F5FD" }}>
        <div style={{ display: "flex", background: "#FFFFFF", borderRadius: 40, padding: 36 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={312} height={245} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24, flex: 1 }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700, color: "#B81E17" }}>Brasília e entorno</div>
          <div style={{ display: "flex", fontSize: 62, fontWeight: 800, lineHeight: 1.08, color: "#1F2F86" }}>
            Pescados Arigatô no atacado para o seu negócio
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#343A52" }}>Promar · representante Arigatô Pescados</div>
        </div>
      </div>
    ),
    size,
  );
}
