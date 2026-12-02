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
    <header
      className="fixed top-16 md:top-20 left-0 w-full bg-[#111111]/95 backdrop-blur-md border-b border-gray-800/50 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-11 md:h-12">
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
        </nav>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold py-1.5 px-5 rounded-lg text-sm transition-all duration-300 hover:scale-105"
        >
          Orçamento WhatsApp
        </a>

        {/* Mobile: hamburguer */}
        <button
          className="lg:hidden text-gray-300 hover:text-[#FF6A00] ml-auto"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            Pedir Orçamento
          </a>
        </nav>
      )}
    </header>
  );
}