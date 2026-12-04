"use client";
import { WHATSAPP_FLUTUANTE } from "@/lib/constants";

export default function BotaoWhatsAppFlutuante() {
  return (
    <a
      href={WHATSAPP_FLUTUANTE}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale pelo WhatsApp"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg shadow-green-500/30 transition-all duration-300 hover:scale-110"
    >
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.7-1.47 1.34-2.03 1.43-.53.08-1.2.12-1.93-.12-.44-.15-1.01-.35-1.74-.68-3.07-1.4-5.08-4.53-5.23-4.74-.16-.21-1.28-1.71-1.28-3.26s.81-2.31 1.1-2.63c.29-.32.63-.4.84-.4.21 0 .42 0 .61.01.19.01.45-.07.71.54.25.62.87 2.13.95 2.28.07.16.12.34.02.54-.1.21-.15.33-.29.51-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.12 1.34 2.42 1.49.3.15.47.13.65-.08.18-.21.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.49.22.57.34.07.12.07.7-.18 1.37z" />
      </svg>
    </a>
  );
}
