"use client";
import { useState } from "react";

const faqs = [
  {
    pergunta: "Vocês entregam?",
    resposta:
      "Atendemos no balcão em Porto de Sauipe. Para cidades vizinhas, consulte opções de envio pelo WhatsApp.",
  },
  {
    pergunta: "Aceitam cartão?",
    resposta: "Sim. Dinheiro, Pix, débito e crédito.",
  },
  {
    pergunta: "Como sei se a peça serve na minha moto?",
    resposta:
      "Informe modelo e ano pelo WhatsApp. A gente confirma a compatibilidade antes de separar.",
  },
  {
    pergunta: "Posso pedir orçamento de madrugada?",
    resposta:
      "Sim. Nosso atendente no WhatsApp funciona 24 horas. O orçamento chega assim que a equipe confirmar o estoque.",
  },
  {
    pergunta: "Quais marcas vocês trabalham?",
    resposta:
      "Honda, Yamaha, Suzuki, Shineray e diversas outras. Se a peça existe, a gente encontra. Manda no WhatsApp que a gente confirma.",
  },
  {
    pergunta: "Posso reservar a peça antes de ir buscar?",
    resposta:
      "Sim! Peça o orçamento pelo WhatsApp e a gente separa a peça pra retirada no balcão.",
  },
];

function FAQItem({
  pergunta,
  resposta,
}: {
  pergunta: string;
  resposta: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-800 rounded-xl overflow-hidden hover:border-[#FF6A00]/50 transition-all duration-300">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left bg-[#1A1A1A] hover:bg-[#252525] transition-colors"
      >
        <span className="font-semibold text-white text-sm md:text-base pr-4">
          {pergunta}
        </span>
        <span
          className={`text-[#FF6A00] text-xl transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>
      {open && (
        <div className="px-5 pb-5 bg-[#1A1A1A]">
          <p className="text-gray-400 text-sm leading-relaxed">{resposta}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-[Oswald] text-3xl md:text-5xl font-bold text-white mb-4">
            DÚVIDAS <span className="text-[#FF6A00]">FREQUENTES</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <FAQItem
              key={faq.pergunta}
              pergunta={faq.pergunta}
              resposta={faq.resposta}
            />
          ))}
        </div>
      </div>
    </section>
  );
}