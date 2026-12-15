"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Clock, ArrowUpRight } from "lucide-react";
import { SALAO_CONFIG, gerarLinkWhatsAppSalao } from "@/config/salao";

const CATEGORIAS = [
  "Todos",
  "Cabelos",
  "Coloração & Mechas",
  "Tratamentos",
  "Penteados & Eventos",
  "Mãos & Pés",
] as const;

export function ServicosSection() {
  const [categoriaAtiva, setCategoriaAtiva] = useState<string>("Todos");

  const servicosFiltrados =
    categoriaAtiva === "Todos"
      ? SALAO_CONFIG.servicos
      : SALAO_CONFIG.servicos.filter((s) => s.categoria === categoriaAtiva);

  return (
    <section id="servicos" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#9A7B4C]">
              Menu de Serviços
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#2A2420] sm:text-5xl">
              Cuidados sob medida para realçar sua beleza natural.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#6B5E54]">
            Escolha o procedimento desejado e solicite seu horário diretamente pelo WhatsApp.
            {SALAO_CONFIG.modoDemonstracao && (
              <span className="mt-1 block text-xs text-[#9A7B4C]">
                * Valores meramente ilustrativos para demonstração.
              </span>
            )}
          </p>
        </div>

        {/* Filtros por categoria */}
        <div
          className="mt-10 flex gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Filtrar serviços por categoria"
        >
          {CATEGORIAS.map((cat) => {
            const ativo = categoriaAtiva === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={ativo}
                onClick={() => setCategoriaAtiva(cat)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all ${
                  ativo
                    ? "bg-[#2A2420] text-[#FAF7F2]"
                    : "border border-[#E2D6C5] bg-transparent text-[#5A4E45] hover:border-[#B59461] hover:text-[#2A2420]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grade de Serviços */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicosFiltrados.map((servico) => {
            const linkAgendamento = gerarLinkWhatsAppSalao(servico.nome);
            return (
              <article
                key={servico.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8DEC9]/80 bg-white/75 transition-all duration-300 hover:border-[#CBB38E] hover:shadow-[0_14px_40px_rgba(42,36,32,0.06)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFE7DB]">
                  <Image
                    src={servico.imagem}
                    alt={servico.nome}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#FAF7F2]/90 px-3 py-1 text-[10px] font-medium tracking-[0.14em] uppercase text-[#5A4E45] backdrop-blur-sm">
                    {servico.categoria}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-xl font-medium leading-snug text-[#2A2420]">
                      {servico.nome}
                    </h3>
                  </div>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#6B5E54]">
                    {servico.descricao}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#EFE7DB] pt-4">
                    <div>
                      <span className="block text-[10px] tracking-[0.14em] uppercase text-[#8E7F72]">
                        Valor ilustrativo
                      </span>
                      <span className="text-sm font-semibold text-[#2A2420]">
                        {servico.precoIlustrativo}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs text-[#7D6E62]">
                      <Clock className="h-3.5 w-3.5 text-[#B59461]" />
                      {servico.duracao}
                    </span>
                  </div>

                  <a
                    href={linkAgendamento}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#2A2420] px-4 py-2.5 text-xs font-medium tracking-[0.1em] uppercase text-[#2A2420] transition-colors hover:bg-[#2A2420] hover:text-[#FAF7F2]"
                  >
                    Solicitar agendamento
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
