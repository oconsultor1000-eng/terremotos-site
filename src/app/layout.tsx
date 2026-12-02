import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#FF6A00",
};

export const metadata: Metadata = {
  title:
    "Terremotos Peças e Acessórios | Porto de Sauipe — Orçamento pelo WhatsApp",
  description:
    "Estoque completo de peças para Honda, Yamaha, Suzuki e mais. Nota 5,0 no Google. Orçamento grátis pelo WhatsApp 24h. Porto de Sauipe, Entre Rios e região.",
  keywords: [
    "moto peças porto de sauipe",
    "peças de moto entre rios",
    "terremotos peças",
    "moto peças litoral norte bahia",
    "peças honda yamaha suzuki",
  ],
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Terremotos Peças e Acessórios | Porto de Sauipe",
    description:
      "Peças para qualquer moto, com orçamento rápido pelo WhatsApp.",
    url: "https://terremotopecas.com.br",
    siteName: "Terremotos Peças e Acessórios",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/logo-terremotos.png",
        width: 630,
        height: 630,
        alt: "Terremotos Peças e Acessórios",
      },
    ],
  },
  appleWebApp: {
    capable: true,
    title: "Terremotos",
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Oswald:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-[Inter] overflow-x-hidden">{children}</body>
    </html>
  );
}