import type { Metadata } from "next";
import { Anton, Inter, Montserrat, Pacifico } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
const pacifico = Pacifico({ subsets: ["latin"], weight: "400", variable: "--font-pacifico" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });

const title = "Jeep Aruba by Chance — Jeep Rental Aruba";
const description =
  "Explore Aruba in style with our Jeep rentals. Free delivery to your hotel, the airport or cruise port.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: site.name,
    type: "website",
    images: [{ url: "/assets/hero-jeep-coast.webp", width: 1536, height: 1024, alt: "Jeep on the coast of Aruba" }],
  },
};

/** Business details in the format search engines read. */
const business = {
  "@context": "https://schema.org",
  "@type": "AutoRental",
  name: site.name,
  alternateName: ["Jeep by Chance", "jeeparubabychance"],
  description,
  url: site.url,
  image: `${site.url}/assets/hero-jeep-coast.webp`,
  telephone: "+2976997656",
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: "Caya Harmonia Unit 5", addressCountry: "AW" },
  sameAs: [site.facebook, site.instagram, site.tiktok],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${montserrat.variable} ${pacifico.variable} ${anton.variable}`}
    >
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      </body>
    </html>
  );
}
