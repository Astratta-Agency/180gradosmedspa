import { Playfair_Display, Poppins } from "next/font/google";

const titulos = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["500"] });
const texto = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["400", "500"] });

export const fuentes = `${titulos.variable} ${texto.variable}`;
