"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { SALAO_CONFIG, type ItemGaleriaSalao } from "@/config/salao";

export function GaleriaSection() {
  const [itemSelecionado, setItemSelecionado] = useState<ItemGaleriaSalao | null>(null);

  return (
    <section id="galeria" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#9A7B4C]">
            Galeria Visual
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#2A2420] sm:text-5xl">
            Ambiente, luz natural e resultados que falam por si.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {SALAO_CONFIG.galeria.map((item, idx) => {
            const spanClass =
              idx === 0
                ? "col-span-2 aspect-[16/10] sm:aspect-[16/9]"
                : "col-span-1 aspect-[4/5]";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setItemSelecionado(item)}
                className={`group relative overflow-hidden rounded-2xl bg-[#EFE7DB] text-left focus:outline-none focus:ring-2 focus:ring-[#B59461] ${spanClass}`}
              >
                <Image
                  src={item.imagem}
                  alt={item.titulo}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A2420]/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-[#FAF7F2] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="block text-[10px] tracking-[0.18em] uppercase text-[#E6D7C1]">
                    {item.categoria}
                  </span>
                  <span className="font-serif text-lg font-medium">{item.titulo}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox minimalista */}
      {itemSelecionado && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1815]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={itemSelecionado.titulo}
          onClick={() => setItemSelecionado(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-[#FAF7F2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setItemSelecionado(null)}
              aria-label="Fechar imagem"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#2A2420]/80 text-[#FAF7F2] transition-colors hover:bg-[#2A2420]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[4/3] w-full bg-[#EFE7DB]">
              <Image
                src={itemSelecionado.imagem}
                alt={itemSelecionado.titulo}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#9A7B4C]">
                  {itemSelecionado.categoria}
                </p>
                <p className="font-serif text-xl text-[#2A2420]">{itemSelecionado.titulo}</p>
              </div>
              <button
                type="button"
                onClick={() => setItemSelecionado(null)}
                className="text-xs font-medium tracking-wider uppercase text-[#6B5E54] hover:text-[#2A2420]"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
