import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import YandexMetrika from "@/components/YandexMetrika";
import { SITE_CONFIG } from "@/data/tickets";
import { SITE_URL } from "@/lib/site";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONFIG.brandName}.ru — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}.ru`,
  },
  description:
    "Официальные билеты в Бурдж-Халифа, Музей Будущего, аквапарк Atlantis, Ferrari World, IMG Worlds и сафари в Дубае. Оплата российскими картами МИР и по СБП.",
  keywords: [
    "билеты в Дубай в рублях",
    "Бурдж Халифа билеты купить",
    "Музей Будущего Дубай билеты",
    "Аквапарк Атлантис Дубай билеты",
    "Ferrari World Абу Даби билеты",
    "экскурсии в Дубае оплата картой РФ",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: `${SITE_CONFIG.brandName}.ru`,
    title: `${SITE_CONFIG.brandName}.ru — Билеты в парки и экскурсии Дубая в рублях`,
    description:
      "Официальные QR-билеты в парки развлечений ОАЭ с оплатой картами РФ и по СБП.",
    images: [
      {
        url: "/images/hero-dubai.jpg",
        width: 1600,
        height: 1046,
        alt: "TourDubai.ru — билеты и экскурсии в Дубае",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName}.ru — Билеты в Дубай в рублях`,
    description:
      "Официальные билеты в Бурдж-Халифа, Музей Будущего, Atlantis и Ferrari World.",
    images: ["/images/hero-dubai.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body
        className={`${manrope.className} flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased`}
      >
        <YandexMetrika />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
