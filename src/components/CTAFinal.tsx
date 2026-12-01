import { WHATSAPP_LINK } from "@/lib/constants";

export default function CTAFinal() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-[#1A1A1A] border-t border-gray-800">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-[Oswald] text-3xl md:text-5xl font-bold text-white mb-4">
          SUA PEÇA ESTÁ AQUI.{" "}
          <span className="text-[#FF6A00]">FALTA SÓ PEDIR.</span>
        </h2>

        <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
          Mande o modelo, o ano e a peça que precisa. A gente responde rápido.
        </p>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold py-5 px-10 rounded-lg text-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-600/25"
        >
          📲 PEDIR ORÇAMENTO PELO WHATSAPP
        </a>

        <p className="mt-6 text-sm text-gray-600">
          Sem cadastro, sem enrolação. É só mandar mensagem.
        </p>
      </div>
    </section>
  );
}