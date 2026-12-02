export default function Header() {
  return (
    <div className="fixed top-11 md:top-12 left-0 w-full z-[55] bg-[#0A0A0A] border-b border-[#FF6A00]/20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-5 flex justify-center">
        <a href="#inicio" className="flex flex-col items-center gap-2 group">
          <img
            src="/logo-terremotos.png"
            alt="Terremotos Peças e Acessórios"
            className="h-20 sm:h-24 md:h-28 w-auto transition-transform duration-300 group-hover:scale-105"
          />
          <div className="text-center">
            <h1 className="font-[Oswald] text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-wider leading-none">
              TERREMOTOS
            </h1>
            <div className="flex items-center justify-center gap-2 mt-1.5">
              <div className="h-[2px] w-6 md:w-10 bg-[#FF6A00] rounded-full" />
              <span className="text-[10px] md:text-xs text-[#FF6A00] font-semibold tracking-[0.2em] uppercase">
                Peças e Acessórios
              </span>
              <div className="h-[2px] w-6 md:w-10 bg-[#FF6A00] rounded-full" />
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}