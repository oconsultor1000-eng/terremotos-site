export default function TopBanner() {
  return (
    <div className="fixed top-0 left-0 w-full z-[60] bg-[#0A0A0A] border-b border-[#FF6A00]/30">
      <div className="max-w-7xl mx-auto px-3 md:px-8 flex items-center justify-between h-14 md:h-20">
        {/* Logo + Nome — SEMPRE visível */}
        <div className="flex items-center gap-2 md:gap-4 min-w-0">
          <img
            src="/logo-terremotos.png"
            alt="Terremotos"
            className="h-10 md:h-16 w-auto flex-shrink-0"
          />
          <div className="min-w-0">
            <h1 className="font-[Oswald] text-base md:text-2xl lg:text-3xl font-bold text-white tracking-wide leading-none truncate">
              TERREMOTOS
            </h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="h-[2px] w-4 md:w-12 bg-[#FF6A00] rounded-full" />
              <span className="text-[8px] md:text-xs text-[#FF6A00] font-semibold tracking-widest uppercase whitespace-nowrap">
                Peças e Acessórios
              </span>
              <div className="h-[2px] w-4 md:w-12 bg-[#FF6A00] rounded-full hidden md:block" />
            </div>
          </div>
        </div>

        {/* Lado direito */}
        <div className="flex items-center gap-2 md:gap-6 flex-shrink-0">
          <div className="hidden md:flex items-center gap-2 text-gray-400 text-xs">
            <span className="text-[#FF6A00]">★</span>
            <span className="text-white font-semibold">5,0</span>
            <span>no Google</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[10px] md:text-xs text-gray-400 whitespace-nowrap">
              <span className="text-white font-medium">Porto de Sauipe</span>
              <span className="hidden md:inline">, BA</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}