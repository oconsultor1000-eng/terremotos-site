import { whatsappCategoryLink } from "@/lib/constants";

const categorias = [
  { icon: "🔗", nome: "Kits Relação", desc: "Corrente, coroa e pinhão" },
  { icon: "🛞", nome: "Pneus", desc: "Dianteiro e traseiro, todas as medidas" },
  { icon: "🛢️", nome: "Óleos e Lubrificantes", desc: "Motor, câmbio e corrente" },
  { icon: "🪖", nome: "Capacetes e Acessórios", desc: "Aberto, fechado e articulado" },
  { icon: "🔧", nome: "Freios e Pastilhas", desc: "Lona, pastilha e disco" },
  { icon: "⚙️", nome: "Peças de Motor", desc: "Pistão, junta, biela e mais" },
  { icon: "💡", nome: "Elétrica e Iluminação", desc: "Farol, pisca, bateria, CDI" },
  { icon: "🏍️", nome: "Carenagem e Lataria", desc: "Para-lama, tanque, rabeta" },
];

export default function Categorias() {
  return (
    <section id="categorias" className="py-16 md:py-24 px-4 md:px-8 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-[Oswald] text-3xl md:text-5xl font-bold text-white mb-4">
            O QUE VOCÊ ENCONTRA NA{" "}
            <span className="text-[#FF6A00]">TERREMOTOS</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Clique na categoria e peça orçamento direto pelo WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categorias.map((cat) => (
            <a
              key={cat.nome}
              href={whatsappCategoryLink(cat.nome)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0A0A0A] border border-gray-800 rounded-xl p-5 text-center hover:border-[#FF6A00]/50 hover:bg-[#252525] transition-all duration-300 group"
            >
              <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform duration-300">
                {cat.icon}
              </span>
              <h3 className="font-[Oswald] font-bold text-white text-sm md:text-base mb-1">
                {cat.nome}
              </h3>
              <p className="text-xs text-gray-500">{cat.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}