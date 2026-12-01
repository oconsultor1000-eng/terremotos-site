import { WHATSAPP_LINK, INSTAGRAM_LINK, GOOGLE_MAPS_LINK } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] border-t border-gray-800 py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        <div>
          <span className="font-[Oswald] text-2xl font-bold text-[#FF6A00]">
            TERREMOTOS
          </span>
          <p className="text-gray-400 text-sm mt-2">Peças e Acessórios</p>
          <p className="text-gray-500 text-sm mt-1">Porto de Sauipe — BA</p>
        </div>

        <div className="space-y-2">
          <h4 className="font-[Oswald] font-bold text-white text-sm uppercase tracking-wider mb-3">
            Contato
          </h4>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="block text-gray-400 text-sm hover:text-[#FF6A00] transition-colors">
            📱 (71) 9713-0121
          </a>
          <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="block text-gray-400 text-sm hover:text-[#FF6A00] transition-colors">
            📸 @terremotos.2
          </a>
          <a href={GOOGLE_MAPS_LINK} target="_blank" rel="noopener noreferrer" className="block text-gray-400 text-sm hover:text-[#FF6A00] transition-colors">
            📍 Ver no Google Maps
          </a>
        </div>

        <div className="space-y-2">
          <h4 className="font-[Oswald] font-bold text-white text-sm uppercase tracking-wider mb-3">
            Navegação
          </h4>
          <a href="#inicio" className="block text-gray-400 text-sm hover:text-[#FF6A00] transition-colors">Início</a>
          <a href="#categorias" className="block text-gray-400 text-sm hover:text-[#FF6A00] transition-colors">Peças</a>
          <a href="#como-funciona" className="block text-gray-400 text-sm hover:text-[#FF6A00] transition-colors">Como Funciona</a>
          <a href="#depoimentos" className="block text-gray-400 text-sm hover:text-[#FF6A00] transition-colors">Avaliações</a>
          <a href="#faq" className="block text-gray-400 text-sm hover:text-[#FF6A00] transition-colors">Dúvidas</a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-gray-800 pt-6 text-center">
        <p className="text-xs text-gray-600">
          © 2024 Terremotos Peças e Acessórios. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}