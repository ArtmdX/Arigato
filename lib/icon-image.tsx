import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** Ícone quadrado: recorte do círculo vermelho do logo da Arigatô, legível mesmo em 16 px. */
export async function brandIcon(px: number) {
  const logo = await readFile(join(process.cwd(), "public/images/logo-arigato.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  // No logo (468×368) o círculo ocupa aprox. x 153–300, y 15–162.
  const circle = { x: 153, y: 15, d: 147 };
  const scale = px / circle.d;
  return new ImageResponse(
    (
      <div style={{ width: px, height: px, display: "flex", position: "relative", overflow: "hidden", borderRadius: "50%", background: "#E8252B" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          width={468 * scale}
          height={368 * scale}
          style={{ position: "absolute", left: -(circle.x * scale), top: -(circle.y * scale) }}
        />
      </div>
    ),
    { width: px, height: px },
  );
}
