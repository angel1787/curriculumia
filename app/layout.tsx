import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Analytics } from "@vercel/analytics/next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://curriculumia.online"),
  title: { default: "CurriculumIA - Generador de CV con IA", template: "%s | CurriculumIA" },
  description: "Genera CV profesionales, cartas de presentacion, CV ATS y perfiles LinkedIn con IA. Espanol e ingles, PDF y Word.",
  keywords: ["generador cv ia", "curriculum ia", "carta presentacion ia", "cv ats", "linkedin ia", "resume builder ai"],
  authors: [{ name: "CurriculumIA" }],
  creator: "CurriculumIA",
  publisher: "CurriculumIA",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://curriculumia.online",
    siteName: "CurriculumIA",
    title: "CurriculumIA - Generador de CV con IA",
    description: "CV IA, carta de presentacion, CV ATS y perfil LinkedIn en espanol e ingles.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CurriculumIA - Generador de CV con IA",
    description: "Crea CV, cartas, ATS y LinkedIn con IA.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4188117780979840"
          crossOrigin="anonymous"
        />

        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen flex flex-col bg-white dark:bg-surface-950 transition-colors duration-300">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
