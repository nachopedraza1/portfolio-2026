import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://juanpedraza.vercel.app"),
  title: "Juan Pedraza — Full Stack Developer",
  description:
    "Full Stack Developer con más de 6 años de experiencia: TypeScript, NestJS, React, Next.js, PostgreSQL, RabbitMQ, AWS y Docker. Creador de BarberApp.",
  openGraph: {
    title: "Juan Pedraza — Full Stack Developer",
    description: "TypeScript · NestJS · React · Next.js · AWS · Docker. Creador de BarberApp.",
    url: "https://juanpedraza.vercel.app",
    type: "website",
    images: [{ url: "/img/barberapp/01_admin_dashboard.jpg", width: 2400, height: 1500 }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} ${instrument.variable} noise antialiased`}>
        <I18nProvider>
          <SmoothScroll />
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
