"use client";
import { useState } from "react";

const WHATSAPP = "https://wa.me/5571997130121";

function msg(text: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

interface Produto {
  nome: string;
  preco: string;
  mensagem: string;
}

interface Categoria {
  id: string;
  icone: string;
  titulo: string;
  tipo: "catalogo" | "consulta";
  produtos?: Produto[];
  mensagemGenerica: string;
}

const categorias: Categoria[] = [
  {
    id: "relacao",
    icone: "⚙️",
    titulo: "Kits Relação",
    tipo: "catalogo",
    mensagemGenerica: "Olá! Vim pelo site. Quero orçamento de Kit Relação para outro modelo.",
    produtos: [
      { nome: "CG 125/150 (Cofap)", preco: "R$ 89,90", mensagem: "Olá! Vi no site o Kit Relação CG 125/150 Cofap por R$ 89,90. Quero comprar!" },
      { nome: "CG 160 (DID)", preco: "R$ 119,90", mensagem: "Olá! Vi no site o Kit Relação CG 160 DID por R$ 119,90. Quero comprar!" },
      { nome: "Fazer 150 (DID)", preco: "R$ 109,90", mensagem: "Olá! Vi no site o Kit Relação Fazer 150 DID por R$ 109,90. Quero comprar!" },
      { nome: "Factor 125 (Cofap)", preco: "R$ 85,90", mensagem: "Olá! Vi no site o Kit Relação Factor 125 Cofap por R$ 85,90. Quero comprar!" },
      { nome: "Bros 160 (DID)", preco: "R$ 129,90", mensagem: "Olá! Vi no site o Kit Relação Bros 160 DID por R$ 129,90. Quero comprar!" },
    ],
  },
  {
    id: "pneus",
    icone: "🛞",
    titulo: "Pneus",
    tipo: "catalogo",
    mensagemGenerica: "Olá! Vim pelo site. Quero orçamento de pneu para outro modelo.",
    produtos: [
      { nome: "Diant. 2.75-18 Pirelli", preco: "R$ 189,90", mensagem: "Olá! Vi no site o Pneu Dianteiro 2.75-18 Pirelli por R$ 189,90. Quero comprar!" },
      { nome: "Tras. 90/90-18 Pirelli", preco: "R$ 219,90", mensagem: "Olá! Vi no site o Pneu Traseiro 90/90-18 Pirelli por R$ 219,90. Quero comprar!" },
      { nome: "Diant. 100/80-17 Diablo", preco: "R$ 320,00", mensagem: "Olá! Vi no site o Pneu Dianteiro 100/80-17 Pirelli Diablo por R$ 320,00. Quero comprar!" },
      { nome: "Tras. 130/70-17 Diablo", preco: "R$ 390,00", mensagem: "Olá! Vi no site o Pneu Traseiro 130/70-17 Pirelli Diablo por R$ 390,00. Quero comprar!" },
    ],
  },
  {
    id: "oleos",
    icone: "🛢️",
    titulo: "Óleos",
    tipo: "catalogo",
    mensagemGenerica: "Olá! Vim pelo site. Quero orçamento de óleo para minha moto.",
    produtos: [
      { nome: "Mineral 20W50 (1L)", preco: "R$ 28,90", mensagem: "Olá! Vi no site o Óleo Mineral 20W50 por R$ 28,90. Quero comprar!" },
      { nome: "Semissintético 10W40 (1L)", preco: "R$ 42,90", mensagem: "Olá! Vi no site o Óleo Semissintético 10W40 por R$ 42,90. Quero comprar!" },
      { nome: "Sintético 5W40 (1L)", preco: "R$ 69,90", mensagem: "Olá! Vi no site o Óleo Sintético 5W40 por R$ 69,90. Quero comprar!" },
    ],
  },
  {
    id: "capacetes",
    icone: "🪖",
    titulo: "Capacetes",
    tipo: "catalogo",
    mensagemGenerica: "Olá! Vim pelo site. Quero ver outros modelos de capacete.",
    produtos: [
      { nome: "Pro Tork Liberty 3 (aberto)", preco: "R$ 129,90", mensagem: "Olá! Vi no site o Capacete Pro Tork Liberty 3 por R$ 129,90. Quero comprar!" },
      { nome: "Pro Tork Evolution G8", preco: "R$ 189,90", mensagem: "Olá! Vi no site o Capacete Pro Tork Evolution G8 por R$ 189,90. Quero comprar!" },
      { nome: "Pro Tork Attack (escamoteável)", preco: "R$ 279,90", mensagem: "Olá! Vi no site o Capacete Pro Tork Attack por R$ 279,90. Quero comprar!" },
      { nome: "LS2 Rapid (esportivo)", preco: "R$ 590,00", mensagem: "Olá! Vi no site o Capacete LS2 Rapid por R$ 590,00. Quero comprar!" },
      { nome: "Norisk Stunt FF391", preco: "R$ 349,90", mensagem: "Olá! Vi no site o Capacete Norisk FF391 por R$ 349,90. Quero comprar!" },
    ],
  },
  {
    id: "baterias",
    icone: "🔋",
    titulo: "Baterias",
    tipo: "catalogo",
    mensagemGenerica: "Olá! Vim pelo site. Quero orçamento de bateria para minha moto.",
    produtos: [
      { nome: "5Ah Moura (CG/Fan/Titan)", preco: "R$ 119,90", mensagem: "Olá! Vi no site a Bateria 5Ah Moura por R$ 119,90. Quero comprar!" },
      { nome: "7Ah Moura (Fazer/Bros)", preco: "R$ 149,90", mensagem: "Olá! Vi no site a Bateria 7Ah Moura por R$ 149,90. Quero comprar!" },
    ],
  },
  {
    id: "revisao",
    icone: "🔍",
    titulo: "Revisão e Manutenção",
    tipo: "catalogo",
    mensagemGenerica: "Olá! Vim pelo site. Quero agendar um serviço na oficina.",
    produtos: [
      { nome: "Revisão Geral Completa", preco: "R$ 150", mensagem: "Olá! Vim pelo site. Quero agendar uma Revisão Geral Completa (R$ 150). Minha moto é: " },
      { nome: "Troca de Óleo Motor", preco: "R$ 50", mensagem: "Olá! Vim pelo site. Quero agendar Troca de Óleo (R$ 50). Minha moto é: " },
      { nome: "Troca de Óleo + Filtro", preco: "R$ 75", mensagem: "Olá! Vim pelo site. Quero agendar Troca de Óleo + Filtro (R$ 75). Minha moto é: " },
      { nome: "Troca de Relação (mão de obra)", preco: "R$ 80", mensagem: "Olá! Vim pelo site. Quero agendar Troca de Relação (R$ 80). Minha moto é: " },
      { nome: "Regulagem de Motor", preco: "R$ 100", mensagem: "Olá! Vim pelo site. Quero agendar Regulagem de Motor (R$ 100). Minha moto é: " },
      { nome: "Diagnóstico Elétrico", preco: "R$ 60", mensagem: "Olá! Vim pelo site. Quero agendar Diagnóstico Elétrico (R$ 60). Minha moto é: " },
      { nome: "Lavagem Premium", preco: "R$ 40", mensagem: "Olá! Vim pelo site. Quero agendar Lavagem Premium (R$ 40). Minha moto é: " },
    ],
  },
  {
    id: "aros",
    icone: "🛞",
    titulo: "Aros, Raios e Jantes",
    tipo: "consulta",
    mensagemGenerica: "Olá! Vim pelo site. Preciso de orçamento para desempeno de jante / troca de aros e raios. Minha moto é: ",
  },
  {
    id: "freios",
    icone: "🛑",
    titulo: "Freios",
    tipo: "consulta",
    mensagemGenerica: "Olá! Vim pelo site. Preciso de peça de freio. Minha moto é: ",
  },
  {
    id: "motor",
    icone: "🔧",
    titulo: "Peças de Motor",
    tipo: "consulta",
    mensagemGenerica: "Olá! Vim pelo site. Preciso de peça de motor. Minha moto é: ",
  },
  {
    id: "eletrica",
    icone: "⚡",
    titulo: "Elétrica",
    tipo: "consulta",
    mensagemGenerica: "Olá! Vim pelo site. Preciso de peça elétrica. Minha moto é: ",
  },
];

function CardCategoria({ cat }: { cat: Categoria }) {
  const [aberto, setAberto] = useState(false);

  if (cat.tipo === "consulta") {
    return (
      <a
        href={msg(cat.mensagemGenerica)}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#1A1A1A] border border-gray-800 hover:border-[#FF6A00]/50 rounded-xl p-5 flex flex-col items-center gap-3 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-[#FF6A00]/10 group"
      >
        <span className="text-3xl">{cat.icone}</span>
        <span className="font-[Oswald] text-sm md:text-base text-white font-semibold text-center group-hover:text-[#FF6A00] transition-colors leading-tight">
          {cat.titulo}
        </span>
        <span className="text-[10px] text-gray-500 uppercase tracking-wider">
          Consulte pelo WhatsApp
        </span>
      </a>
    );
  }

  return (
    <div className="bg-[#1A1A1A] border border-gray-800 hover:border-[#FF6A00]/50 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[#FF6A00]/10">
      <button
        onClick={() => setAberto(!aberto)}
        className="w-full p-5 flex flex-col items-center gap-3 group"
      >
        <span className="text-3xl">{cat.icone}</span>
        <span className="font-[Oswald] text-sm md:text-base text-white font-semibold text-center group-hover:text-[#FF6A00] transition-colors leading-tight">
          {cat.titulo}
        </span>
        <svg
          className="w-5 h-5 text-gray-500 transition-transform duration-300 ${
            aberto ? "rotate-180" : ""
          }"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {aberto && (
        <div className="px-4 pb-4 space-y-2 animate-slide-down">
          {cat.produtos?.map((p, i) => (
            <a
              key={i}
              href={msg(p.mensagem)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 bg-[#111] hover:bg-[#252525] border border-gray-800 hover:border-[#FF6A00]/30 rounded-lg px-3 py-2.5 transition-all duration-200 group/item"
            >
              <span className="text-xs sm:text-sm text-gray-300 group-hover/item:text-white transition-colors">
                {p.nome}
              </span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs sm:text-sm font-bold text-[#FF6A00]">{p.preco}</span>
                <svg className="w-4 h-4 text-green-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2z" />
                </svg>
              </div>
            </a>
          ))}

          <a
            href={msg(cat.mensagemGenerica)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#FF6A00]/10 hover:bg-[#FF6A00]/20 border border-[#FF6A00]/30 rounded-lg px-3 py-2.5 transition-all duration-200"
          >
            <span className="text-xs text-[#FF6A00] font-semibold">
              Outro modelo? Consulte aqui
            </span>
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
          <h2 className="font-[Oswald] text-2xl md:text-4xl font-bold text-white mb-3">
            PEÇAS E SERVIÇOS
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
            Escolha a categoria, veja preços e agende direto pelo WhatsApp.
            Peça específica? A gente consulta na hora.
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