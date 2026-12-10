import { Playfair_Display, Lora, Montserrat } from "next/font/google";
import "./globals.css";
import { restaurante } from "./config";

const titulo = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--f-titulo" });
const serif = Lora({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--f-serif" });
const sans = Montserrat({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--f-sans" });

export const metadata = {
  title: `${restaurante.nombre} · Carta de postres`,
  description: "Carta de postres",
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0e0c0b" };

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${titulo.variable} ${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
