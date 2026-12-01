import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Terremotos Peças e Acessórios | Porto de Sauipe — Orçamento pelo WhatsApp",
  description:
    "Estoque completo de peças para Honda, Yamaha, Suzuki e mais. Nota 5,0 no Google. Orçamento grátis pelo WhatsApp 24h. Porto de Sauipe, Entre Rios e região.",
  keywords: [
    "moto peças porto de sauipe",
    "peças de moto entre rios",
    "terremotos peças",
    "moto peças litoral norte bahia",
    "peças honda yamaha suzuki",
  ],
  openGraph: {
    title: "Terremotos Peças e Acessórios | Porto de Sauipe",
    description:
      "Peças para qualquer moto, com orçamento rápido pelo WhatsApp.",
    url: "https://terremotopecas.com.br",
    siteName: "Terremotos Peças e Acessórios",
    locale: "pt_BR",
    type: "website",
  },
  icons: {
    shortcut: "/logo-terremotos.png",
    apple: "/logo-terremotos.png",
    ms: "/logo-terremotos.png",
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
        {/* Favicon e ícones para PWA */}
        <link rel="icon" href="/logo-terremotos.png" type="image/png">
        <link rel="apple-touch-icon" href="/logo-terremotos.png">
        <link rel="manifest" href="/site.webmanifest">
        <meta name="msapplication-TileImage" content="/logo-terremotos.png">
        <meta name="msapplication-TileColor" content="#FF6A00">
      </head>
      <body className="font-[Inter]">{children}</body>
    </html>
  );
}