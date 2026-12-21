import type { Metadata } from "next";
import { Anton, Inter, Montserrat, Pacifico } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
const pacifico = Pacifico({ subsets: ["latin"], weight: "400", variable: "--font-pacifico" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });

export const metadata: Metadata = {
  title: "Jeep Aruba by Chance — Jeep Rental Aruba",
  description:
    "Explore Aruba in style with our Jeep rentals. Free delivery to your hotel, the airport or cruise port.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${montserrat.variable} ${pacifico.variable} ${anton.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
