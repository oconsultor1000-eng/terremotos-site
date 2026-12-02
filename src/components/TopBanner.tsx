export default function TopBanner() {
  return (
    <div className="fixed top-0 left-0 w-full z-[60] bg-[#0A0A0A] border-b border-[#FF6A00]/30">
      <div className="max-w-7xl mx-auto px-3 md:px-8">
        {/* Layout principal */}
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo + Nome */}
          <div className="flex items-center gap-3 md:gap-4 min-w-0">
            <img
              src="/logo-terremotos.png"
              alt="Terremotos"
              className="h-14 md:h-20 w-auto flex-shrink-0"
            />
            <div className="min-w-0">
              <h1 className="font-[Oswald] text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white tracking-wide leading-none">
                TERREMOTOS
              </h1>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="h-[2px] w-5 md:w-12 bg-[#FF6A00] rounded-full" />
                <span className="text-[9px] sm:text-[10px] md:text-xs text-[#FF6A00] font-semibold tracking-widest uppercase whitespace-nowrap">
                  Peças e Acessórios
                </span>
                <div className="h-[2px] w-5 md:w-12 bg-[#FF6A00] rounded-full" />
              </div>
            </div>
          </div>

          {/* Lado direito */}
          <div className="flex flex-col items-end gap-1 flex-shrink-0">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs md:text-sm text-white font-medium whitespace-nowrap">
                Porto de Sauipe
              </span>
            </div>
            <div className="flex items-center gap-1 text-gray-400">
              <span className="text-[#FF6A00] text-xs">★</span>
              <span className="text-white text-xs font-semibold">5,0</span>
              <span className="text-[10px] md:text-xs">no Google</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}