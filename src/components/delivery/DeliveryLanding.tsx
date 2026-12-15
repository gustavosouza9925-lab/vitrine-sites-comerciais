"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  X,
  Check,
  MapPin,
  Clock,
  Instagram,
  MessageCircle,
  Sparkles,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";
import {
  type DeliveryConfig,
  type ProdutoDelivery,
  type TamanhoProduto,
  type OpcaoComPreco,
  formatarCentavos,
} from "@/config/delivery";

interface ItemCarrinho {
  uid: string;
  produtoId: string;
  nome: string;
  tamanho?: string;
  sabores?: string[];
  base?: string;
  borda?: string;
  complementos?: string[];
  adicionais?: string[];
  observacao?: string;
  quantidade: number;
  precoUnitarioCentavos: number;
}

interface Props {
  config: DeliveryConfig;
}

export function DeliveryLanding({ config }: Props) {
  const { tema } = config;
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);

  // Modal de montagem de produto
  const [produtoMontando, setProdutoMontando] = useState<ProdutoDelivery | null>(null);
  const [tamanhoSel, setTamanhoSel] = useState<TamanhoProduto | null>(null);
  const [saboresSel, setSaboresSel] = useState<string[]>([]);
  const [baseSel, setBaseSel] = useState<string>("");
  const [bordaSel, setBordaSel] = useState<OpcaoComPreco | null>(null);
  const [complementosSel, setComplementosSel] = useState<string[]>([]);
  const [adicionaisSel, setAdicionaisSel] = useState<OpcaoComPreco[]>([]);
  const [obsItem, setObsItem] = useState("");
  const [qtdItem, setQtdItem] = useState(1);
  const [erroMontagem, setErroMontagem] = useState("");

  // Modal de Checkout / Carrinho
  const [checkoutAberto, setCheckoutAberto] = useState(false);
  const [nomeCliente, setNomeCliente] = useState("");
  const [recebimento, setRecebimento] = useState<"entrega" | "retirada">("entrega");
  const [endereco, setEndereco] = useState("");
  const [numero, setNumero] = useState("");
  const [bairro, setBairro] = useState("");
  const [complemento, setComplemento] = useState("");
  const [referencia, setReferencia] = useState("");
  const [pagamento, setPagamento] = useState<"Pix" | "Cartão" | "Dinheiro">("Pix");
  const [precisaTroco, setPrecisaTroco] = useState<"nao" | "sim">("nao");
  const [trocoPara, setTrocoPara] = useState("");
  const [obsGerais, setObsGerais] = useState("");
  const [erroCheckout, setErroCheckout] = useState("");

  const categorias = [
    "Todos",
    ...Array.from(new Set(config.produtos.map((p) => p.categoria))),
  ];

  const produtosFiltrados =
    categoriaAtiva === "Todos"
      ? config.produtos
      : config.produtos.filter((p) => p.categoria === categoriaAtiva);

  const abrirMontagem = (produto: ProdutoDelivery) => {
    setProdutoMontando(produto);
    setTamanhoSel(produto.tamanhos?.[0] ?? null);
    setSaboresSel([]);
    setBaseSel(produto.basesDisponiveis?.[0] ?? "");
    setBordaSel(produto.bordasDisponiveis?.[0] ?? null);
    setComplementosSel([]);
    setAdicionaisSel([]);
    setObsItem("");
    setQtdItem(1);
    setErroMontagem("");
  };

  const adicionarSimples = (produto: ProdutoDelivery, variante?: OpcaoComPreco) => {
    const chaveId = variante ? `${produto.id}::${variante.id}` : produto.id;
    const nomeFinal = variante ? `${produto.nome} (${variante.nome})` : produto.nome;
    const precoFinal = variante ? variante.precoCentavos : produto.precoCentavos || 0;

    setCarrinho((prev) => {
      const existente = prev.find((i) => i.produtoId === chaveId && !i.tamanho);
      if (existente) {
        return prev.map((i) =>
          i.uid === existente.uid ? { ...i, quantidade: i.quantidade + 1 } : i
        );
      }
      return [
        ...prev,
        {
          uid: `${chaveId}-${Date.now()}`,
          produtoId: chaveId,
          nome: nomeFinal,
          quantidade: 1,
          precoUnitarioCentavos: precoFinal,
        },
      ];
    });
  };

  const toggleSabor = (sabor: string) => {
    const max = tamanhoSel?.maxSabores || 1;
    setSaboresSel((prev) => {
      if (prev.includes(sabor)) return prev.filter((s) => s !== sabor);
      if (prev.length >= max) {
        if (max === 1) return [sabor];
        return prev;
      }
      return [...prev, sabor];
    });
    setErroMontagem("");
  };

  const toggleComplemento = (comp: string) => {
    const max = produtoMontando?.complementosInclusos?.maxInclusos || 4;
    setComplementosSel((prev) => {
      if (prev.includes(comp)) return prev.filter((c) => c !== comp);
      if (prev.length >= max) return prev;
      return [...prev, comp];
    });
  };

  const toggleAdicional = (add: OpcaoComPreco) => {
    setAdicionaisSel((prev) =>
      prev.some((a) => a.id === add.id)
        ? prev.filter((a) => a.id !== add.id)
        : [...prev, add]
    );
  };

  const precoUnitarioMontagem = () => {
    if (!produtoMontando) return 0;
    const base = tamanhoSel?.precoCentavos ?? produtoMontando.precoCentavos ?? 0;
    const borda = bordaSel?.precoCentavos ?? 0;
    const adds = adicionaisSel.reduce((acc, a) => acc + a.precoCentavos, 0);
    return base + borda + adds;
  };

  const confirmarMontagem = () => {
    if (!produtoMontando) return;
    if (produtoMontando.saboresDisponiveis && saboresSel.length === 0) {
      setErroMontagem("Selecione pelo menos 1 sabor para continuar.");
      return;
    }

    const novoItem: ItemCarrinho = {
      uid: `${produtoMontando.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      produtoId: produtoMontando.id,
      nome: produtoMontando.nome,
      tamanho: tamanhoSel?.nome,
      sabores: saboresSel.length > 0 ? saboresSel : undefined,
      base: baseSel || undefined,
      borda: bordaSel && bordaSel.precoCentavos >= 0 ? bordaSel.nome : undefined,
      complementos: complementosSel.length > 0 ? complementosSel : undefined,
      adicionais: adicionaisSel.length > 0 ? adicionaisSel.map((a) => a.nome) : undefined,
      observacao: obsItem.trim() || undefined,
      quantidade: qtdItem,
      precoUnitarioCentavos: precoUnitarioMontagem(),
    };

    setCarrinho((prev) => [...prev, novoItem]);
    setProdutoMontando(null);
  };

  const alterarQtdCarrinho = (uid: string, delta: number) => {
    setCarrinho((prev) =>
      prev
        .map((i) => (i.uid === uid ? { ...i, quantidade: i.quantidade + delta } : i))
        .filter((i) => i.quantidade > 0)
    );
  };

  const totalItens = carrinho.reduce((acc, i) => acc + i.quantidade, 0);
  const totalProdutosCentavos = carrinho.reduce(
    (acc, i) => acc + i.precoUnitarioCentavos * i.quantidade,
    0
  );

  const validarEEnviarWhatsApp = () => {
    if (carrinho.length === 0) {
      setErroCheckout("Adicione pelo menos um item ao pedido.");
      return;
    }
    if (!nomeCliente.trim()) {
      setErroCheckout("Informe seu nome para identificar o pedido.");
      return;
    }
    if (recebimento === "entrega") {
      if (!endereco.trim() || !numero.trim() || !bairro.trim()) {
        setErroCheckout("Para tele-entrega, preencha Endereço, Número e Bairro.");
        return;
      }
    }
    if (pagamento === "Dinheiro" && precisaTroco === "sim" && !trocoPara.trim()) {
      setErroCheckout("Informe para quanto precisa de troco.");
      return;
    }

    setErroCheckout("");

    const linhas: string[] = [
      "Olá! Gostaria de fazer um pedido.",
      "",
      "CLIENTE",
      `Nome: ${nomeCliente.trim()}`,
      "",
      "PEDIDO",
    ];

    carrinho.forEach((item) => {
      const tituloItem = item.tamanho
        ? `${item.quantidade}x ${item.tamanho}${item.sabores ? ` - ${item.sabores.join(" / ")}` : ` (${item.nome})`}`
        : `${item.quantidade}x ${item.nome}`;
      linhas.push(tituloItem);

      if (item.base) linhas.push(`Base: ${item.base}`);
      if (item.borda) linhas.push(`Borda: ${item.borda}`);
      if (item.complementos && item.complementos.length > 0) {
        linhas.push(`Complementos: ${item.complementos.join(", ")}`);
      }
      if (item.adicionais && item.adicionais.length > 0) {
        linhas.push(`Adicionais: ${item.adicionais.join(", ")}`);
      }
      if (item.observacao) {
        linhas.push(`Observação do item: ${item.observacao}`);
      }
      linhas.push("");
    });

    if (obsGerais.trim()) {
      linhas.push(`Observações: ${obsGerais.trim()}`, "");
    }

    linhas.push(
      "TOTAL DOS PRODUTOS:",
      formatarCentavos(totalProdutosCentavos),
      "",
      "RECEBIMENTO:",
      recebimento === "entrega" ? "Tele-entrega" : "Retirada no estabelecimento"
    );

    if (recebimento === "entrega") {
      linhas.push(`Endereço: ${endereco.trim()}, ${numero.trim()}`);
      linhas.push(`Bairro: ${bairro.trim()}`);
      if (complemento.trim()) linhas.push(`Complemento: ${complemento.trim()}`);
      if (referencia.trim()) linhas.push(`Referência: ${referencia.trim()}`);
    }

    linhas.push("", "PAGAMENTO:");
    if (pagamento === "Dinheiro") {
      linhas.push("Dinheiro");
      if (precisaTroco === "sim") {
        linhas.push(`Troco para: ${trocoPara.trim()}`);
      } else {
        linhas.push("Não precisa de troco");
      }
    } else {
      linhas.push(pagamento);
    }

    linhas.push("", "Aguardo a confirmação da disponibilidade e do prazo. Obrigado!");

    const numeroWa = config.contato.whatsappNumero.replace(/\D/g, "");
    const url = `https://wa.me/${numeroWa}?text=${encodeURIComponent(linhas.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div style={{ backgroundColor: tema.bg, color: tema.text }} className="min-h-screen pb-24">
      {/* Faixa demonstrativa */}
      {config.modoDemonstracao && (
        <div
          style={{ backgroundColor: tema.darkSectionBg, color: tema.darkSectionText }}
          className="px-4 py-2 text-center text-[11px] tracking-wide"
        >
          Demonstração interativa ({config.marca.nome}) — cardápio, valores e contatos são ilustrativos.{" "}
          <Link href="/" className="underline opacity-85 hover:opacity-100">
            Ver todas as vitrines
          </Link>
        </div>
      )}

      {/* Navbar */}
      <header
        style={{ backgroundColor: tema.bg, borderColor: tema.border }}
        className="sticky top-0 z-40 border-b backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#inicio" className="inline-flex items-center gap-3">
            <span
              style={{ borderColor: tema.accent, color: tema.accent }}
              className="flex h-9 w-9 items-center justify-center rounded-full border font-serif text-sm font-semibold"
            >
              {config.marca.monograma}
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-medium tracking-[0.14em] uppercase">
                {config.marca.nome}
              </span>
              <span style={{ color: tema.textMuted }} className="mt-1 text-[10px] tracking-[0.2em] uppercase">
                {config.marca.subtitulo}
              </span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => setCheckoutAberto(true)}
            style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold tracking-wider uppercase"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Pedido ({totalItens})</span>
          </button>
        </div>
      </header>

      <main id="inicio">
        {/* HERO */}
        <section style={{ borderColor: tema.border }} className="border-b">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:py-16">
            <div className="lg:col-span-6">
              <p
                style={{ backgroundColor: tema.surface, borderColor: tema.border, color: tema.accent }}
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {config.hero.eyebrow}
              </p>
              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.08] sm:text-5xl">
                {config.hero.titulo}
              </h1>
              <p style={{ color: tema.textMuted }} className="mt-5 max-w-lg text-base leading-relaxed">
                {config.hero.subtitulo}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#cardapio"
                  style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
                  className="inline-flex items-center gap-2 rounded-full px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase"
                >
                  {config.hero.ctaPrincipal}
                </a>
              </div>
              <div style={{ borderColor: tema.border }} className="mt-8 grid grid-cols-3 gap-4 border-t pt-5">
                {config.hero.destaques.map((d) => (
                  <div key={d.titulo}>
                    <span className="font-serif text-lg font-medium sm:text-xl">{d.titulo}</span>
                    <span style={{ color: tema.textMuted }} className="mt-0.5 block text-xs">
                      {d.subtitulo}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                style={{ backgroundColor: tema.surface }}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] shadow-xl"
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

        {/* CARDÁPIO DIGITAL */}
        <section id="cardapio" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p style={{ color: tema.accent }} className="text-xs font-semibold tracking-[0.22em] uppercase">
                  Cardápio Digital
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium sm:text-5xl">
                  Monte seu pedido
                </h2>
              </div>
              <p style={{ color: tema.textMuted }} className="max-w-sm text-xs leading-relaxed">
                Adicione os itens desejados ao carrinho. Ao finalizar, enviamos seu pedido organizado para confirmação no WhatsApp. * Valores ilustrativos.
              </p>
            </div>

            {/* Filtros */}
            <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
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
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium ${ativo ? "" : "border"}`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Produtos */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {produtosFiltrados.map((prod) => {
                const menorPreco = prod.tamanhos
                  ? Math.min(...prod.tamanhos.map((t) => t.precoCentavos))
                  : prod.variantes
                    ? Math.min(...prod.variantes.map((v) => v.precoCentavos))
                    : prod.precoCentavos || 0;

                return (
                  <article
                    key={prod.id}
                    style={{ backgroundColor: tema.card, borderColor: tema.border }}
                    className="flex flex-col overflow-hidden rounded-2xl border"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={prod.imagem}
                        alt={prod.nome}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <span style={{ color: tema.accent }} className="text-[10px] font-semibold tracking-[0.16em] uppercase">
                        {prod.categoria}
                      </span>
                      <h3 className="mt-1 font-serif text-2xl font-medium">{prod.nome}</h3>
                      <p style={{ color: tema.textMuted }} className="mt-2 flex-1 text-sm leading-relaxed">
                        {prod.descricao}
                      </p>

                      {prod.variantes ? (
                        <div
                          style={{ borderColor: tema.border }}
                          className="mt-4 space-y-2.5 border-t pt-4"
                        >
                          {prod.variantes.map((variante) => {
                            const chaveId = `${prod.id}::${variante.id}`;
                            const itemNoCarrinho = carrinho.find(
                              (i) => i.produtoId === chaveId && !i.tamanho
                            );
                            return (
                              <div
                                key={variante.id}
                                className="flex items-center justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <span className="block truncate text-xs font-medium">
                                    {variante.nome}
                                  </span>
                                  <span style={{ color: tema.textMuted }} className="text-[11px]">
                                    {formatarCentavos(variante.precoCentavos)}
                                  </span>
                                </div>
                                {itemNoCarrinho ? (
                                  <div
                                    style={{ borderColor: tema.accent }}
                                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-1 py-0.5"
                                  >
                                    <button
                                      type="button"
                                      onClick={() => alterarQtdCarrinho(itemNoCarrinho.uid, -1)}
                                      aria-label={`Diminuir ${variante.nome}`}
                                      className="inline-flex h-6 w-6 items-center justify-center rounded-full"
                                    >
                                      <Minus className="h-3 w-3" />
                                    </button>
                                    <span className="min-w-[18px] text-center text-xs font-semibold">
                                      {itemNoCarrinho.quantidade}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => alterarQtdCarrinho(itemNoCarrinho.uid, 1)}
                                      aria-label={`Aumentar ${variante.nome}`}
                                      style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
                                      className="inline-flex h-6 w-6 items-center justify-center rounded-full"
                                    >
                                      <Plus className="h-3 w-3" />
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => adicionarSimples(prod, variante)}
                                    style={{ borderColor: tema.accent }}
                                    className="inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider"
                                  >
                                    <Plus className="h-3 w-3" />
                                    Adicionar
                                  </button>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div
                          style={{ borderColor: tema.border }}
                          className="mt-5 flex items-center justify-between border-t pt-4"
                        >
                          <div>
                            <span style={{ color: tema.textMuted }} className="block text-[10px] uppercase">
                              {prod.tamanhos ? "A partir de" : "Valor ilustrativo"}
                            </span>
                            <span className="text-base font-semibold">
                              {formatarCentavos(menorPreco)}
                            </span>
                          </div>
                          {prod.montavel ? (
                            <button
                              type="button"
                              onClick={() => abrirMontagem(prod)}
                              style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
                              className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              Montar
                            </button>
                          ) : (() => {
                            const itemNoCarrinho = carrinho.find(
                              (i) => i.produtoId === prod.id && !i.tamanho
                            );
                            if (itemNoCarrinho) {
                              return (
                                <div
                                  style={{ borderColor: tema.accent }}
                                  className="inline-flex items-center gap-2 rounded-full border px-1.5 py-1"
                                >
                                  <button
                                    type="button"
                                    onClick={() => alterarQtdCarrinho(itemNoCarrinho.uid, -1)}
                                    aria-label={`Diminuir ${prod.nome}`}
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-full transition-opacity hover:opacity-75"
                                  >
                                    <Minus className="h-3.5 w-3.5" />
                                  </button>
                                  <span className="min-w-[20px] text-center text-sm font-semibold">
                                    {itemNoCarrinho.quantidade}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => alterarQtdCarrinho(itemNoCarrinho.uid, 1)}
                                    aria-label={`Aumentar ${prod.nome}`}
                                    style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-full"
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              );
                            }
                            return (
                              <button
                                type="button"
                                onClick={() => adicionarSimples(prod)}
                                style={{ borderColor: tema.accent }}
                                className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                Adicionar
                              </button>
                            );
                          })()}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* LOCALIZAÇÃO E HORÁRIOS */}
        <section
          style={{ backgroundColor: tema.darkSectionBg, color: tema.darkSectionText }}
          className="py-16 sm:py-20"
        >
          <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-3 sm:px-8">
            <a
              href={config.contato.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/15 bg-white/5 p-6 transition-colors hover:border-white/35"
            >
              <div className="flex items-center justify-between">
                <MapPin className="h-5 w-5" style={{ color: tema.accent }} />
                <ArrowUpRight className="h-4 w-4 opacity-70" />
              </div>
              <h3 className="mt-3 font-serif text-xl">Endereço & Retirada</h3>
              <p className="mt-2 text-sm opacity-80">
                {config.contato.enderecoLinha1}
                <br />
                {config.contato.enderecoLinha2}
              </p>
            </a>

            <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <Clock className="h-5 w-5" style={{ color: tema.accent }} />
              <h3 className="mt-3 font-serif text-xl">Horários</h3>
              <ul className="mt-2 space-y-1.5 text-sm opacity-85">
                {config.horarios.map((h) => (
                  <li key={h.dias}>
                    <span className="opacity-70">{h.dias}:</span> {h.horario}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={config.contato.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/15 bg-white/5 p-6 transition-colors hover:border-white/35"
            >
              <Instagram className="h-5 w-5" style={{ color: tema.accent }} />
              <h3 className="mt-3 font-serif text-xl">Instagram</h3>
              <p className="mt-2 text-sm opacity-80">{config.contato.instagramHandle}</p>
              <p className="mt-2 text-xs opacity-65">WhatsApp: {config.contato.whatsappExibicao}</p>
            </a>
          </div>
        </section>
      </main>

      {/* BARRA FLUTUANTE DO CARRINHO */}
      {totalItens > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-xl">
          <button
            type="button"
            onClick={() => setCheckoutAberto(true)}
            style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
            className="flex w-full items-center justify-between rounded-2xl px-5 py-4 shadow-2xl"
          >
            <span className="flex items-center gap-3 text-left">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/20">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider">
                  {totalItens} {totalItens === 1 ? "item" : "itens"} no carrinho
                </span>
                <span className="block text-xs opacity-90">
                  Total dos produtos: {formatarCentavos(totalProdutosCentavos)}
                </span>
              </span>
            </span>
            <span className="rounded-full bg-black/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider">
              Ver pedido
            </span>
          </button>
        </div>
      )}

      {/* MODAL DE MONTAGEM DO PRODUTO */}
      {produtoMontando && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setProdutoMontando(null)}
        >
          <div
            style={{ backgroundColor: tema.bg, color: tema.text, borderColor: tema.border }}
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border p-6 shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b pb-4" style={{ borderColor: tema.border }}>
              <div>
                <h3 className="font-serif text-2xl font-medium">{produtoMontando.nome}</h3>
                <p style={{ color: tema.textMuted }} className="mt-1 text-xs">
                  Personalize abaixo e adicione ao seu carrinho.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProdutoMontando(null)}
                style={{ borderColor: tema.border }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tamanhos */}
            {produtoMontando.tamanhos && (
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: tema.accent }}>
                  1. Escolha o tamanho
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  {produtoMontando.tamanhos.map((tam) => {
                    const ativo = tamanhoSel?.id === tam.id;
                    return (
                      <button
                        key={tam.id}
                        type="button"
                        onClick={() => {
                          setTamanhoSel(tam);
                          if (tam.maxSabores && saboresSel.length > tam.maxSabores) {
                            setSaboresSel((prev) => prev.slice(0, tam.maxSabores));
                          }
                        }}
                        style={
                          ativo
                            ? { borderColor: tema.accent, backgroundColor: tema.surface }
                            : { borderColor: tema.border, backgroundColor: tema.card }
                        }
                        className="rounded-xl border p-3 text-left"
                      >
                        <span className="block text-sm font-semibold">{tam.nome}</span>
                        <span style={{ color: tema.textMuted }} className="block text-[11px]">
                          {tam.detalhe}
                        </span>
                        <span style={{ color: tema.accent }} className="mt-1 block text-xs font-semibold">
                          {formatarCentavos(tam.precoCentavos)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sabores (Pizzaria) */}
            {produtoMontando.saboresDisponiveis && (
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: tema.accent }}>
                  2. Escolha os sabores ({saboresSel.length}/{tamanhoSel?.maxSabores || 1})
                </p>
                <div className="mt-2.5 space-y-2">
                  {produtoMontando.saboresDisponiveis.map((sabor) => {
                    const marcado = saboresSel.includes(sabor);
                    return (
                      <button
                        key={sabor}
                        type="button"
                        onClick={() => toggleSabor(sabor)}
                        style={
                          marcado
                            ? { borderColor: tema.accent, backgroundColor: tema.surface }
                            : { borderColor: tema.border, backgroundColor: tema.card }
                        }
                        className="flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs"
                      >
                        <span>{sabor}</span>
                        {marcado && <Check className="h-4 w-4 shrink-0" style={{ color: tema.accent }} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Base (Açaí) */}
            {produtoMontando.basesDisponiveis && (
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: tema.accent }}>
                  2. {produtoMontando.labelBase || "Base"}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {produtoMontando.basesDisponiveis.map((b) => {
                    const ativo = baseSel === b;
                    return (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBaseSel(b)}
                        style={
                          ativo
                            ? { backgroundColor: tema.ctaBg, color: tema.ctaText, borderColor: tema.ctaBg }
                            : { borderColor: tema.border, color: tema.textMuted }
                        }
                        className="rounded-full border px-3.5 py-2 text-xs font-medium"
                      >
                        {b}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Bordas (Pizzaria) */}
            {produtoMontando.bordasDisponiveis && (
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: tema.accent }}>
                  3. Borda
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {produtoMontando.bordasDisponiveis.map((borda) => {
                    const ativo = bordaSel?.id === borda.id;
                    return (
                      <button
                        key={borda.id}
                        type="button"
                        onClick={() => setBordaSel(borda)}
                        style={
                          ativo
                            ? { borderColor: tema.accent, backgroundColor: tema.surface }
                            : { borderColor: tema.border, backgroundColor: tema.card }
                        }
                        className="rounded-xl border p-2.5 text-left text-xs"
                      >
                        <span className="block font-medium">{borda.nome}</span>
                        <span style={{ color: tema.textMuted }}>
                          {borda.precoCentavos > 0 ? `+ ${formatarCentavos(borda.precoCentavos)}` : "Inclusa"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Complementos inclusos (Açaí) */}
            {produtoMontando.complementosInclusos && (
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: tema.accent }}>
                  3. Complementos inclusos ({complementosSel.length}/{produtoMontando.complementosInclusos.maxInclusos})
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {produtoMontando.complementosInclusos.opcoes.map((comp) => {
                    const marcado = complementosSel.includes(comp);
                    return (
                      <button
                        key={comp}
                        type="button"
                        onClick={() => toggleComplemento(comp)}
                        style={
                          marcado
                            ? { backgroundColor: tema.ctaBg, color: tema.ctaText, borderColor: tema.ctaBg }
                            : { borderColor: tema.border, color: tema.textMuted }
                        }
                        className="inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs"
                      >
                        {marcado && <Check className="h-3 w-3" />}
                        {comp}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Adicionais pagos */}
            {produtoMontando.adicionaisDisponiveis && (
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: tema.accent }}>
                  Adicionais (opcional)
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {produtoMontando.adicionaisDisponiveis.map((add) => {
                    const marcado = adicionaisSel.some((a) => a.id === add.id);
                    return (
                      <button
                        key={add.id}
                        type="button"
                        onClick={() => toggleAdicional(add)}
                        style={
                          marcado
                            ? { borderColor: tema.accent, backgroundColor: tema.surface }
                            : { borderColor: tema.border, backgroundColor: tema.card }
                        }
                        className="flex items-center justify-between rounded-xl border p-2.5 text-left text-xs"
                      >
                        <span>
                          <span className="block font-medium">{add.nome}</span>
                          <span style={{ color: tema.textMuted }}>
                            + {formatarCentavos(add.precoCentavos)}
                          </span>
                        </span>
                        {marcado && <Check className="h-4 w-4" style={{ color: tema.accent }} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Observação do item */}
            <div className="mt-5">
              <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: tema.accent }}>
                Observação do item (opcional)
              </label>
              <input
                type="text"
                value={obsItem}
                onChange={(e) => setObsItem(e.target.value)}
                placeholder="Ex.: Sem cebola, caprichar na granola..."
                style={{ backgroundColor: tema.card, borderColor: tema.border, color: tema.text }}
                className="mt-2 w-full rounded-xl border px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>

            {erroMontagem && (
              <p className="mt-4 flex items-center gap-2 rounded-xl bg-red-500/15 p-3 text-xs text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {erroMontagem}
              </p>
            )}

            <div className="mt-6 flex items-center gap-3 border-t pt-4" style={{ borderColor: tema.border }}>
              <div style={{ borderColor: tema.border }} className="flex items-center gap-2 rounded-full border px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => setQtdItem((q) => Math.max(1, q - 1))}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-5 text-center text-xs font-semibold">{qtdItem}</span>
                <button
                  type="button"
                  onClick={() => setQtdItem((q) => q + 1)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={confirmarMontagem}
                style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
                className="flex-1 rounded-full px-5 py-3.5 text-xs font-semibold uppercase tracking-wider"
              >
                Adicionar • {formatarCentavos(precoUnitarioMontagem() * qtdItem)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE CARRINHO + CHECKOUT COMPLETO */}
      {checkoutAberto && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setCheckoutAberto(false)}
        >
          <div
            style={{ backgroundColor: tema.bg, color: tema.text, borderColor: tema.border }}
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border p-6 shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: tema.border }}>
              <div>
                <h3 className="font-serif text-2xl font-medium">Finalizar Pedido</h3>
                <p style={{ color: tema.textMuted }} className="text-xs">
                  Revise os itens e preencha seus dados para enviar pelo WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutAberto(false)}
                style={{ borderColor: tema.border }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {carrinho.length === 0 ? (
              <p style={{ color: tema.textMuted }} className="py-10 text-center text-sm">
                Seu carrinho está vazio. Escolha itens no cardápio para montar seu pedido.
              </p>
            ) : (
              <>
                {/* Itens do carrinho */}
                <div className="mt-4 space-y-3">
                  {carrinho.map((item) => (
                    <div
                      key={item.uid}
                      style={{ backgroundColor: tema.card, borderColor: tema.border }}
                      className="rounded-xl border p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold">
                            {item.quantidade}x {item.tamanho ? `${item.tamanho} — ${item.nome}` : item.nome}
                          </p>
                          {item.sabores && (
                            <p style={{ color: tema.textMuted }} className="mt-0.5 text-xs">
                              Sabores: {item.sabores.join(" / ")}
                            </p>
                          )}
                          {item.base && (
                            <p style={{ color: tema.textMuted }} className="text-xs">
                              Base: {item.base}
                            </p>
                          )}
                          {item.borda && (
                            <p style={{ color: tema.textMuted }} className="text-xs">
                              Borda: {item.borda}
                            </p>
                          )}
                          {item.complementos && (
                            <p style={{ color: tema.textMuted }} className="text-xs">
                              Complementos: {item.complementos.join(", ")}
                            </p>
                          )}
                          {item.adicionais && (
                            <p style={{ color: tema.textMuted }} className="text-xs">
                              Adicionais: {item.adicionais.join(", ")}
                            </p>
                          )}
                          {item.observacao && (
                            <p style={{ color: tema.textMuted }} className="text-xs italic">
                              Obs.: {item.observacao}
                            </p>
                          )}
                        </div>
                        <span className="shrink-0 text-xs font-semibold">
                          {formatarCentavos(item.precoUnitarioCentavos * item.quantidade)}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => alterarQtdCarrinho(item.uid, -1)}
                          style={{ borderColor: tema.border }}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border"
                        >
                          {item.quantidade === 1 ? <Trash2 className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
                        </button>
                        <span className="w-5 text-center text-xs font-semibold">{item.quantidade}</span>
                        <button
                          type="button"
                          onClick={() => alterarQtdCarrinho(item.uid, 1)}
                          style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total dos produtos (sem taxa de entrega) */}
                <div
                  style={{ borderColor: tema.border }}
                  className="mt-4 flex items-center justify-between border-y py-3"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: tema.textMuted }}>
                    Total dos produtos
                  </span>
                  <span className="font-serif text-2xl font-medium">
                    {formatarCentavos(totalProdutosCentavos)}
                  </span>
                </div>

                {/* 4.1 Nome do cliente */}
                <div className="mt-5">
                  <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: tema.accent }}>
                    Seu nome *
                  </label>
                  <input
                    type="text"
                    value={nomeCliente}
                    onChange={(e) => setNomeCliente(e.target.value)}
                    placeholder="Ex.: João Silva"
                    style={{ backgroundColor: tema.card, borderColor: tema.border, color: tema.text }}
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>

                {/* 4.2 Forma de recebimento */}
                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: tema.accent }}>
                    Forma de recebimento *
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setRecebimento("entrega")}
                      style={
                        recebimento === "entrega"
                          ? { backgroundColor: tema.ctaBg, color: tema.ctaText, borderColor: tema.ctaBg }
                          : { borderColor: tema.border, color: tema.textMuted }
                      }
                      className="rounded-xl border px-3 py-3 text-xs font-semibold uppercase tracking-wider"
                    >
                      Tele-entrega
                    </button>
                    <button
                      type="button"
                      onClick={() => setRecebimento("retirada")}
                      style={
                        recebimento === "retirada"
                          ? { backgroundColor: tema.ctaBg, color: tema.ctaText, borderColor: tema.ctaBg }
                          : { borderColor: tema.border, color: tema.textMuted }
                      }
                      className="rounded-xl border px-3 py-3 text-xs font-semibold uppercase tracking-wider"
                    >
                      Retirada no local
                    </button>
                  </div>

                  {recebimento === "entrega" ? (
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-12">
                      <input
                        type="text"
                        value={endereco}
                        onChange={(e) => setEndereco(e.target.value)}
                        placeholder="Endereço (Rua / Av.) *"
                        style={{ backgroundColor: tema.card, borderColor: tema.border, color: tema.text }}
                        className="rounded-xl border px-3.5 py-2.5 text-xs sm:col-span-8"
                      />
                      <input
                        type="text"
                        value={numero}
                        onChange={(e) => setNumero(e.target.value)}
                        placeholder="Número *"
                        style={{ backgroundColor: tema.card, borderColor: tema.border, color: tema.text }}
                        className="rounded-xl border px-3.5 py-2.5 text-xs sm:col-span-4"
                      />
                      <input
                        type="text"
                        value={bairro}
                        onChange={(e) => setBairro(e.target.value)}
                        placeholder="Bairro *"
                        style={{ backgroundColor: tema.card, borderColor: tema.border, color: tema.text }}
                        className="rounded-xl border px-3.5 py-2.5 text-xs sm:col-span-6"
                      />
                      <input
                        type="text"
                        value={complemento}
                        onChange={(e) => setComplemento(e.target.value)}
                        placeholder="Complemento (opcional)"
                        style={{ backgroundColor: tema.card, borderColor: tema.border, color: tema.text }}
                        className="rounded-xl border px-3.5 py-2.5 text-xs sm:col-span-6"
                      />
                      <input
                        type="text"
                        value={referencia}
                        onChange={(e) => setReferencia(e.target.value)}
                        placeholder="Ponto de referência (opcional)"
                        style={{ backgroundColor: tema.card, borderColor: tema.border, color: tema.text }}
                        className="rounded-xl border px-3.5 py-2.5 text-xs sm:col-span-12"
                      />
                    </div>
                  ) : (
                    <div
                      style={{ backgroundColor: tema.surface, borderColor: tema.border }}
                      className="mt-3 rounded-xl border p-3.5 text-xs"
                    >
                      <p className="font-semibold">Local de retirada:</p>
                      <p style={{ color: tema.textMuted }} className="mt-1">
                        {config.contato.enderecoLinha1} — {config.contato.enderecoLinha2}
                      </p>
                      <p style={{ color: tema.textMuted }} className="mt-1">
                        {config.infoRetirada}
                      </p>
                    </div>
                  )}
                </div>

                {/* 4.3 Forma de pagamento (Pix, Cartão único, Dinheiro com troco) */}
                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: tema.accent }}>
                    Forma de pagamento *
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(["Pix", "Cartão", "Dinheiro"] as const).map((forma) => {
                      const ativo = pagamento === forma;
                      return (
                        <button
                          key={forma}
                          type="button"
                          onClick={() => setPagamento(forma)}
                          style={
                            ativo
                              ? { backgroundColor: tema.ctaBg, color: tema.ctaText, borderColor: tema.ctaBg }
                              : { borderColor: tema.border, color: tema.textMuted }
                          }
                          className="rounded-xl border py-2.5 text-xs font-semibold"
                        >
                          {forma}
                        </button>
                      );
                    })}
                  </div>

                  {pagamento === "Dinheiro" && (
                    <div
                      style={{ backgroundColor: tema.surface, borderColor: tema.border }}
                      className="mt-3 rounded-xl border p-3.5"
                    >
                      <p className="text-xs font-medium">Precisa de troco?</p>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => setPrecisaTroco("nao")}
                          style={
                            precisaTroco === "nao"
                              ? { backgroundColor: tema.ctaBg, color: tema.ctaText }
                              : { borderColor: tema.border }
                          }
                          className={`rounded-full px-4 py-1.5 text-xs font-medium ${precisaTroco === "nao" ? "" : "border"}`}
                        >
                          Não
                        </button>
                        <button
                          type="button"
                          onClick={() => setPrecisaTroco("sim")}
                          style={
                            precisaTroco === "sim"
                              ? { backgroundColor: tema.ctaBg, color: tema.ctaText }
                              : { borderColor: tema.border }
                          }
                          className={`rounded-full px-4 py-1.5 text-xs font-medium ${precisaTroco === "sim" ? "" : "border"}`}
                        >
                          Sim
                        </button>
                      </div>
                      {precisaTroco === "sim" && (
                        <input
                          type="text"
                          value={trocoPara}
                          onChange={(e) => setTrocoPara(e.target.value)}
                          placeholder="Troco para quanto? (Ex.: R$ 100,00) *"
                          style={{ backgroundColor: tema.card, borderColor: tema.border, color: tema.text }}
                          className="mt-3 w-full rounded-xl border px-3 py-2 text-xs"
                        />
                      )}
                    </div>
                  )}
                </div>

                {/* Observações gerais */}
                <div className="mt-5">
                  <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: tema.accent }}>
                    Observações gerais (opcional)
                  </label>
                  <textarea
                    rows={2}
                    value={obsGerais}
                    onChange={(e) => setObsGerais(e.target.value)}
                    placeholder="Algum detalhe adicional para o preparo ou entrega?"
                    style={{ backgroundColor: tema.card, borderColor: tema.border, color: tema.text }}
                    className="mt-1.5 w-full rounded-xl border p-3 text-xs focus:outline-none"
                  />
                </div>

                {erroCheckout && (
                  <p className="mt-4 flex items-center gap-2 rounded-xl bg-red-500/15 p-3 text-xs text-red-400">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {erroCheckout}
                  </p>
                )}

                <p style={{ color: tema.textMuted }} className="mt-4 text-[11px] leading-relaxed">
                  Ao enviar, nossa equipe confirmará a disponibilidade, o prazo de preparo e os detalhes diretamente pelo WhatsApp.
                </p>

                <button
                  type="button"
                  onClick={validarEEnviarWhatsApp}
                  style={{ backgroundColor: tema.ctaBg, color: tema.ctaText }}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enviar pedido pelo WhatsApp
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
