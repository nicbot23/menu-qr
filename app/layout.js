import { Jost, Chakra_Petch } from "next/font/google";
import "./globals.css";
import { restaurante } from "./config";

// Jost: títulos geométricos · Chakra Petch: rótulos en cursiva estilo carta
const titulo = Jost({ subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--f-titulo" });
const sans = Chakra_Petch({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--f-sans" });

export const metadata = {
  title: `${restaurante.nombre} · Carta de postres`,
  description: "Carta de postres",
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0d2b29" };

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${titulo.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
