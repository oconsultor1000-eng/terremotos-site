"use client";
import { useState, useEffect } from "react";

export default function BannerInstalar() {
  const [show, setShow] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    // Verifica se já dismissou
    const dismissed = localStorage.getItem("pwa-banner-dismissed");
    if (dismissed) return;

    // Verifica se já está instalado
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone;
    if (isStandalone) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Espera 3s pra não atrapalhar a splash
      setTimeout(() => setShow(true), 3500);
    };

    window.addEventListener("beforeinstallprompt", handler);

    // No iOS não tem beforeinstallprompt, mostra banner manual
    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) &&
      !(window as any).MSStream;
    if (isIOS) {
      setTimeout(() => setShow(true), 3500);
    }

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setShow(false);
      }
      setDeferredPrompt(null);
    } else {
      // iOS: instruções manuais
      alert(
        'Para instalar:\n\n1. Toque no botão de compartilhar (↑) do Safari\n2. Selecione "Adicionar à Tela de Início"'
      );
    }
  };

  const handleDismiss = () => {
    setShow(false);
    localStorage.setItem("pwa-banner-dismissed", "true");
  };

  if (!show) return null;

  return (
    <div className="fixed top-16 md:top-20 left-0 right-0 z-[60] animate-slide-down">
      <div className="max-w-xl mx-auto mx-4 md:mx-auto">
        <div className="bg-[#1A1A1A] border border-[#FF6A00]/30 rounded-b-xl px-4 py-3 flex items-center gap-3 shadow-lg shadow-black/50 mx-4 md:mx-auto">
          <img
            src="/logo-terremotos.png"
            alt="Terremotos"
            className="h-8 w-auto flex-shrink-0"
          />
          <p className="text-gray-300 text-xs flex-1">
            Adicione à <strong className="text-white">tela inicial</strong> para
            acesso rápido
          </p>
          <button
            onClick={handleInstall}
            className="bg-[#FF6A00] hover:bg-[#FF8C33] text-black text-xs font-bold px-3 py-1.5 rounded-lg transition-colors flex-shrink-0"
          >
            Instalar
          </button>
          <button
            onClick={handleDismiss}
            className="text-gray-500 hover:text-gray-300 text-lg leading-none flex-shrink-0"
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}