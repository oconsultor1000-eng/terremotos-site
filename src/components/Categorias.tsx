"use client";
import { useState } from "react";

const WHATSAPP = "https://wa.me/5571997130121";

function msg(text: string) {
  return WHATSAPP + "?text=" + encodeURIComponent(text);
}

interface Produto {
  nome: string;
  mensagem: string;
}

interface Categoria {
  id: string;
  icone: string;
  titulo: string;
  produtos?: Produto[];
  mensagemGenerica: string;
}

function itens(tipo: string, nomes: string[]): Produto[] {
  return nomes.map((nome) => ({
    nome,
    mensagem: `Olá! Vim pelo site. Quero um orçamento: ${tipo} ${nome}.`,
  }));
}

function servicos(nomes: string[]): Produto[] {
  return nomes.map((nome) => ({
    nome,
    mensagem: `Olá! Vim pelo site. Quero agendar ${nome}. Minha moto é: `,
  }));
}

const categorias: Categoria[] = [
  {
    id: "relacao",
    icone: "⚙️",
    titulo: "Kits Relação",
    mensagemGenerica: "Olá! Vim pelo site. Quero orçamento de Kit Relação para outro modelo.",
    produtos: itens("Kit Relação", ["CG 125/150 (Cofap)", "CG 160 (DID)", "Fazer 150 (DID)", "Factor 125 (Cofap)", "Bros 160 (DID)"]),
  },
  {
    id: "pneus",
    icone: "🛞",
    titulo: "Pneus",
    mensagemGenerica: "Olá! Vim pelo site. Quero orçamento de pneu para outro modelo.",
    produtos: itens("Pneu", ["Diant. 2.75-18 Pirelli", "Tras. 90/90-18 Pirelli", "Diant. 100/80-17 Diablo", "Tras. 130/70-17 Diablo"]),
  },
  {
    id: "oleos",
    icone: "🛢️",
    titulo: "Óleos",
    mensagemGenerica: "Olá! Vim pelo site. Quero orçamento de óleo para minha moto.",
    produtos: itens("Óleo", ["Mineral 20W50 (1L)", "Semissintético 10W40 (1L)", "Sintético 5W40 (1L)"]),
  },
  {
    id: "capacetes",
    icone: "🪖",
    titulo: "Capacetes",
    mensagemGenerica: "Olá! Vim pelo site. Quero ver outros modelos de capacete.",
    produtos: itens("Capacete", ["Pro Tork Liberty 3 (aberto)", "Pro Tork Evolution G8", "Pro Tork Attack (escamoteável)", "LS2 Rapid (esportivo)", "Norisk Stunt FF391"]),
  },
  {
    id: "baterias",
    icone: "🔋",
    titulo: "Baterias",
    mensagemGenerica: "Olá! Vim pelo site. Quero orçamento de bateria para minha moto.",
    produtos: itens("Bateria", ["5Ah Moura (CG/Fan/Titan)", "7Ah Moura (Fazer/Bros)"]),
  },
  {
    id: "revisao",
    icone: "🔍",
    titulo: "Revisão e Manutenção",
    mensagemGenerica: "Olá! Vim pelo site. Quero agendar um serviço na oficina.",
    produtos: servicos(["Revisão Geral Completa", "Troca de Óleo Motor", "Troca de Óleo + Filtro", "Troca de Relação (mão de obra)", "Regulagem de Motor", "Diagnóstico Elétrico", "Lavagem Premium"]),
  },
  {
    id: "aros",
    icone: "🛞",
    titulo: "Aros, Raios e Jantes",
    mensagemGenerica: "Olá! Vim pelo site. Preciso de orçamento para desempeno de jante / troca de aros e raios. Minha moto é: ",
  },
  {
    id: "freios",
    icone: "🛑",
    titulo: "Freios",
    mensagemGenerica: "Olá! Vim pelo site. Preciso de peça de freio. Minha moto é: ",
  },
  {
    id: "motor",
    icone: "🔧",
    titulo: "Peças de Motor",
    mensagemGenerica: "Olá! Vim pelo site. Preciso de peça de motor. Minha moto é: ",
  },
  {
    id: "eletrica",
    icone: "⚡",
    titulo: "Elétrica",
    mensagemGenerica: "Olá! Vim pelo site. Preciso de peça elétrica. Minha moto é: ",
  },
];

const cardClass = "bg-[#1A1A1A] border border-gray-800 hover:border-[#FF6A00]/50 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#FF6A00]/10";
const tituloClass = "font-[Oswald] text-sm md:text-base text-white font-semibold text-center group-hover:text-[#FF6A00] transition-colors leading-tight";

function CardCategoria({ cat }: { cat: Categoria }) {
  const [aberto, setAberto] = useState(false);

  if (!cat.produtos) {
    return (
      <a href={msg(cat.mensagemGenerica)} target="_blank" rel="noopener noreferrer" className={`${cardClass} p-5 flex flex-col items-center gap-3 hover:scale-[1.03] group`}>
        <span className="text-3xl">{cat.icone}</span>
        <span className={tituloClass}>{cat.titulo}</span>
        <span className="text-[10px] text-gray-500 uppercase tracking-wider">Consulte pelo WhatsApp</span>
      </a>
    );
  }

  return (
    <div className={`${cardClass} overflow-hidden`}>
      <button onClick={() => setAberto(!aberto)} className="w-full p-5 flex flex-col items-center gap-3 group">
        <span className="text-3xl">{cat.icone}</span>
        <span className={tituloClass}>{cat.titulo}</span>
        <svg className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${aberto ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {aberto && (
        <div className="px-4 pb-4 space-y-2 animate-slide-down">
          {cat.produtos.map((p) => (
            <a key={p.nome} href={msg(p.mensagem)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-2 bg-[#111] hover:bg-[#252525] border border-gray-800 hover:border-[#FF6A00]/30 rounded-lg px-3 py-2.5 transition-all duration-200 group/item">
              <span className="text-xs sm:text-sm text-gray-300 group-hover/item:text-white transition-colors">{p.nome}</span>
              <svg className="w-4 h-4 text-green-500 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2z" />
              </svg>
            </a>
          ))}
          <a href={msg(cat.mensagemGenerica)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center bg-[#FF6A00]/10 hover:bg-[#FF6A00]/20 border border-[#FF6A00]/30 rounded-lg px-3 py-2.5 transition-all duration-200">
            <span className="text-xs text-[#FF6A00] font-semibold">Outro modelo? Consulte aqui</span>
          </a>
        </div>
      )}
    </div>
  );
}

export default function Categorias() {
  return (
    <section id="categorias" className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="font-[Oswald] text-2xl md:text-4xl font-bold text-white mb-3">PEÇAS E SERVIÇOS</h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
            Escolha a categoria e fale direto pelo WhatsApp. Peça específica? A gente consulta na hora.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
          {categorias.map((cat) => (
            <CardCategoria key={cat.id} cat={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}
