import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import Analytics from "@/components/Analytics";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-archivo" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Arigatô Pescados · Atendimento comercial",
  description:
    "Pescados Arigatô direto para restaurantes, peixarias e mercados, com atendimento de um representante da sua região pelo WhatsApp.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${inter.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
