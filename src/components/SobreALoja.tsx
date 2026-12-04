import { GOOGLE_MAPS_SEARCH, INSTAGRAM_URL, WHATSAPP_LINK } from "@/lib/constants";

export default function SobreALoja() {
  return (
    <section id="sobre" className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <h2 className="font-[Oswald] text-2xl md:text-4xl font-bold text-white mb-6">
            SOBRE A TERREMOTOS
          </h2>
          <div className="space-y-4 text-gray-300 text-sm md:text-base leading-relaxed">
            <p>
              A <strong className="text-[#FF6A00]">TERREMOTOS — Peças e Acessórios</strong> é referência
              em moto peças no Litoral Norte da Bahia. Localizada em Porto de Sauipe, atendemos
              Entre Rios, Subaúma e toda a região.
            </p>
            <p>
              Trabalhamos com todas as marcas: Honda, Yamaha, Suzuki, Shineray, Dafra, Kasinski
              e compatíveis. Estoque completo de peças, acessórios, capacetes, óleos e muito mais.
            </p>
            <p>
              Além da loja, temos <strong className="text-white">oficina própria</strong> com
              revisão geral, troca de óleo, desempeno de jante, troca de aros e raios, regulagem
              de motor, diagnóstico elétrico e manutenção completa.
            </p>
            <p className="text-[#FF6A00] font-semibold">
              ⭐ Nota 5,0 no Google — estoque completo e preço justo.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              📲 WhatsApp
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#252525] border border-gray-700 text-gray-300 hover:text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              📸 @terremotosoficiall
            </a>
          </div>
        </div>
        <div className="rounded-xl overflow-hidden border border-gray-800">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15556!2d-38.39!3d-12.42!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDA!5e0!3m2!1spt-BR!2sbr!4v1"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização Terremotos Peças"
          />
          <div className="bg-[#1A1A1A] p-4">
            <a
              href={GOOGLE_MAPS_SEARCH}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF6A00] hover:text-orange-400 text-sm font-medium transition-colors"
            >
              📍 Ver no Google Maps →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
