import { GOOGLE_MAPS_LINK, INSTAGRAM_LINK, WHATSAPP_LINK } from "@/lib/constants";

export default function SobreALoja() {
  return (
    <section id="sobre" className="py-16 md:py-24 px-4 md:px-8 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-[Oswald] text-3xl md:text-5xl font-bold text-white mb-6">
              QUEM É A{" "}
              <span className="text-[#FF6A00]">TERREMOTOS</span>
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Loja física em <strong className="text-white">Porto de Sauipe</strong>,
                atendendo motociclistas de{" "}
                <strong className="text-white">
                  Entre Rios, Subaúma e toda a região do Litoral Norte da Bahia
                </strong>.
              </p>
              <p>
                Estoque completo de peças para as principais marcas:{" "}
                <strong className="text-white">Honda, Yamaha, Suzuki, Shineray</strong>{" "}
                e mais. Se a peça existe, a gente encontra.
              </p>
              <p>
                Agora com{" "}
                <strong className="text-[#FF6A00]">
                  atendimento 24h pelo WhatsApp
                </strong>{" "}
                — peça seu orçamento a qualquer hora, de qualquer lugar.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <span className="text-xl">📍</span>
                <a href={GOOGLE_MAPS_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6A00] transition-colors">
                  Porto de Sauipe, Entre Rios — BA
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <span className="text-xl">📱</span>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6A00] transition-colors">
                  (71) 9713-0121
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <span className="text-xl">📸</span>
                <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6A00] transition-colors">
                  @terremotos.2
                </a>
              </div>
            </div>
          </div>

          {/* Mapa */}
          <div className="rounded-xl overflow-hidden border border-gray-800 h-80 md:h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15484.0!2d-37.98!3d-12.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zUG9ydG8gZGUgU2F1aXBl!5e0!3m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Terremotos Peças"
            />
          </div>
        </div>
      </div>
    </section>
  );
}