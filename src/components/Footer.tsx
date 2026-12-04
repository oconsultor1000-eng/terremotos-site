import { WHATSAPP_LINK, INSTAGRAM_URL, GOOGLE_MAPS_SEARCH, HORARIO } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-gray-800 pt-12 pb-6 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Coluna 1 — Marca */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo-terremotos.png" alt="Terremotos" className="h-12 w-auto" />
              <div>
                <p className="font-[Oswald] text-lg text-white font-bold">TERREMOTOS</p>
                <p className="text-[10px] text-[#FF6A00] tracking-widest uppercase">Peças e Acessórios</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Estoque completo de peças para Honda, Yamaha, Suzuki e mais.
              Nota 5,0 no Google.
            </p>
          </div>

          {/* Coluna 2 — Horário de Atendimento */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
              🕐 Horário
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-300">{HORARIO.semana}</li>
              <li className="text-gray-300">{HORARIO.sabado}</li>
              <li className="text-green-400 font-semibold">{HORARIO.whatsapp}</li>
            </ul>
          </div>

          {/* Coluna 3 — Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#inicio" className="text-gray-400 hover:text-[#FF6A00] transition-colors">Início</a></li>
              <li><a href="#categorias" className="text-gray-400 hover:text-[#FF6A00] transition-colors">Peças</a></li>
              <li><a href="#como-funciona" className="text-gray-400 hover:text-[#FF6A00] transition-colors">Como Funciona</a></li>
              <li><a href="#depoimentos" className="text-gray-400 hover:text-[#FF6A00] transition-colors">Avaliações</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-[#FF6A00] transition-colors">Dúvidas</a></li>
            </ul>
          </div>

          {/* Coluna 4 — Contato e Redes */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
              Contato
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors font-medium"
                >
                  📲 (71) 9713-0121
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-[#FF6A00] transition-colors"
                >
                  📸 @terremotosoficiall
                </a>
              </li>
              <li>
                <a
                  href={GOOGLE_MAPS_SEARCH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-[#FF6A00] transition-colors"
                >
                  📍 Porto de Sauipe, Entre Rios — BA
                </a>
              </li>
              <li>
                <a
                  href={GOOGLE_MAPS_SEARCH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition-colors font-medium"
                >
                  ⭐ Avalie no Google
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} Terremotos — Peças e Acessórios. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}