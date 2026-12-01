const items = [
  { icon: "⭐", label: "Nota 5,0", sub: "no Google" },
  { icon: "📦", label: "Estoque Completo", sub: '"tem de tudo"' },
  { icon: "📍", label: "Porto de Sauipe", sub: "e toda a região" },
  { icon: "⏰", label: "WhatsApp 24h", sub: "atendimento IA" },
];

export default function BarraConfianca() {
  return (
    <section className="bg-[#1A1A1A] border-y border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <span className="text-3xl">{item.icon}</span>
            <div>
              <p className="font-[Oswald] font-bold text-[#FF6A00] text-sm md:text-base">
                {item.label}
              </p>
              <p className="text-xs text-gray-400">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}