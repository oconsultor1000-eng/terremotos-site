import { WHATSAPP_LINK } from "@/lib/constants";

const reviews = [
  {
    stars: 5,
    text: "Tem de tudo, muito bem localizado e os preços são justos. Recomendo demais!",
    author: "Cliente Google",
  },
  {
    stars: 5,
    text: "Atendimento excelente, encontrei peça que não achava em lugar nenhum.",
    author: "Cliente Google",
  },
  {
    stars: 5,
    text: "Loja completa, o dono entende de moto e indica a peça certa. Voltarei sempre.",
    author: "Cliente Google",
  },
];

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-[Oswald] text-3xl md:text-5xl font-bold text-white mb-4">
            O QUE NOSSOS <span className="text-[#FF6A00]">CLIENTES DIZEM</span>
          </h2>
          <div className="inline-flex items-center gap-2 bg-[#FF6A00]/10 border border-[#FF6A00]/30 rounded-full px-5 py-2">
            <span className="text-[#FF6A00] font-bold">⭐ 5,0</span>
            <span className="text-gray-400 text-sm">— Nota máxima no Google Maps</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="bg-[#1A1A1A] border border-gray-800 rounded-xl p-6 hover:border-[#FF6A00]/50 transition-all duration-300"
            >
              <div className="text-[#FF6A00] text-lg mb-3">
                {"⭐".repeat(review.stars)}
              </div>
              <p className="text-gray-300 italic mb-4">"{review.text}"</p>
              <p className="text-sm text-gray-500">— {review.author}</p>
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
            📲 FAZER COMO ELES — PEDIR ORÇAMENTO
          </a>
        </div>
      </div>
    </section>
  );
}