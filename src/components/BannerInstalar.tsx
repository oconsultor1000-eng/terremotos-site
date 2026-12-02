"use client";
import { useState, useEffect } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function BannerInstalar() {
  const [deferredPrompt, setDeferredPrompt] = useState<
    BeforeInstallPromptEvent | null
  >(null);
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Verifica se já foi dispensado nesta sessão
    if (sessionStorage.getItem("pwa-banner-dismissed")) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Mostra o banner após 3 segundos pra não atrapalhar a splash
      setTimeout(() => setShow(true), 3500);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setShow(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShow(false);
    setDismissed(true);
    sessionStorage.setItem("pwa-banner-dismissed", "true");
  };

  // Fallback: se o navegador não disparou beforeinstallprompt (iOS Safari)
  // mostra banner manual
  useEffect(() => {
    if (dismissed) return;
    if (deferredPrompt) return; // Android já tem o prompt nativo

    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.userAgent.includes("Mac") && "ontouchend" in document);
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches;

    if (isIOS && !isStandalone) {
      setTimeout(() => setShow(true), 3500);
    }
  }, [deferredPrompt, dismissed]);

  if (!show) return null;

  return (
    <div className="fixed top-20 md:top-[88px] left-0 w-full z-[55] animate-slide-down">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-[#1A1A1A] border border-[#FF6A00]/30 rounded-xl mx-2 md:mx-0 px-4 py-3 flex items-center justify-between gap-3 shadow-lg shadow-black/50">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/icon-192.png"
              alt="Terremotos"
              className="w-10 h-10 rounded-lg flex-shrink-0"
            />
            <div className="min-w-0">
              <p className="text-white text-sm font-semibold truncate">
                Adicionar à tela inicial
              </p>
              <p className="text-gray-400 text-xs truncate">
                Acesse rápido sem abrir o navegador
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {deferredPrompt ? (
              <button
                onClick={handleInstall}
                className="bg-[#FF6A00] hover:bg-[#FF8C33] text-black font-bold text-xs px-4 py-2 rounded-lg transition-colors"
              >
                Instalar
              </button>
            ) : (
              <span className="text-[#FF6A00] text-xs font-medium max-w-[140px] leading-tight">
                Toque em <strong>Compartilhar</strong> → <strong>Tela Inicial</strong>
              </span>
            )}
            <button
              onClick={handleDismiss}
              className="text-gray-500 hover:text-gray-300 p-1 transition-colors"
              aria-label="Fechar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};