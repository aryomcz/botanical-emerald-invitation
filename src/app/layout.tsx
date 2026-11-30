import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  EB_Garamond,
  Instrument_Serif,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-eb",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Undangan Pernikahan Nadia & Arga",
  description:
    "Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami mengundang Anda untuk hadir pada hari bahagia pernikahan Nadia & Arga.",
  openGraph: {
    title: "Undangan Pernikahan Nadia & Arga",
    description: "Sabtu, 12 Desember 2026 di Plataran Hutan Kota, Jakarta.",
    images: ["/photos/og-cover.jpg"],
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${instrumentSerif.variable} ${cormorantGaramond.variable} ${ebGaramond.variable} ${playfairDisplay.variable} antialiased`}
    >
      <body className="min-h-full bg-[#0B1912] font-eb text-[#F6EEDC] selection:bg-[#C8A96A]/35 selection:text-[#F6EEDC]">
        {children}
      </body>
    </html>
  );
}
