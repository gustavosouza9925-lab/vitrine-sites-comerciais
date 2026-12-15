import type { TemaSegmento } from "./segmentos";

export interface OpcaoComPreco {
  id: string;
  nome: string;
  precoCentavos: number;
}

export interface TamanhoProduto {
  id: string;
  nome: string;
  detalhe: string;
  precoCentavos: number;
  maxSabores?: number; // Para pizzas (ex.: 1, 2, 3 sabores)
}

export interface ProdutoDelivery {
  id: string;
  nome: string;
  categoria: string;
  descricao: string;
  imagem: string;
  /** Preço base em centavos (quando não usa tamanhos) */
  precoCentavos?: number;
  /** Se true, abre modal de montagem com tamanhos/sabores/bordas/adicionais */
  montavel?: boolean;
  tamanhos?: TamanhoProduto[];
  saboresDisponiveis?: string[];
  labelSabores?: string;
  basesDisponiveis?: string[];
  labelBase?: string;
  bordasDisponiveis?: OpcaoComPreco[];
  complementosInclusos?: {
    maxInclusos: number;
    opcoes: string[];
  };
  adicionaisDisponiveis?: OpcaoComPreco[];
}

export interface DeliveryConfig {
  slug: "pizzaria" | "acai";
  modoDemonstracao: boolean;
  marca: {
    monograma: string;
    nome: string;
    subtitulo: string;
    tagline: string;
    descricaoCurta: string;
  };
  tema: TemaSegmento;
  contato: {
    whatsappNumero: string;
    whatsappExibicao: string;
    instagramHandle: string;
    instagramUrl: string;
    enderecoLinha1: string;
    enderecoLinha2: string;
    cep: string;
    googleMapsUrl: string;
  };
  horarios: { dias: string; horario: string }[];
  infoRetirada: string;
  hero: {
    eyebrow: string;
    titulo: string;
    subtitulo: string;
    ctaPrincipal: string;
    imagem: string;
    destaques: { titulo: string; subtitulo: string }[];
  };
  produtos: ProdutoDelivery[];
}

