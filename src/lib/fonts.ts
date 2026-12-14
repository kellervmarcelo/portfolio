import { Hanken_Grotesk, JetBrains_Mono, Newsreader } from "next/font/google";

/**
 * Mesmas famílias, pesos e eixos que o design carrega do Google Fonts:
 * Newsreader:ital,opsz,wght@…300;400 · Hanken Grotesk 400/500 · JetBrains Mono 400.
 */

// Fonte variável: o eixo `opsz` (6..72) é o que o design usa nos títulos grandes.
export const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-newsreader",
});

export const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-hanken",
});

export const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-jetbrains",
  // Só aparece em rótulos pequenos abaixo da dobra: não precisa competir com o LCP.
  preload: false,
});

export const fontVariables = `${newsreader.variable} ${hanken.variable} ${jetbrains.variable}`;
