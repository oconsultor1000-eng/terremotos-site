import { GOOGLE_MAPS_SEARCH } from "@/lib/constants";

const depoimentos = [
  {
    nome: "Cliente 1",
    nota: 5,
    texto:
      "Loja muito boa, tem de tudo! Preço justo e atendimento excelente. Recomendo demais.",
  },
  {
    nome: "Cliente 2",
    nota: 5,
    texto:
      "Estoque completo, achei tudo que precisava pra minha CG. Voltarei com certeza!",
  },
  {
    nome: "Cliente 3",
    nota: 5,
    texto:
      "Atendimento rápido e honesto. Melhor moto peças da região sem dúvida.",
  },
];

function Estrelas({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} className="text-[#FF6A00] text-sm">
          ★
        </span>
      ))}
    </div>
  );
}

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="py-16 md:py-24 px-4 md:px-8 bg-[#111]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="font-[Oswald] text-2xl md:text-4xl font-bold text-white mb-3">
            O QUE NOSSOS CLIENTES DIZEM
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Nota 5,0 no Google — avaliações reais de quem compra aqui
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-10">
          {depoimentos.map((d, i) => (
            <div
              key={i}
              className="bg-[#1A1A1A] border border-gray-800 rounded-xl p-5 md:p-6 flex flex-col gap-3"
            >
              <Estrelas n={d.nota} />
              <p className="text-gray-300 text-sm md:text-base leading-relaxed flex-1">
                &ldquo;{d.texto}&rdquo;
              </p>
              <span className="text-gray-500 text-xs font-medium">
                — {d.nome}
              </span>
            </div>
          ))}
        </div>

        {/* Botão Avaliar no Google */}
        <div className="text-center">
          <a
            href={GOOGLE_MAPS_SEARCH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#252525] border border-gray-700 hover:border-[#FF6A00]/50 rounded-xl px-6 py-3 transition-all duration-300 hover:scale-105 group"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span className="text-gray-300 group-hover:text-white text-sm font-medium transition-colors">
              Avalie a Terremotos no Google
            </span>
            <span className="text-[#FF6A00] text-lg">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}