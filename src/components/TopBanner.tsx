"use client";
import { useState } from "react";

export default function TopBanner() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className="fixed top-0 left-0 w-full z-[60] bg-[#0A0A0A] border-b border-[#FF6A00]/30"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo + Nome */}
        <div className="flex items-center gap-4">
          <img
            src="/logo-terremotos.png"
            alt="Terremotos"
            className="h-12 md:h-16 w-auto"
          />
          <div className="hidden sm:block">
            <h1 className="font-[Oswald] text-xl md:text-2xl lg:text-3xl font-bold text-white tracking-wide leading-none">
              TERREMOTOS
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <div className="h-[2px] w-8 md:w-12 bg-[#FF6A00] rounded-full" />
              <span className="text-[10px] md:text-xs text-[#FF6A00] font-semibold tracking-widest uppercase">
                Peças e Acessórios
              </span>
              <div className="h-[2px] w-8 md:w-12 bg-[#FF6A00] rounded-full" />
            </div>
          </div>
        </div>

        {/* Localização + Badges */}
        <div className="flex items-center gap-3 md:gap-6">
          <div className="hidden md:flex items-center gap-2 text-gray-400 text-xs">
            <span className="text-[#FF6A00]">★</span>
            <span className="text-white font-semibold">5,0</span>
            <span>no Google</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs text-gray-400">
              <span className="text-white font-medium">Porto de Sauipe</span>
              <span className="hidden md:inline">, BA</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}