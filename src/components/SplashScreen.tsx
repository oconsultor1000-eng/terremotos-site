"use client";
import { useState, useEffect } from "react";

export default function SplashScreen() {
  const [phase, setPhase] = useState<"shake" | "crack" | "reveal" | "done">("shake");

  useEffect(() => {
    // Fase 1: Treme por 1.2s
    const t1 = setTimeout(() => setPhase("crack"), 1200);
    // Fase 2: Rachaduras por 0.8s
    const t2 = setTimeout(() => setPhase("reveal"), 2000);
    // Fase 3: Splash desaparece
    const t3 = setTimeout(() => setPhase("done"), 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#0A0A0A] transition-all duration-700 ${
        phase === "reveal" ? "opacity-0 scale-110" : "opacity-100"
      }`}
      style={{ pointerEvents: phase === "reveal" ? "none" : "auto" }}
    >
      {/* Rachaduras SVG */}
      <svg
        className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
          phase === "crack" || phase === "reveal" ? "opacity-100" : "opacity-0"
        }`}
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Rachadura central pra esquerda-cima */}
        <path
          d="M960 540 L920 480 L880 500 L820 420 L760 440 L680 350 L600 380 L500 280 L400 320 L280 200 L200 250 L80 120 L0 160"
          fill="none"
          stroke="#FF6A00"
          strokeWidth="3"
          strokeDasharray="2000"
          strokeDashoffset="2000"
          className={phase === "crack" || phase === "reveal" ? "animate-crack" : ""}
        />
        {/* Rachadura central pra direita-baixo */}
        <path
          d="M960 540 L1000 600 L1040 580 L1100 660 L1160 640 L1240 730 L1320 700 L1420 800 L1520 760 L1640 880 L1720 830 L1840 960 L1920 920"
          fill="none"
          stroke="#FF6A00"
          strokeWidth="3"
          strokeDasharray="2000"
          strokeDashoffset="2000"
          className={phase === "crack" || phase === "reveal" ? "animate-crack" : ""}
        />
        {/* Rachadura pra cima-direita */}
        <path
          d="M960 540 L1020 470 L1000 400 L1060 320 L1040 240 L1100 160 L1080 80 L1140 0"
          fill="none"
          stroke="#FF6A00"
          strokeWidth="2"
          strokeDasharray="1500"
          strokeDashoffset="1500"
          className={phase === "crack" || phase === "reveal" ? "animate-crack-delay" : ""}
        />
        {/* Rachadura pra baixo-esquerda */}
        <path
          d="M960 540 L900 620 L920 700 L860 780 L880 860 L820 940 L840 1020 L780 1080"
          fill="none"
          stroke="#FF6A00"
          strokeWidth="2"
          strokeDasharray="1500"
          strokeDashoffset="1500"
          className={phase === "crack" || phase === "reveal" ? "animate-crack-delay" : ""}
        />
        {/* Micro-rachaduras */}
        <path
          d="M960 540 L940 560 L900 550 L860 580 L820 560"
          fill="none"
          stroke="#FF6A00"
          strokeWidth="1.5"
          strokeDasharray="500"
          strokeDashoffset="500"
          className={phase === "crack" || phase === "reveal" ? "animate-crack" : ""}
        />
        <path
          d="M960 540 L980 520 L1020 530 L1060 500 L1100 520"
          fill="none"
          stroke="#FF6A00"
          strokeWidth="1.5"
          strokeDasharray="500"
          strokeDashoffset="500"
          className={phase === "crack" || phase === "reveal" ? "animate-crack" : ""}
        />
      </svg>

      {/* Logo central com tremor */}
      <div
        className={`relative z-10 ${
          phase === "shake" ? "animate-terremoto" : ""
        } ${phase === "crack" ? "animate-pulse-fast" : ""}`}
      >
        <img
          src="/logo-terremotos.png"
          alt="Terremotos"
          className="h-32 md:h-48 w-auto drop-shadow-[0_0_30px_rgba(255,106,0,0.6)]"
        />

        {/* Ondas de impacto */}
        <div
          className={`absolute inset-0 -m-8 rounded-full border-2 border-[#FF6A00]/40 transition-all duration-700 ${
            phase === "crack" || phase === "reveal"
              ? "scale-[3] opacity-0"
              : "scale-100 opacity-0"
          }`}
        />
        <div
          className={`absolute inset-0 -m-4 rounded-full border border-[#FF6A00]/20 transition-all duration-500 delay-200 ${
            phase === "crack" || phase === "reveal"
              ? "scale-[4] opacity-0"
              : "scale-100 opacity-0"
          }`}
        />
      </div>

      {/* Partículas de poeira */}
      {(phase === "crack" || phase === "reveal") && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-[#FF6A00]/60 rounded-full animate-particle"
              style={{
                left: `${45 + Math.random() * 10}%`,
                top: `${45 + Math.random() * 10}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${0.8 + Math.random() * 0.8}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}