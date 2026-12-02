"use client";
import { useState } from "react";

export default function BotaoCompartilhar() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: "Terremotos Peças e Acessórios",
      text: "Peças para qualquer moto em Porto de Sauipe. Orçamento rápido pelo WhatsApp!",
      url: window.location.href,
    };

    // Tenta a API nativa de compartilhamento (mobile)
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Usuário cancelou ou erro — fallback abaixo
      }
    }

    // Fallback: copia o link
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Último fallback
      prompt("Copie o link:", window.location.href);
    }
  };

  return (
    <button
      onClick={handleShare}
      className="fixed bottom-5 left-5 z-[9997] bg-[#1A1A1A] hover:bg-[#252525] border border-gray-700 hover:border-[#FF6A00]/50 text-gray-300 hover:text-[#FF6A00] rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition-all duration-300"
      aria-label="Compartilhar"
      title="Compartilhar"
    >
      {copied ? (
        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
          />
        </svg>
      )}
    </button>
  );
}