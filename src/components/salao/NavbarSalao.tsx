"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { LogoMaisonLumiere } from "./LogoMaisonLumiere";
import { gerarLinkWhatsAppSalao } from "@/config/salao";

const NAV_LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "O Atelier" },
  { href: "#equipe", label: "Equipe" },
  { href: "#galeria", label: "Galeria" },
  { href: "#contato", label: "Contato" },
];

export function NavbarSalao() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappUrl = gerarLinkWhatsAppSalao();

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E5DACB]/80 shadow-[0_4px_24px_rgba(42,36,32,0.04)]"
          : "bg-[#FAF7F2]/90 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#inicio" aria-label="Ir para o início">
          <LogoMaisonLumiere compact />
        </a>

        {/* Navegação Desktop */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-[#5A4E45] transition-colors hover:text-[#2A2420]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Desktop */}
        <div className="hidden md:block">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#2A2420] px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF7F2] transition-all hover:bg-[#3F3630]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#D6BC92]" />
            Agendar
          </a>
        </div>

        {/* Botão Menu Mobile */}
        <button
          type="button"
          onClick={() => setMenuAberto((prev) => !prev)}
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D6C5] text-[#2A2420] transition-colors hover:bg-[#F2EBE1] md:hidden"
        >
          {menuAberto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {menuAberto && (
        <div className="border-t border-[#E5DACB] bg-[#FAF7F2] px-6 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navegação mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuAberto(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-[#2A2420] transition-colors hover:bg-[#F2EBE1]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuAberto(false)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#2A2420] px-5 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF7F2]"
          >
            <MessageCircle className="h-4 w-4 text-[#D6BC92]" />
            Agendar pelo WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
