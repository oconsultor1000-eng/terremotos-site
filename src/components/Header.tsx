"use client";
import { useState } from "react";
import { WHATSAPP_LINK } from "@/lib/constants";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Peças", href: "#categorias" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Avaliações", href: "#depoimentos" },
  { label: "A Loja", href: "#sobre" },
  { label: "Dúvidas", href: "#faq" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-[#0A0A0A]/95 backdrop-blur-md border-b border-gray-800 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        <a href="#inicio" className="flex-shrink-0">
          <img
            src="/logo-terremotos.png"
            alt="Terremotos Peças e Acessórios"
            className="h-10 md:h-14 w-auto"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-gray-300 hover:text-[#FF6A00] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-5 rounded-lg text-sm transition-all duration-300 hover:scale-105"
          >
            📲 Orçamento
          </a>
        </nav>

        <button
          className="lg:hidden text-gray-300 hover:text-[#FF6A00]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="lg:hidden bg-[#1A1A1A] border-t border-gray-800 px-4 py-4 space-y-3">
          <div className="flex justify-center pb-3 border-b border-gray-800 mb-3">
            <img src="/logo-terremotos.png" alt="Terremotos" className="h-16 w-auto" />
          </div>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block text-gray-300 hover:text-[#FF6A00] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-6 rounded-lg transition-all mt-2"
          >
            📲 Pedir Orçamento
          </a>
        </nav>
      )}
    </header>
  );
}