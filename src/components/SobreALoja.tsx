import { GOOGLE_MAPS_LINK, INSTAGRAM_LINK, WHATSAPP_LINK } from "@/lib/constants";

export default function SobreALoja() {
  return (
    <section id="sobre" className="py-16 md:py-24 px-4 md:px-8 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-[Oswald] text-3xl md:text-5xl font-bold text-white mb-6">
              QUEM É A{" "}
              <span className="text-[#FF6A00]">TERREMOTOS</span>
            </h2>

            <p className="text-gray-300 leading-relaxed mb-4">
              Loja física em <strong className="text-white">Porto de Sauipe</strong>,
              atendendo motociclistas de{" "}
              <strong className="text-white">
                Entre Rios, Subaúma e toda a região do Litoral Norte da Bahia
              </strong>.
            </p>

            <p className="text-gray-300 leading-relaxed mb-4">
              Estoque completo de peças para as principais marcas:{" "}
              <strong className="text-white">
                Honda, Yamaha, Suzuki, Shineray
              </strong>{" "}
              e mais. Se a peça existe, a gente encontra.
            </p>

            <p className="text-gray-300 leading-relaxed mb-8">
              Agora com{" "}
              <strong className="text-[#FF6A00]">
                atendimento 24h pelo WhatsApp
              </strong>{" "}
              — peça seu orçamento a qualquer hora, de qualquer lugar.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-xl">📍</span>
                <div>
                  <p className="text-white font-semibold text-sm">Endereço</p>
                  <a
                    href={GOOGLE_MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 text-sm hover:text-[#FF6A00] transition-colors"
                  >
                    Porto de Sauipe, Entre Rios — BA
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xl">📱</span>
                <div>
                  <p className="text-white font-semibold text-sm">WhatsApp</p>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 text-sm hover:text-[#FF6A00] transition-colors"
                  >
                    (71) 9713-0121
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xl">📸</span>
                <div>
                  <p className="text-white font-semibold text-sm">Instagram</p>
                  <a
                    href={INSTAGRAM_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 text-sm hover:text-[#FF6A00] transition-colors"
                  >
                    @terremotos.2
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Mapa real da Terremotos */}
          <div className="rounded-xl overflow-hidden border border-gray-800 h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3212.06690979469!2d-37.8933678!3d-12.375906699999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7171b44d4824031%3A0x1e407e885040103c!2sTerremotos%20moto%20pe%C3%A7as!5e1!3m2!1spt-BR!2sbr!4v1796169434091!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Terremotos Moto Peças"
            />
          </div>
        </div>
      </div>
    </section>
  );
}