export function formatarCentavos(centavos: number): string {
  return (centavos / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

const SABORES_PIZZA = [
  "Margherita Classica (Tomate, Fior di Latte e Manjericão)",
  "Calabresa Artesanal com Cebola Roxa",
  "Parma, Rúcula Fresca e Grana Padano",
  "Quattro Formaggi com Mel Trufado",
  "Frango Defumado com Catupiry Original",
  "Portuguesa Especial",
  "Pepperoni Artesanal",
  "Chocolate Belga com Morangos (Doce)",
];

const BORDAS_PIZZA: OpcaoComPreco[] = [
  { id: "borda-trad", nome: "Tradicional (sem recheio)", precoCentavos: 0 },
  { id: "borda-catupiry", nome: "Catupiry Original", precoCentavos: 1000 },
  { id: "borda-cheddar", nome: "Cheddar Cremoso", precoCentavos: 1000 },
  { id: "borda-choc", nome: "Chocolate", precoCentavos: 1200 },
];

const ADICIONAIS_PIZZA: OpcaoComPreco[] = [
  { id: "add-bacon", nome: "Bacon Crocante", precoCentavos: 800 },
  { id: "add-queijo", nome: "Mozzarella Extra", precoCentavos: 900 },
  { id: "add-rucula", nome: "Rúcula Fresca", precoCentavos: 500 },
  { id: "add-azeite", nome: "Azeite Trufado (sachê)", precoCentavos: 600 },
];

export const DELIVERY_CONFIG: Record<"pizzaria" | "acai", DeliveryConfig> = {
  pizzaria: {
    slug: "pizzaria",
    modoDemonstracao: true,
    marca: {
      monograma: "FP",
      nome: "Forneria Pietra",
      subtitulo: "Pizzaria Artesanal",
      tagline: "Massa de longa fermentação, forno a lenha e ingredientes selecionados.",
      descricaoCurta:
        "Monte sua pizza artesanal com escolha de tamanho, sabores, borda, adicionais e bebidas, e envie o pedido pronto pelo WhatsApp.",
    },
    tema: {
      dark: true,
      bg: "#11100F",
      surface: "#191614",
      card: "#201C19",
      border: "#322B26",
      text: "#F6EFE6",
      textMuted: "#B8ABA0",
      accent: "#DC5D3A",
      accentContrast: "#FFFFFF",
      ctaBg: "#DC5D3A",
      ctaText: "#FFFFFF",
      darkSectionBg: "#0B0A09",
      darkSectionText: "#F6EFE6",
    },
    contato: {
      whatsappNumero: "5551999598698",
      whatsappExibicao: "(51) 99959-8698",
      instagramHandle: "@forneriapietra.demo",
      instagramUrl: "https://www.instagram.com/",
      enderecoLinha1: "Rua Itália, 145 — Esquina",
      enderecoLinha2: "Vila Gastronômica • Cidade Exemplo — SP",
      cep: "CEP 00000-000",
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Pizzaria+Artesanal+Sao+Paulo+SP",
    },
    horarios: [
      { dias: "Terça a Quinta", horario: "18h30 às 23h00" },
      { dias: "Sexta a Domingo", horario: "18h00 às 23h45" },
      { dias: "Segunda", horario: "Fechado" },
    ],
    infoRetirada: "Retirada disponível no balcão de Terça a Domingo, das 18h30 às 23h30.",
    hero: {
      eyebrow: "Forno a Lenha • Cardápio Digital com Pedido no WhatsApp",
      titulo: "Monte sua pizza artesanal e envie o pedido pelo WhatsApp.",
      subtitulo:
        "Escolha tamanho, sabores, borda recheada, adicionais e bebidas. Recebemos sua solicitação e confirmamos disponibilidade e prazo direto no WhatsApp.",
      ctaPrincipal: "Montar Pedido Agora",
      imagem: "/images/pizzaria/hero.jpg",
      destaques: [
        { titulo: "48h de Fermentação", subtitulo: "Massa leve e aerada" },
        { titulo: "Até 3 Sabores", subtitulo: "Monte do seu jeito" },
        { titulo: "Tele-entrega ou Retirada", subtitulo: "Pedido direto no WhatsApp" },
      ],
    },
    produtos: [
      {
        id: "pizza-montavel",
        nome: "Monte sua Pizza Artesanal",
        categoria: "Pizzas",
        descricao:
          "Escolha o tamanho (Brotinho, Média, Grande ou Família), combine sabores, borda e adicionais.",
        imagem: "/images/pizzaria/hero.jpg",
        montavel: true,
        tamanhos: [
          { id: "brotinho", nome: "Brotinho", detalhe: "4 fatias • 1 sabor", precoCentavos: 4400, maxSabores: 1 },
          { id: "media", nome: "Média", detalhe: "6 fatias • até 2 sabores", precoCentavos: 6400, maxSabores: 2 },
          { id: "grande", nome: "Grande", detalhe: "8 fatias • até 2 sabores", precoCentavos: 7800, maxSabores: 2 },
          { id: "familia", nome: "Família", detalhe: "12 fatias • até 3 sabores", precoCentavos: 9600, maxSabores: 3 },
        ],
        saboresDisponiveis: SABORES_PIZZA,
        labelSabores: "Sabores",
        bordasDisponiveis: BORDAS_PIZZA,
        adicionaisDisponiveis: ADICIONAIS_PIZZA,
      },
      {
        id: "pizza-especial-chef",
        nome: "Pizza Especial do Chef",
        categoria: "Pizzas",
        descricao:
          "Combinação premium com ingredientes selecionados. Personalize tamanho, sabores, borda e extras.",
        imagem: "/images/pizzaria/sabores.jpg",
        montavel: true,
        tamanhos: [
          { id: "media", nome: "Média", detalhe: "6 fatias • até 2 sabores", precoCentavos: 7200, maxSabores: 2 },
          { id: "grande", nome: "Grande", detalhe: "8 fatias • até 2 sabores", precoCentavos: 8600, maxSabores: 2 },
          { id: "familia", nome: "Família", detalhe: "12 fatias • até 3 sabores", precoCentavos: 10400, maxSabores: 3 },
        ],
        saboresDisponiveis: SABORES_PIZZA,
        labelSabores: "Sabores",
        bordasDisponiveis: BORDAS_PIZZA,
        adicionaisDisponiveis: ADICIONAIS_PIZZA,
      },
      {
        id: "bebida-coca-2l",
        nome: "Coca-Cola Original 2L",
        categoria: "Bebidas",
        descricao: "Garrafa 2 litros bem gelada.",
        imagem: "/images/pizzaria/ambiente.jpg",
        precoCentavos: 1400,
      },
      {
        id: "bebida-coca-zero-2l",
        nome: "Coca-Cola Sem Açúcar 2L",
        categoria: "Bebidas",
        descricao: "Garrafa 2 litros zero açúcar bem gelada.",
        imagem: "/images/pizzaria/ambiente.jpg",
        precoCentavos: 1400,
      },
      {
        id: "bebida-guarana-2l",
        nome: "Guaraná Antarctica 2L",
        categoria: "Bebidas",
        descricao: "Garrafa 2 litros bem gelada.",
        imagem: "/images/pizzaria/ambiente.jpg",
        precoCentavos: 1300,
      },
      {
        id: "bebida-coca-lata",
        nome: "Coca-Cola Lata 350ml",
        categoria: "Bebidas",
        descricao: "Lata 350ml bem gelada.",
        imagem: "/images/pizzaria/ambiente.jpg",
        precoCentavos: 700,
      },
      {
        id: "bebida-guarana-lata",
        nome: "Guaraná Antarctica Lata 350ml",
        categoria: "Bebidas",
        descricao: "Lata 350ml bem gelada.",
        imagem: "/images/pizzaria/ambiente.jpg",
        precoCentavos: 650,
      },
      {
        id: "bebida-agua-sem-gas",
        nome: "Água Mineral sem Gás 500ml",
        categoria: "Bebidas",
        descricao: "Água mineral gelada 500ml.",
        imagem: "/images/pizzaria/ambiente.jpg",
        precoCentavos: 500,
      },
      {
        id: "bebida-agua-com-gas",
        nome: "Água Mineral com Gás 500ml",
        categoria: "Bebidas",
        descricao: "Água mineral com gás gelada 500ml.",
        imagem: "/images/pizzaria/ambiente.jpg",
        precoCentavos: 550,
      },
    ],
  },

  acai: {
    slug: "acai",
    modoDemonstracao: true,
    marca: {
      monograma: "AN",
      nome: "Açaí Nativo",
      subtitulo: "Açaí Artesanal & Gelatos",
      tagline: "Cremosidade de verdade, frutas frescas do dia e montagem do seu jeito.",
      descricaoCurta:
        "Monte seu açaí artesanal com escolha de tamanho, base, complementos inclusos, adicionais e bebidas, e envie o pedido pelo WhatsApp.",
    },
    tema: {
      bg: "#FAF7FC",
      surface: "#F1E8F7",
      card: "#FFFFFF",
      border: "#E3D4EE",
      text: "#25162E",
      textMuted: "#645370",
      accent: "#5B236E",
      accentContrast: "#FFFFFF",
      ctaBg: "#5B236E",
      ctaText: "#FAF7FC",
      darkSectionBg: "#25162E",
      darkSectionText: "#FAF7FC",
    },
    contato: {
      whatsappNumero: "5551999598698",
      whatsappExibicao: "(51) 99959-8698",
      instagramHandle: "@acainativo.demo",
      instagramUrl: "https://www.instagram.com/",
      enderecoLinha1: "Av. Central, 620 — Loja 03",
      enderecoLinha2: "Parque das Flores • Cidade Exemplo — SP",
      cep: "CEP 00000-000",
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Acaiteria+Sao+Paulo+SP",
    },
    horarios: [
      { dias: "Segunda a Sexta", horario: "13h00 às 22h00" },
      { dias: "Sábado e Domingo", horario: "12h00 às 22h30" },
    ],
    infoRetirada: "Retirada no balcão todos os dias a partir das 13h (sábados e domingos às 12h).",
    hero: {
      eyebrow: "Açaí Puro & Cremoso • Monte seu Pedido",
      titulo: "Monte seu açaí do seu jeito e envie o pedido pelo WhatsApp.",
      subtitulo:
        "Escolha o tamanho, a base, os acompanhamentos inclusos e adicionais extras. Confirmamos disponibilidade e prazo direto no WhatsApp.",
      ctaPrincipal: "Montar meu Açaí",
      imagem: "/images/acai/hero.jpg",
      destaques: [
        { titulo: "Ultra Cremoso", subtitulo: "Sem cristais de gelo" },
        { titulo: "Frutas Frescas", subtitulo: "Cortadas na hora" },
        { titulo: "Tele-entrega ou Retirada", subtitulo: "Pedido direto no WhatsApp" },
      ],
    },
    produtos: [
      {
        id: "acai-copo-montavel",
        nome: "Monte seu Copo de Açaí",
        categoria: "Monte seu Açaí",
        descricao:
          "Escolha o tamanho (300ml, 500ml ou 700ml), base, até 4 complementos inclusos e adicionais extras.",
        imagem: "/images/acai/taca.jpg",
        montavel: true,
        tamanhos: [
          { id: "300ml", nome: "Copo 300ml", detalhe: "Até 3 complementos inclusos", precoCentavos: 1900 },
          { id: "500ml", nome: "Copo 500ml", detalhe: "Até 4 complementos inclusos", precoCentavos: 2700 },
          { id: "700ml", nome: "Copo 700ml", detalhe: "Até 4 complementos inclusos", precoCentavos: 3400 },
        ],
        basesDisponiveis: ["Açaí Tradicional Cremoso", "Açaí Zero Açúcar", "Meio Açaí / Meio Cupuaçu"],
        labelBase: "Base do Açaí",
        complementosInclusos: {
          maxInclusos: 4,
          opcoes: [
            "Banana fatiada",
            "Morango fresco",
            "Granola artesanal",
            "Leite em pó",
            "Paçoca crocante",
            "Mel puro",
            "Aveia em flocos",
          ],
        },
        adicionaisDisponiveis: [
          { id: "add-nutella", nome: "Nutella", precoCentavos: 600 },
          { id: "add-ninho", nome: "Creme de Leite Ninho", precoCentavos: 500 },
          { id: "add-condensado", nome: "Leite Condensado", precoCentavos: 300 },
          { id: "add-kiwi", nome: "Kiwi Fresco", precoCentavos: 400 },
          { id: "add-morango-extra", nome: "Morango Extra", precoCentavos: 400 },
        ],
      },
      {
        id: "acai-bowl-combo",
        nome: "Bowl Tropical ou Combo 1 Litro",
        categoria: "Monte seu Açaí",
        descricao:
          "Ideal para saborear com calma ou compartilhar. Escolha tamanho, base, acompanhamentos e extras.",
        imagem: "/images/acai/hero.jpg",
        montavel: true,
        tamanhos: [
          { id: "bowl-450", nome: "Bowl Tropical 450ml", detalhe: "Servido decorado", precoCentavos: 3200 },
          { id: "combo-1l", nome: "Combo 1 Litro", detalhe: "Acompanhamentos separados", precoCentavos: 5400 },
        ],
        basesDisponiveis: ["Açaí Tradicional Cremoso", "Açaí Zero Açúcar", "Meio Açaí / Meio Cupuaçu"],
        labelBase: "Base do Açaí",
        complementosInclusos: {
          maxInclusos: 4,
          opcoes: [
            "Banana fatiada",
            "Morango fresco",
            "Granola artesanal",
            "Leite em pó",
            "Lascas de coco",
            "Mel puro",
          ],
        },
        adicionaisDisponiveis: [
          { id: "add-nutella", nome: "Nutella", precoCentavos: 600 },
          { id: "add-ninho", nome: "Creme de Leite Ninho", precoCentavos: 500 },
          { id: "add-kiwi", nome: "Kiwi Fresco", precoCentavos: 400 },
        ],
      },
      {
        id: "bebida-agua-coco",
        nome: "Água de Coco Natural 330ml",
        categoria: "Bebidas",
        descricao: "Água de coco gelada e natural.",
        imagem: "/images/acai/ambiente.jpg",
        precoCentavos: 900,
      },
      {
        id: "bebida-agua-sem-gas-acai",
        nome: "Água Mineral sem Gás 500ml",
        categoria: "Bebidas",
        descricao: "Água mineral gelada 500ml.",
        imagem: "/images/acai/ambiente.jpg",
        precoCentavos: 500,
      },
      {
        id: "bebida-agua-com-gas-acai",
        nome: "Água Mineral com Gás 500ml",
        categoria: "Bebidas",
        descricao: "Água mineral com gás gelada 500ml.",
        imagem: "/images/acai/ambiente.jpg",
        precoCentavos: 550,
      },
    ],
  },
};
