"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  MessageCircle,
  Instagram,
  MapPin,
  Clock,
  ArrowUpRight,
  Quote,
  Sparkles,
  ShoppingBag,
  Plus,
  Minus,
  Check,
} from "lucide-react";
import {
  type SegmentoConfig,
  gerarLinkWhatsAppSegmento,
} from "@/config/segmentos";

interface Props {
  config: SegmentoConfig;
}

export function SegmentoLanding({ config }: Props) {
  const [menuAberto, setMenuAberto] = useState(false);
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");
  const [fotoLightbox, setFotoLightbox] = useState<{
    titulo: string;
    categoria: string;
    imagem: string;
  } | null>(null);

  // Estado do cardápio montável (ativo quando config.tipoAcao === "pedido")
  const [sacola, setSacola] = useState<Record<string, number>>({});
  const [extrasSelecionados, setExtrasSelecionados] = useState<string[]>([]);
  const [observacaoPedido, setObservacaoPedido] = useState("");
  const [sacolaAberta, setSacolaAberta] = useState(false);

  const ehPedido = config.tipoAcao === "pedido";

  const alterarQtd = (id: string, delta: number) => {
    setSacola((prev) => {
      const atual = prev[id] || 0;
      const prox = Math.max(0, atual + delta);
      if (prox === 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: prox };
    });
  };

  const toggleExtra = (extra: string) => {
    setExtrasSelecionados((prev) =>
      prev.includes(extra) ? prev.filter((e) => e !== extra) : [...prev, extra]
    );
  };

  const itensNaSacola = config.catalogo.itens
    .filter((item) => (sacola[item.id] || 0) > 0)
    .map((item) => ({
      ...item,
      quantidade: sacola[item.id] || 0,
    }));

  const totalItens = itensNaSacola.reduce((acc, i) => acc + i.quantidade, 0);
  const totalCentavos = itensNaSacola.reduce(
    (acc, i) => acc + (i.precoCentavos || 0) * i.quantidade,
    0
  );

  const formatarReais = (centavos: number) =>
    (centavos / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  const gerarLinkPedidoCompleto = () => {
    const numero = config.contato.whatsappNumero.replace(/\D/g, "");
    const linhas = [
      `Olá! Gostaria de fazer o seguinte pedido na *${config.marca.nome}*:`,
      "",
      ...itensNaSacola.map(
        (i) =>
          `• ${i.quantidade}x ${i.nome} (${i.precoIlustrativo})`
      ),
    ];
    if (extrasSelecionados.length > 0) {
      linhas.push("", `*Acompanhamentos / Preferências:* ${extrasSelecionados.join(", ")}`);
    }
    if (observacaoPedido.trim()) {
      linhas.push("", `*Observações / Entrega:* ${observacaoPedido.trim()}`);
    }
    if (totalCentavos > 0) {
      linhas.push("", `*Total estimado:* ${formatarReais(totalCentavos)}`);
    }
    return `https://wa.me/${numero}?text=${encodeURIComponent(linhas.join("\n"))}`;
  };

  const { tema } = config;
  const whatsappGeral = gerarLinkWhatsAppSegmento(config);

  const categorias = [
    "Todos",
    ...Array.from(new Set(config.catalogo.itens.map((i) => i.categoria))),
  ];

  const itensFiltrados =
    categoriaAtiva === "Todos"
      ? config.catalogo.itens
      : config.catalogo.itens.filter((i) => i.categoria === categoriaAtiva);

  const navLinks = [
    { href: "#catalogo", label: config.tipoAcao === "pedido" ? "Cardápio" : "Serviços" },
    { href: "#sobre", label: "Sobre" },
    { href: "#galeria", label: "Galeria" },
    { href: "#contato", label: "Contato" },
  ];

  return (
    <div
      id="inicio"
      style={{ backgroundColor: tema.bg, color: tema.text }}
      className="min-h-screen"
    >
      {/* Faixa demonstrativa */}
      {config.modoDemonstracao && (
        <div
          style={{ backgroundColor: tema.darkSectionBg, color: tema.darkSectionText }}
          className="px-4 py-2 text-center text-[11px] tracking-wide opacity-95"
        >
          Demonstração ilustrativa ({config.marca.nome}) — nomes, valores, depoimentos e contatos são fictícios e personalizáveis.{" "}
          <Link href="/" className="underline opacity-85 hover:opacity-100">
            Ver todas as vitrines
          </Link>
        </div>
      )}

      {/* Navbar */}
      <header
        style={{
          backgroundColor: tema.bg,
          borderColor: tema.border,
        }}
        className="sticky top-0 z-40 border-b backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#inicio" className="inline-flex items-center gap-3">
            <span
              style={{ borderColor: tema.accent, color: tema.accent }}
              className="flex h-9 w-9 items-center justify-center rounded-full border font-serif text-sm font-semibold tracking-wider"
            >
              {config.marca.monograma}
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-medium tracking-[0.14em] uppercase">
                {config.marca.nome}
              </span>
              <span
                style={{ color: tema.textMuted }}
                className="mt-1 text-[10px] tracking-[0.2em] uppercase"
              >
                {config.marca.subtitulo}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                style={{ color: tema.textMuted }}
                className="text-sm font-medium transition-opacity hover:opacity-75"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href={whatsappGeral}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {config.tipoAcao === "pedido" ? "Pedir" : "Agendar"}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuAberto((v) => !v)}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            style={{ borderColor: tema.border }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border md:hidden"
          >
            {menuAberto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuAberto && (
          <div
            style={{ backgroundColor: tema.bg, borderColor: tema.border }}
            className="border-t px-6 pb-6 pt-4 md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuAberto(false)}
                  className="rounded-xl px-3 py-3 text-base font-medium"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <a
              href={whatsappGeral}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuAberto(false)}
              style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase"
            >
              <MessageCircle className="h-4 w-4" />
              {config.hero.ctaPrincipal}
            </a>
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <section style={{ borderColor: tema.border }} className="border-b">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
            <div className="lg:col-span-6">
              <p
                style={{
                  backgroundColor: tema.surface,
                  borderColor: tema.border,
                  color: tema.accent,
                }}
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {config.hero.eyebrow}
              </p>

              <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                {config.hero.titulo}
              </h1>

              <p
                style={{ color: tema.textMuted }}
                className="mt-6 max-w-lg text-base leading-relaxed sm:text-lg"
              >
                {config.hero.subtitulo}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={whatsappGeral}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  {config.hero.ctaPrincipal}
                </a>
                <a
                  href="#catalogo"
                  style={{ borderColor: tema.border }}
                  className="inline-flex items-center justify-center rounded-full border px-7 py-4 text-xs font-medium tracking-[0.14em] uppercase transition-opacity hover:opacity-80"
                >
                  {config.hero.ctaSecundario}
                </a>
              </div>

              <div
                style={{ borderColor: tema.border }}
                className="mt-10 grid grid-cols-3 gap-4 border-t pt-6"
              >
                {config.hero.destaques.map((d) => (
                  <div key={d.titulo}>
                    <span className="font-serif text-xl font-medium sm:text-2xl">
                      {d.titulo}
                    </span>
                    <span
                      style={{ color: tema.textMuted }}
                      className="mt-0.5 block text-xs"
                    >
                      {d.subtitulo}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                style={{ backgroundColor: tema.surface }}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] shadow-xl sm:aspect-[16/11] lg:aspect-[5/4]"
              >
                <Image
                  src={config.hero.imagem}
                  alt={config.marca.nome}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CATÁLOGO / SERVIÇOS */}
        <section id="catalogo" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p
                  style={{ color: tema.accent }}
                  className="text-xs font-medium tracking-[0.22em] uppercase"
                >
                  {config.catalogo.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-tight sm:text-5xl">
                  {config.catalogo.titulo}
                </h2>
              </div>
              <p style={{ color: tema.textMuted }} className="max-w-sm text-sm leading-relaxed">
                {config.catalogo.subtitulo}
                <span style={{ color: tema.accent }} className="mt-1 block text-xs">
                  * Valores meramente ilustrativos para demonstração.
                </span>
              </p>
            </div>

            <div className="mt-10 flex gap-2 overflow-x-auto pb-2">
              {categorias.map((cat) => {
                const ativo = categoriaAtiva === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoriaAtiva(cat)}
                    style={
                      ativo
                        ? { backgroundColor: tema.ctaBg, color: tema.ctaText }
                        : { borderColor: tema.border, color: tema.textMuted }
                    }
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all ${
                      ativo ? "" : "border"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {itensFiltrados.map((item) => {
                const linkWa = gerarLinkWhatsAppSegmento(config, item.nome);
                return (
                  <article
                    key={item.id}
                    style={{
                      backgroundColor: tema.card,
                      borderColor: tema.border,
                    }}
                    className="group flex flex-col overflow-hidden rounded-2xl border transition-shadow hover:shadow-lg"
                  >
                    <div
                      style={{ backgroundColor: tema.surface }}
                      className="relative aspect-[4/5] w-full overflow-hidden"
                    >
                      <Image
                        src={item.imagem}
                        alt={item.nome}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <span
                        style={{ color: tema.accent }}
                        className="text-[10px] font-semibold tracking-[0.16em] uppercase"
                      >
                        {item.categoria}
                      </span>
                      <h3 className="mt-1.5 font-serif text-xl font-medium leading-snug">
                        {item.nome}
                      </h3>
                      <p
                        style={{ color: tema.textMuted }}
                        className="mt-2 flex-1 text-sm leading-relaxed"
                      >
                        {item.descricao}
                      </p>

                      <div
                        style={{ borderColor: tema.border }}
                        className="mt-5 flex items-center justify-between border-t pt-4"
                      >
                        <div>
                          <span
                            style={{ color: tema.textMuted }}
                            className="block text-[10px] tracking-[0.14em] uppercase"
                          >
                            Valor ilustrativo
                          </span>
                          <span className="text-sm font-semibold">
                            {item.precoIlustrativo}
                          </span>
                        </div>
                        <span
                          style={{ color: tema.textMuted }}
                          className="inline-flex items-center gap-1 text-xs"
                        >
                          <Clock className="h-3.5 w-3.5" style={{ color: tema.accent }} />
                          {item.detalhe}
                        </span>
                      </div>

                      {ehPedido ? (
                        (sacola[item.id] || 0) > 0 ? (
                          <div
                            style={{ borderColor: tema.accent }}
                            className="mt-4 flex items-center justify-between rounded-full border px-2 py-1.5"
                          >
                            <button
                              type="button"
                              onClick={() => alterarQtd(item.id, -1)}
                              aria-label={`Remover ${item.nome}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full transition-opacity hover:opacity-75"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="text-xs font-semibold">
                              {sacola[item.id]} no pedido
                            </span>
                            <button
                              type="button"
                              onClick={() => alterarQtd(item.id, 1)}
                              aria-label={`Adicionar mais ${item.nome}`}
                              style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => alterarQtd(item.id, 1)}
                            style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
                            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase transition-opacity hover:opacity-90"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Adicionar ao pedido
                          </button>
                        )
                      ) : (
                        <a
                          href={linkWa}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            borderColor: tema.accent,
                            color: tema.dark ? tema.text : tema.text,
                          }}
                          className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase transition-opacity hover:opacity-80"
                        >
                          {config.catalogo.labelBotaoItem}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section
          id="sobre"
          style={{ backgroundColor: tema.surface }}
          className="scroll-mt-20 py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem]">
                <Image
                  src={config.sobre.imagem}
                  alt={config.marca.nome}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-7">
              <p
                style={{ color: tema.accent }}
                className="text-xs font-medium tracking-[0.22em] uppercase"
              >
                {config.sobre.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight sm:text-5xl">
                {config.sobre.titulo}
              </h2>
              <div
                style={{ color: tema.textMuted }}
                className="mt-6 space-y-4 text-base leading-relaxed"
              >
                {config.sobre.paragrafos.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {config.sobre.diferenciais.map((dif) => (
                  <div
                    key={dif.titulo}
                    style={{ backgroundColor: tema.card, borderColor: tema.border }}
                    className="rounded-2xl border p-5"
                  >
                    <h3 className="font-serif text-lg font-medium">{dif.titulo}</h3>
                    <p
                      style={{ color: tema.textMuted }}
                      className="mt-1.5 text-xs leading-relaxed"
                    >
                      {dif.descricao}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* GALERIA */}
        <section id="galeria" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p
              style={{ color: tema.accent }}
              className="text-xs font-medium tracking-[0.22em] uppercase"
            >
              Galeria
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium sm:text-5xl">
              Um pouco do nosso dia a dia.
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {config.galeria.map((item) => (
                <button
                  key={item.titulo}
                  type="button"
                  onClick={() => setFotoLightbox(item)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl text-left"
                >
                  <Image
                    src={item.imagem}
                    alt={item.titulo}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <span className="block text-[10px] tracking-[0.18em] uppercase opacity-80">
                      {item.categoria}
                    </span>
                    <span className="font-serif text-lg">{item.titulo}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* DEPOIMENTOS ILUSTRATIVOS */}
        <section
          style={{ borderColor: tema.border }}
          className="border-t py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p
                  style={{ color: tema.accent }}
                  className="text-xs font-medium tracking-[0.22em] uppercase"
                >
                  Avaliações
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium sm:text-5xl">
                  Experiência de quem nos visita.
                </h2>
              </div>
              <p style={{ color: tema.textMuted }} className="text-xs">
                * Depoimentos ilustrativos de demonstração.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {config.depoimentos.map((dep) => (
                <figure
                  key={dep.id}
                  style={{ backgroundColor: tema.card, borderColor: tema.border }}
                  className="flex flex-col justify-between rounded-2xl border p-7"
                >
                  <div>
                    <Quote className="h-6 w-6" style={{ color: tema.accent }} />
                    <blockquote
                      style={{ color: tema.textMuted }}
                      className="mt-4 text-sm leading-relaxed"
                    >
                      &ldquo;{dep.texto}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption
                    style={{ borderColor: tema.border }}
                    className="mt-6 border-t pt-4"
                  >
                    <span className="block font-serif text-lg font-medium">{dep.nome}</span>
                    <span style={{ color: tema.textMuted }} className="text-xs">
                      {dep.referencia}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CONTATO & LOCALIZAÇÃO */}
        <section
          id="contato"
          style={{ backgroundColor: tema.darkSectionBg, color: tema.darkSectionText }}
          className="scroll-mt-20 py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p
                style={{ color: tema.accent }}
                className="text-xs font-medium tracking-[0.22em] uppercase"
              >
                Contato & Localização
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium sm:text-5xl">
                Fale com a {config.marca.nome}.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed opacity-80">
                Clique abaixo para falar direto no WhatsApp ou acesse nosso Instagram.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappGeral}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: tema.accent, color: tema.accentContrast }}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  {config.hero.ctaPrincipal}
                </a>
                <a
                  href={config.contato.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-xs font-medium tracking-[0.14em] uppercase transition-colors hover:border-white"
                >
                  <Instagram className="h-4 w-4" />
                  {config.contato.instagramHandle}
                </a>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
              <a
                href={config.contato.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-white/15 bg-white/5 p-6 transition-colors hover:border-white/40"
              >
                <div className="flex items-center justify-between">
                  <MapPin className="h-5 w-5" style={{ color: tema.accent }} />
                  <ArrowUpRight className="h-4 w-4 opacity-70" />
                </div>
                <h3 className="mt-4 font-serif text-xl">Endereço</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-80">
                  {config.contato.enderecoLinha1}
                  <br />
                  {config.contato.enderecoLinha2}
                  <br />
                  <span className="text-xs opacity-70">{config.contato.cep}</span>
                </p>
                <span
                  style={{ color: tema.accent }}
                  className="mt-4 inline-block text-xs font-medium tracking-wider uppercase"
                >
                  Abrir no Google Maps
                </span>
              </a>

              <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <Clock className="h-5 w-5" style={{ color: tema.accent }} />
                <h3 className="mt-4 font-serif text-xl">Horários</h3>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {config.horarios.map((h) => (
                    <li
                      key={h.dias}
                      className="flex flex-col border-b border-white/10 pb-2 last:border-0 last:pb-0"
                    >
                      <span className="text-xs opacity-70">{h.dias}</span>
                      <span className="font-medium">{h.horario}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer
        style={{ backgroundColor: tema.darkSectionBg, color: tema.darkSectionText }}
        className="border-t border-white/10 py-10"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 text-xs opacity-75 sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {config.marca.nome} — Demonstração ilustrativa.
          </p>
          <p>WhatsApp: {config.contato.whatsappExibicao}</p>
        </div>
      </footer>

      {/* Barra flutuante do Cardápio Montável (quando há itens na sacola) */}
      {ehPedido && totalItens > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-xl">
          <button
            type="button"
            onClick={() => setSacolaAberta(true)}
            style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
            className="flex w-full items-center justify-between rounded-2xl px-5 py-4 shadow-2xl transition-transform hover:scale-[1.01]"
          >
            <span className="flex items-center gap-3 text-left">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/20">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider">
                  {totalItens} {totalItens === 1 ? "item" : "itens"} no pedido
                </span>
                <span className="block text-xs opacity-90">
                  Total estimado: {formatarReais(totalCentavos)}
                </span>
              </span>
            </span>
            <span className="rounded-full bg-black/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider">
              Finalizar pedido
            </span>
          </button>
        </div>
      )}

      {/* Modal de Revisão e Envio do Pedido Montado */}
      {ehPedido && sacolaAberta && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setSacolaAberta(false)}
        >
          <div
            style={{ backgroundColor: tema.bg, color: tema.text, borderColor: tema.border }}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border p-6 shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: tema.border }}>
              <div>
                <h3 className="font-serif text-2xl font-medium">Seu Pedido</h3>
                <p style={{ color: tema.textMuted }} className="text-xs">
                  Revise os itens e envie pronto pelo WhatsApp
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSacolaAberta(false)}
                aria-label="Fechar sacola"
                style={{ borderColor: tema.border }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {itensNaSacola.map((item) => (
                <div
                  key={item.id}
                  style={{ backgroundColor: tema.card, borderColor: tema.border }}
                  className="flex items-center justify-between gap-3 rounded-xl border p-3.5"
                >
                  <div>
                    <p className="text-sm font-medium">{item.nome}</p>
                    <p style={{ color: tema.textMuted }} className="text-xs">
                      {item.precoIlustrativo} cada
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => alterarQtd(item.id, -1)}
                      style={{ borderColor: tema.border }}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-semibold">
                      {item.quantidade}
                    </span>
                    <button
                      type="button"
                      onClick={() => alterarQtd(item.id, 1)}
                      style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {config.opcoesExtrasPedido && config.opcoesExtrasPedido.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: tema.accent }}>
                  Acompanhamentos / Preferências
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {config.opcoesExtrasPedido.map((extra) => {
                    const marcado = extrasSelecionados.includes(extra);
                    return (
                      <button
                        key={extra}
                        type="button"
                        onClick={() => toggleExtra(extra)}
                        style={
                          marcado
                            ? { backgroundColor: tema.ctaBg, color: tema.ctaText, borderColor: tema.ctaBg }
                            : { borderColor: tema.border, color: tema.textMuted }
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
                      >
                        {marcado && <Check className="h-3 w-3" />}
                        {extra}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-5">
              <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: tema.accent }}>
                Observações ou endereço (opcional)
              </label>
              <textarea
                rows={2}
                value={observacaoPedido}
                onChange={(e) => setObservacaoPedido(e.target.value)}
                placeholder="Ex.: Entregar na Rua Exemplo, 123 — pagamento no Pix"
                style={{
                  backgroundColor: tema.card,
                  borderColor: tema.border,
                  color: tema.text,
                }}
                className="mt-2 w-full rounded-xl border p-3 text-xs focus:outline-none"
              />
            </div>

            <div
              style={{ borderColor: tema.border }}
              className="mt-5 flex items-center justify-between border-t pt-4"
            >
              <span style={{ color: tema.textMuted }} className="text-xs uppercase tracking-wider">
                Total estimado
              </span>
              <span className="font-serif text-2xl font-medium">
                {formatarReais(totalCentavos)}
              </span>
            </div>

            <a
              href={gerarLinkPedidoCompleto()}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              Enviar pedido pronto pelo WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* Botão flutuante WhatsApp (oculta quando a barra da sacola está visível) */}
      {!(ehPedido && totalItens > 0) && (
        <a
          href={whatsappGeral}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar pelo WhatsApp"
          style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold tracking-wider uppercase shadow-xl transition-transform hover:scale-105"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      )}

      {/* Lightbox */}
      {fotoLightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setFotoLightbox(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-[#1A1A1A] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setFotoLightbox(null)}
              aria-label="Fechar"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={fotoLightbox.imagem}
                alt={fotoLightbox.titulo}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />
            </div>
            <div className="px-6 py-4">
              <p className="text-xs uppercase tracking-widest opacity-70">
                {fotoLightbox.categoria}
              </p>
              <p className="font-serif text-xl">{fotoLightbox.titulo}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
