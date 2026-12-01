import { WHATSAPP_LINK } from "@/lib/constants";

const steps = [
  {
    num: "1",
    icon: "💬",
    title: "Mande uma mensagem",
    desc: "Clique no botão e fale com nosso atendente no WhatsApp. Funciona 24h, até de madrugada.",
  },
  {
    num: "2",
    icon: "🏍️",
    title: "Informe sua moto",
    desc: "Diga o modelo, o ano e qual peça precisa. Nosso atendente organiza tudo pra você.",
  },
  {
    num: "3",
    icon: "✅",
    title: "Receba o orçamento",
    desc: "A gente responde com preço, prazo e opção de reservar a peça pra retirada no balcão.",
  },
];

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-[Oswald] text-3xl md:text-5xl font-bold text-white mb-4">
            SEU ORÇAMENTO EM <span className="text-[#FF6A00]">3 PASSOS</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Sem cadastro, sem enrolação. É só mandar mensagem.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-[#1A1A1A] border border-gray-800 rounded-xl p-6 hover:border-[#FF6A00]/50 transition-all duration-300 text-center"
            >
              <div className="text-5xl mb-4">{step.icon}</div>
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FF6A00] text-black font-bold text-lg mb-3">
                {step.num}
              </div>
              <h3 className="font-[Oswald] text-xl font-bold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-gray-400 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-600/25"
          >
            📲 QUERO MEU ORÇAMENTO AGORA
          </a>
        </div>
      </div>
    </section>
  );
}