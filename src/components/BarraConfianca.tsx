import { GOOGLE_MAPS_SEARCH, INSTAGRAM_URL, HORARIO } from "@/lib/constants";

const badges = [
  {
    icone: "⭐",
    titulo: "Nota 5,0",
    subtitulo: "no Google",
    link: GOOGLE_MAPS_SEARCH,
  },
  {
    icone: "📦",
    titulo: "Estoque Completo",
    subtitulo: "Todas as marcas",
  },
  {
    icone: "🕐",
    titulo: HORARIO.semana,
    subtitulo: HORARIO.sabado,
  },
  {
    icone: "📲",
    titulo: "WhatsApp 24h",
    subtitulo: "Resposta rápida",
  },
];

export default function BarraConfianca() {
  return (
    <section className="py-8 md:py-12 px-4 md:px-8 bg-[#111]">
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {badges.map((b, i) => {
          const content = (
            <div
              key={i}
              className="bg-[#1A1A1A] border border-gray-800 hover:border-[#FF6A00]/30 rounded-xl p-4 md:p-5 flex flex-col items-center text-center gap-1.5 transition-all duration-300"
            >
              <span className="text-2xl md:text-3xl">{b.icone}</span>
              <span className="text-white font-semibold text-sm md:text-base leading-tight">
                {b.titulo}
              </span>
              <span className="text-gray-400 text-xs md:text-sm">
                {b.subtitulo}
              </span>
            </div>
          );

          return b.link ? (
            <a
              key={i}
              href={b.link}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-[1.03] transition-transform"
            >
              {content}
            </a>
          ) : (
            content
          );
        })}
      </div>
    </section>
  );
}