import { WHATSAPP_LINK } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center px-4 md:px-8 pt-36 md:pt-40 pb-16 md:pb-24"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#0A0A0A] to-[#FF6A00]/10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF6A00]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-[#FF6A00]/10 border border-[#FF6A00]/30 rounded-full px-4 py-2 mb-8">
          <span className="text-[#FF6A00] text-sm font-semibold">★ Nota 5,0 no Google</span>
        </div>

        <h2 className="font-[Oswald] text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          PEÇAS PARA{" "}
          <span className="text-[#FF6A00]">QUALQUER MOTO</span>
          <br />
          EM PORTO DE SAUIPE
        </h2>

        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          Estoque completo, atendimento que entende de moto de verdade e orçamento
          rápido pelo WhatsApp.{" "}
          <strong className="text-white">Respondemos em minutos.</strong>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold py-5 px-10 rounded-lg text-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-600/25"
          >
            PEDIR ORÇAMENTO AGORA
          </a>
          <a
            href="#categorias"
            className="inline-flex items-center justify-center gap-2 bg-[#FF6A00] hover:bg-[#FF8C33] text-black font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 hover:scale-105"
          >
            Ver Peças
          </a>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          Atendemos Porto de Sauipe, Entre Rios, Subaúma e todo o Litoral Norte
        </p>
      </div>
    </section>
  );
}