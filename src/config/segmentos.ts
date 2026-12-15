export interface ItemCatalogo {
  id: string;
  nome: string;
  categoria: string;
  descricao: string;
  detalhe: string; // Ex: "45 min" ou "8 fatias" ou "500 ml"
  precoIlustrativo: string;
  precoCentavos?: number;
  imagem: string;
}

export interface DepoimentoIlustrativo {
  id: string;
  nome: string;
  referencia: string;
  texto: string;
}

export interface TemaSegmento {
  dark?: boolean;
  bg: string;
  surface: string;
  card: string;
  border: string;
  text: string;
  textMuted: string;
  accent: string;
  accentContrast: string;
  ctaBg: string;
  ctaText: string;
  darkSectionBg: string;
  darkSectionText: string;
}

export interface SegmentoConfig {
  slug: "barbearia" | "estetica" | "unhas" | "pizzaria" | "acai" | "eventos";
  modoDemonstracao: boolean;
  tipoAcao: "agendamento" | "pedido";
  opcoesExtrasPedido?: string[];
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
    mensagemPadrao: string;
    instagramHandle: string;
    instagramUrl: string;
    enderecoLinha1: string;
    enderecoLinha2: string;
    cep: string;
    googleMapsUrl: string;
  };
  horarios: { dias: string; horario: string }[];
  hero: {
    eyebrow: string;
    titulo: string;
    subtitulo: string;
    ctaPrincipal: string;
    ctaSecundario: string;
    imagem: string;
    destaques: { titulo: string; subtitulo: string }[];
  };
  catalogo: {
    eyebrow: string;
    titulo: string;
    subtitulo: string;
    labelBotaoItem: string;
    itens: ItemCatalogo[];
  };
  sobre: {
    eyebrow: string;
    titulo: string;
    paragrafos: string[];
    diferenciais: { titulo: string; descricao: string }[];
    imagem: string;
  };
  galeria: {
    titulo: string;
    categoria: string;
    imagem: string;
  }[];
  depoimentos: DepoimentoIlustrativo[];
}

export function gerarLinkWhatsAppSegmento(
  config: SegmentoConfig,
  nomeItem?: string
): string {
  const numero = config.contato.whatsappNumero.replace(/\D/g, "");
  let mensagem = config.contato.mensagemPadrao;
  if (nomeItem) {
    mensagem =
      config.tipoAcao === "pedido"
        ? `Olá! Gostaria de fazer um pedido de "${nomeItem}" na ${config.marca.nome}. Poderiam confirmar a disponibilidade?`
        : `Olá! Gostaria de solicitar um agendamento para "${nomeItem}" na ${config.marca.nome}. Poderiam me informar os horários disponíveis?`;
  }
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

export const SEGMENTOS_CONFIG: Record<SegmentoConfig["slug"], SegmentoConfig> = {
  barbearia: {
    slug: "barbearia",
    modoDemonstracao: true,
    tipoAcao: "agendamento",
    marca: {
      monograma: "NC",
      nome: "Navalha & Cedro",
      subtitulo: "Barbearia Clássica",
      tagline: "Precisão no corte, ritual de toalha quente e ambiente acolhedor.",
      descricaoCurta:
        "Barbearia contemporânea com atendimento com hora marcada, cortes clássicos e modernos e barboterapia tradicional.",
    },
    tema: {
      dark: true,
      bg: "#141210",
      surface: "#1C1916",
      card: "#211D19",
      border: "#342D26",
      text: "#F5EFE6",
      textMuted: "#B7AA9A",
      accent: "#C8935B",
      accentContrast: "#141210",
      ctaBg: "#C8935B",
      ctaText: "#141210",
      darkSectionBg: "#0E0C0B",
      darkSectionText: "#F5EFE6",
    },
    contato: {
      whatsappNumero: "5500999990000",
      whatsappExibicao: "(00) 99999-0000 (Ilustrativo)",
      mensagemPadrao:
        "Olá! Gostaria de agendar um horário na Barbearia Navalha & Cedro. Quais horários estão disponíveis?",
      instagramHandle: "@navalhaecedro.demo",
      instagramUrl: "https://www.instagram.com/",
      enderecoLinha1: "Av. dos Pinheiros, 312 — Loja 01",
      enderecoLinha2: "Centro • Cidade Exemplo — SP",
      cep: "CEP 00000-000",
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Barbearia+Sao+Paulo+SP",
    },
    horarios: [
      { dias: "Terça a Sexta", horario: "09h00 às 20h30" },
      { dias: "Sábado", horario: "08h30 às 18h00" },
      { dias: "Domingo e Segunda", horario: "Fechado" },
    ],
    hero: {
      eyebrow: "Barbearia Clássica • Hora Marcada",
      titulo: "Corte preciso, barba alinhada e tradição em cada detalhe.",
      subtitulo:
        "Um espaço pensado para quem valoriza pontualidade, acabamento impecável e um atendimento sem pressa.",
      ctaPrincipal: "Agendar pelo WhatsApp",
      ctaSecundario: "Ver Serviços",
      imagem: "/images/barbearia/hero.jpg",
      destaques: [
        { titulo: "Toalha Quente", subtitulo: "Ritual tradicional" },
        { titulo: "Hora Marcada", subtitulo: "Sem fila de espera" },
        { titulo: "Visagismo", subtitulo: "Acabamento sob medida" },
      ],
    },
    catalogo: {
      eyebrow: "Serviços & Combos",
      titulo: "Cuidado masculino com técnica e acabamento limpo.",
      subtitulo:
        "Escolha o serviço desejado e solicite seu horário diretamente pelo WhatsApp.",
      labelBotaoItem: "Agendar serviço",
      itens: [
        {
          id: "corte-classico",
          nome: "Corte Masculino & Finalização",
          categoria: "Cortes",
          descricao: "Corte na tesoura ou degradê navalhado, lavagem e finalização com pomada.",
          detalhe: "45 min",
          precoIlustrativo: "R$ 75",
          imagem: "/images/barbearia/corte.jpg",
        },
        {
          id: "barboterapia",
          nome: "Barboterapia com Toalha Quente",
          categoria: "Barba",
          descricao: "Alinhamento na navalha, óleo essencial, espuma quente e pós-barba calmante.",
          detalhe: "40 min",
          precoIlustrativo: "R$ 65",
          imagem: "/images/barbearia/barba.jpg",
        },
        {
          id: "combo-completo",
          nome: "Combo Corte + Barba Completa",
          categoria: "Combos",
          descricao: "Experiência completa de corte personalizado + barboterapia com toalha quente.",
          detalhe: "1h20",
          precoIlustrativo: "R$ 125",
          imagem: "/images/barbearia/corte.jpg",
        },
        {
          id: "acabamento-sobrancelha",
          nome: "Pezinho & Sobrancelha na Navalha",
          categoria: "Acabamento",
          descricao: "Manutenção rápida de contornos e limpeza natural da sobrancelha.",
          detalhe: "20 min",
          precoIlustrativo: "R$ 35",
          imagem: "/images/barbearia/barba.jpg",
        },
      ],
    },
    sobre: {
      eyebrow: "Nossa Proposta",
      titulo: "Tradição de barbearia clássica com conforto contemporâneo.",
      paragrafos: [
        "A Navalha & Cedro resgata o cuidado minucioso das barbearias tradicionais em um ambiente calmo, organizado e pontual.",
        "Cada atendimento começa com uma conversa rápida sobre estilo e rotina, garantindo um corte que mantém o caimento limpo por semanas.",
      ],
      diferenciais: [
        { titulo: "Pontualidade real", descricao: "Agenda organizada para respeitar o seu tempo." },
        { titulo: "Produtos selecionados", descricao: "Óleos, balms e pomadas de linha profissional." },
        { titulo: "Café & cortesia", descricao: "Ambiente agradável para relaxar durante o atendimento." },
      ],
      imagem: "/images/barbearia/barba.jpg",
    },
    galeria: [
      { titulo: "Ambiente em Madeira & Couro", categoria: "Espaço", imagem: "/images/barbearia/hero.jpg" },
      { titulo: "Corte Degradê & Barba", categoria: "Cortes", imagem: "/images/barbearia/corte.jpg" },
      { titulo: "Ritual de Barboterapia", categoria: "Barba", imagem: "/images/barbearia/barba.jpg" },
    ],
    depoimentos: [
      {
        id: "b1",
        nome: "Rafael M.",
        referencia: "Combo Corte + Barba",
        texto: "Pontualidade exemplar e acabamento impecável. Melhor ritual de toalha quente da região.",
      },
      {
        id: "b2",
        nome: "Lucas T.",
        referencia: "Corte Masculino",
        texto: "Ambiente muito bem cuidado, sem correria e fácil de agendar direto pelo WhatsApp.",
      },
      {
        id: "b3",
        nome: "André S.",
        referencia: "Barboterapia",
        texto: "Atenção aos detalhes que faz toda a diferença. Recomendo para quem busca padrão alto.",
      },
    ],
  },

  estetica: {
    slug: "estetica",
    modoDemonstracao: true,
    tipoAcao: "agendamento",
    marca: {
      monograma: "LD",
      nome: "Lumina Derme",
      subtitulo: "Estética Avançada & Bem-Estar",
      tagline: "Protocolos personalizados para uma pele saudável, luminosa e equilibrada.",
      descricaoCurta:
        "Clínica de estética facial e corporal com avaliação individual, ambiente sereno e cuidados baseados na saúde da pele.",
    },
    tema: {
      bg: "#F7F9F7",
      surface: "#EBF0EC",
      card: "#FFFFFF",
      border: "#DCE5DE",
      text: "#1F2A24",
      textMuted: "#58675F",
      accent: "#5B7B6B",
      accentContrast: "#FFFFFF",
      ctaBg: "#1F2A24",
      ctaText: "#F7F9F7",
      darkSectionBg: "#1F2A24",
      darkSectionText: "#F7F9F7",
    },
    contato: {
      whatsappNumero: "5500999990000",
      whatsappExibicao: "(00) 99999-0000 (Ilustrativo)",
      mensagemPadrao:
        "Olá! Gostaria de agendar uma avaliação ou protocolo na Clínica Lumina Derme.",
      instagramHandle: "@luminaderme.demo",
      instagramUrl: "https://www.instagram.com/",
      enderecoLinha1: "Rua das Palmeiras, 890 — Conj. 304",
      enderecoLinha2: "Vila Nova • Cidade Exemplo — SP",
      cep: "CEP 00000-000",
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Clinica+Estetica+Sao+Paulo+SP",
    },
    horarios: [
      { dias: "Segunda a Sexta", horario: "08h30 às 19h30" },
      { dias: "Sábado", horario: "09h00 às 14h00" },
      { dias: "Domingo", horario: "Fechado" },
    ],
    hero: {
      eyebrow: "Estética Facial & Corporal • Atendimento Individual",
      titulo: "Cuidado inteligente para revelar a luminosidade natural da sua pele.",
      subtitulo:
        "Protocolos personalizados, ambiente sereno e acompanhamento próximo para resultados naturais e seguros.",
      ctaPrincipal: "Agendar pelo WhatsApp",
      ctaSecundario: "Conhecer Protocolos",
      imagem: "/images/estetica/hero.jpg",
      destaques: [
        { titulo: "Avaliação Individual", subtitulo: "Plano sob medida" },
        { titulo: "Dermocosméticos", subtitulo: "Ativos selecionados" },
        { titulo: "Ambiente Sereno", subtitulo: "Conforto e privacidade" },
      ],
    },
    catalogo: {
      eyebrow: "Protocolos",
      titulo: "Tratamentos pensados para a saúde e o equilíbrio da pele.",
      subtitulo:
        "Selecione o protocolo de interesse e converse diretamente com nossa equipe pelo WhatsApp.",
      labelBotaoItem: "Solicitar agendamento",
      itens: [
        {
          id: "limpeza-profunda",
          nome: "Limpeza de Pele Profunda & Calmante",
          categoria: "Facial",
          descricao: "Higienização completa, extração delicada e máscara hidratante revitalizante.",
          detalhe: "1h15",
          precoIlustrativo: "R$ 190",
          imagem: "/images/estetica/facial.jpg",
        },
        {
          id: "revitalizacao-glow",
          nome: "Protocolo Hidratação & Viço",
          categoria: "Facial",
          descricao: "Reposição de ácido hialurônico e antioxidantes para luminosidade imediata.",
          detalhe: "1h",
          precoIlustrativo: "R$ 230",
          imagem: "/images/estetica/ritual.jpg",
        },
        {
          id: "drenagem-linfatica",
          nome: "Drenagem Linfática Manual",
          categoria: "Corporal",
          descricao: "Técnica suave para alívio de retenção, leveza corporal e bem-estar.",
          detalhe: "1h",
          precoIlustrativo: "R$ 170",
          imagem: "/images/estetica/hero.jpg",
        },
        {
          id: "massagem-relaxante",
          nome: "Ritual Relaxante Aromático",
          categoria: "Bem-Estar",
          descricao: "Massagem corporal com óleos botânicos aquecidos para alívio de tensões.",
          detalhe: "1h",
          precoIlustrativo: "R$ 185",
          imagem: "/images/estetica/ritual.jpg",
        },
      ],
    },
    sobre: {
      eyebrow: "Sobre a Clínica",
      titulo: "Estética com calma, escuta e respeito à sua pele.",
      paragrafos: [
        "Na Lumina Derme, cada protocolo é definido após uma avaliação cuidadosa das necessidades reais da sua pele e da sua rotina.",
        "Nosso espaço foi projetado para oferecer tranquilidade, privacidade e excelência técnica em cada sessão.",
      ],
      diferenciais: [
        { titulo: "Escuta ativa", descricao: "Entendemos seus objetivos antes de propor qualquer protocolo." },
        { titulo: "Biossegurança rigorosa", descricao: "Ambiente higienizado e materiais esterilizados." },
        { titulo: "Resultados naturais", descricao: "Foco em saúde, textura e bem-estar duradouro." },
      ],
      imagem: "/images/estetica/facial.jpg",
    },
    galeria: [
      { titulo: "Sala de Atendimento", categoria: "Ambiente", imagem: "/images/estetica/hero.jpg" },
      { titulo: "Cuidado Facial Personalizado", categoria: "Facial", imagem: "/images/estetica/facial.jpg" },
      { titulo: "Ativos Botânicos & Rituais", categoria: "Protocolos", imagem: "/images/estetica/ritual.jpg" },
    ],
    depoimentos: [
      {
        id: "e1",
        nome: "Camila P.",
        referencia: "Limpeza de Pele",
        texto: "A limpeza de pele mais delicada que já fiz. Saí com a pele super calma e luminosa.",
      },
      {
        id: "e2",
        nome: "Juliana V.",
        referencia: "Drenagem Linfática",
        texto: "Clínica silenciosa, cheirosa e muito organizada. Um momento real de descanso na semana.",
      },
      {
        id: "e3",
        nome: "Patrícia A.",
        referencia: "Protocolo Viço",
        texto: "Atendimento atencioso e transparente. Explicam cada etapa com muita clareza.",
      },
    ],
  },

  unhas: {
    slug: "unhas",
    modoDemonstracao: true,
    tipoAcao: "agendamento",
    marca: {
      monograma: "VV",
      nome: "Véu & Verniz",
      subtitulo: "Studio de Unhas & Spa",
      tagline: "Acabamento delicado, resistência natural e cuidado minucioso.",
      descricaoCurta:
        "Studio especializado em esmaltação em gel, alongamento natural, blindagem e spa das mãos e pés.",
    },
    tema: {
      bg: "#FDF8F6",
      surface: "#F6EAE6",
      card: "#FFFFFF",
      border: "#ECDAD4",
      text: "#2E2324",
      textMuted: "#6F5D5E",
      accent: "#B57676",
      accentContrast: "#FFFFFF",
      ctaBg: "#2E2324",
      ctaText: "#FDF8F6",
      darkSectionBg: "#2E2324",
      darkSectionText: "#FDF8F6",
    },
    contato: {
      whatsappNumero: "5500999990000",
      whatsappExibicao: "(00) 99999-0000 (Ilustrativo)",
      mensagemPadrao:
        "Olá! Gostaria de agendar um horário no Studio Véu & Verniz.",
      instagramHandle: "@veueverniz.demo",
      instagramUrl: "https://www.instagram.com/",
      enderecoLinha1: "Alameda das Rosas, 215 — Sala 05",
      enderecoLinha2: "Bela Vista • Cidade Exemplo — SP",
      cep: "CEP 00000-000",
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Studio+Unhas+Sao+Paulo+SP",
    },
    horarios: [
      { dias: "Terça a Sexta", horario: "09h00 às 19h30" },
      { dias: "Sábado", horario: "09h00 às 17h30" },
      { dias: "Domingo e Segunda", horario: "Fechado" },
    ],
    hero: {
      eyebrow: "Nail Design • Biossegurança & Acabamento Fino",
      titulo: "Unhas delicadas, resistentes e com acabamento natural.",
      subtitulo:
        "Alongamento fino, esmaltação em gel de alta durabilidade e spa das mãos em um ambiente acolhedor.",
      ctaPrincipal: "Agendar pelo WhatsApp",
      ctaSecundario: "Ver Serviços",
      imagem: "/images/unhas/hero.jpg",
      destaques: [
        { titulo: "Acabamento Fino", subtitulo: "Aspecto super natural" },
        { titulo: "Autoclave", subtitulo: "Materiais esterilizados" },
        { titulo: "Alta Duração", subtitulo: "Brilho por semanas" },
      ],
    },
    catalogo: {
      eyebrow: "Menu de Unhas",
      titulo: "Técnicas atuais para mãos e pés sempre impecáveis.",
      subtitulo:
        "Toque no serviço desejado para consultar horários diretamente no WhatsApp.",
      labelBotaoItem: "Agendar horário",
      itens: [
        {
          id: "esmaltacao-gel",
          nome: "Esmaltação em Gel",
          categoria: "Gel",
          descricao: "Cuticulagem cuidadosa, preparação da lâmina e brilho intenso por até 20 dias.",
          detalhe: "1h",
          precoIlustrativo: "R$ 95",
          imagem: "/images/unhas/gel.jpg",
        },
        {
          id: "alongamento-natural",
          nome: "Alongamento em Fibra / Gel Fino",
          categoria: "Alongamento",
          descricao: "Estrutura leve, curvatura elegante e acabamento natural no formato escolhido.",
          detalhe: "2h15",
          precoIlustrativo: "R$ 210",
          imagem: "/images/unhas/gel.jpg",
        },
        {
          id: "blindagem-diamante",
          nome: "Blindagem & Fortalecimento",
          categoria: "Tratamento",
          descricao: "Camada protetora ultrafina ideal para quem deseja deixar as unhas naturais crescerem.",
          detalhe: "1h15",
          precoIlustrativo: "R$ 125",
          imagem: "/images/unhas/spa.jpg",
        },
        {
          id: "spa-maos-pes",
          nome: "Spa Completo Mãos & Pés",
          categoria: "Spa",
          descricao: "Esfoliação suave, hidratação profunda, cuticulagem e esmaltação tradicional.",
          detalhe: "1h30",
          precoIlustrativo: "R$ 115",
          imagem: "/images/unhas/spa.jpg",
        },
      ],
    },
    sobre: {
      eyebrow: "Nosso Studio",
      titulo: "Delicadeza técnica e cuidado com a saúde das suas unhas.",
      paragrafos: [
        "No Studio Véu & Verniz, priorizamos a integridade da unha natural com preparação suave, produtos de alta qualidade e acabamento refinado.",
        "Cada atendimento é feito com calma, higiene rigorosa e paleta selecionada de tons clássicos e contemporâneos.",
      ],
      diferenciais: [
        { titulo: "Paleta curada", descricao: "Nudes, leitosos, clássicos e cores da estação." },
        { titulo: "Higiene hospitalar", descricao: "Instrumentais esterilizados em autoclave a cada cliente." },
        { titulo: "Conforto", descricao: "Espaço iluminado e atendimento pontual." },
      ],
      imagem: "/images/unhas/spa.jpg",
    },
    galeria: [
      { titulo: "Interior do Studio", categoria: "Ambiente", imagem: "/images/unhas/hero.jpg" },
      { titulo: "Alongamento Amendoado Milky", categoria: "Gel", imagem: "/images/unhas/gel.jpg" },
      { titulo: "Ritual Spa das Mãos", categoria: "Spa", imagem: "/images/unhas/spa.jpg" },
    ],
    depoimentos: [
      {
        id: "u1",
        nome: "Larissa G.",
        referencia: "Alongamento Fino",
        texto: "Ficou tão natural que ninguém acredita que é alongamento. Dura muito sem descolar.",
      },
      {
        id: "u2",
        nome: "Isabela F.",
        referencia: "Esmaltação em Gel",
        texto: "Studio lindo, limpo e super pontual. A esmaltação em gel ficou perfeita por três semanas.",
      },
      {
        id: "u3",
        nome: "Renata D.",
        referencia: "Spa Mãos & Pés",
        texto: "Atendimento carinhoso e acabamento impecável. Já virei cliente fixa.",
      },
    ],
  },

  pizzaria: {
    slug: "pizzaria",
    modoDemonstracao: true,
    tipoAcao: "pedido",
    opcoesExtrasPedido: [
      "Borda recheada (Catupiry)",
      "Azeite trufado à parte",
      "Sem cebola",
      "Cortar em 8 fatias",
      "Retirada no balcão",
    ],
    marca: {
      monograma: "FP",
      nome: "Forneria Pietra",
      subtitulo: "Pizzaria Artesanal",
      tagline: "Massa de longa fermentação, forno a lenha e ingredientes selecionados.",
      descricaoCurta:
        "Pizzaria artesanal de inspiração napolitana com massa leve de 48h de fermentação e pedido rápido pelo WhatsApp.",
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
      whatsappNumero: "5500999990000",
      whatsappExibicao: "(00) 99999-0000 (Ilustrativo)",
      mensagemPadrao:
        "Olá! Gostaria de fazer um pedido na Forneria Pietra.",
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
    hero: {
      eyebrow: "Forno a Lenha • Fermentação Natural 48h",
      titulo: "Pizza artesanal de massa leve, borda aerada e sabor inesquecível.",
      subtitulo:
        "Preparada na hora com tomate italiano, queijos frescos e ingredientes selecionados. Peça para delivery ou retirada.",
      ctaPrincipal: "Pedir pelo WhatsApp",
      ctaSecundario: "Ver Cardápio",
      imagem: "/images/pizzaria/hero.jpg",
      destaques: [
        { titulo: "48h de Fermentação", subtitulo: "Massa leve e digerível" },
        { titulo: "Forno a Lenha", subtitulo: "Assada a 450°C" },
        { titulo: "Delivery & Salão", subtitulo: "Pedido direto no WhatsApp" },
      ],
    },
    catalogo: {
      eyebrow: "Cardápio Artesanal",
      titulo: "Nossos sabores preparados na hora.",
      subtitulo:
        "Escolha sua pizza favorita e envie o pedido diretamente pelo WhatsApp.",
      labelBotaoItem: "Pedir esta pizza",
      itens: [
        {
          id: "margherita-pietra",
          nome: "Margherita Classica",
          categoria: "Clássicas",
          descricao: "Molho de tomate pelati, mozzarella fior di latte, manjericão fresco e azeite extravirgem.",
          detalhe: "Individual / Grande",
          precoIlustrativo: "R$ 68,00",
          precoCentavos: 6800,
          imagem: "/images/pizzaria/hero.jpg",
        },
        {
          id: "parma-rucula",
          nome: "Parma, Rúcula & Grana",
          categoria: "Especiais",
          descricao: "Presunto cru italiano, folhas frescas de rúcula, lascas de parmesão e fio de azeite.",
          detalhe: "Individual / Grande",
          precoIlustrativo: "R$ 86,00",
          precoCentavos: 8600,
          imagem: "/images/pizzaria/sabores.jpg",
        },
        {
          id: "calabresa-artesanal",
          nome: "Calabresa Artesanal & Cebola Roxa",
          categoria: "Clássicas",
          descricao: "Linguiça calabresa curada fatiada fina, cebola roxa marinada e orégano fresco.",
          detalhe: "Individual / Grande",
          precoIlustrativo: "R$ 74,00",
          precoCentavos: 7400,
          imagem: "/images/pizzaria/hero.jpg",
        },
        {
          id: "quattro-formaggi",
          nome: "Quattro Formaggi & Mel Trufado",
          categoria: "Especiais",
          descricao: "Mozzarella, gorgonzola dolce, fontina e parmesão finalizados com toque de mel.",
          detalhe: "Individual / Grande",
          precoIlustrativo: "R$ 84,00",
          precoCentavos: 8400,
          imagem: "/images/pizzaria/sabores.jpg",
        },
      ],
    },
    sobre: {
      eyebrow: "Nossa Forneria",
      titulo: "Respeito ao tempo da massa e ao frescor dos ingredientes.",
      paragrafos: [
        "Na Forneria Pietra, nossa massa descansa por 48 horas antes de ir ao forno a lenha, resultando em uma pizza leve, aromática e com borda crocante por fora e macia por dentro.",
        "Recebemos no salão e também enviamos quentinha para a sua casa com embalagem térmica.",
      ],
      diferenciais: [
        { titulo: "Farinha italiana", descricao: "Blend selecionado para leveza e textura autêntica." },
        { titulo: "Molho da casa", descricao: "Tomates maduros preparados diariamente sem conservantes." },
        { titulo: "Pedido descomplicado", descricao: "Atendimento rápido direto pelo WhatsApp." },
      ],
      imagem: "/images/pizzaria/ambiente.jpg",
    },
    galeria: [
      { titulo: "Margherita Saindo do Forno", categoria: "Clássicas", imagem: "/images/pizzaria/hero.jpg" },
      { titulo: "Parma & Rúcula Fresca", categoria: "Especiais", imagem: "/images/pizzaria/sabores.jpg" },
      { titulo: "Nosso Salão Acolhedor", categoria: "Ambiente", imagem: "/images/pizzaria/ambiente.jpg" },
    ],
    depoimentos: [
      {
        id: "p1",
        nome: "Thiago B.",
        referencia: "Margherita Classica",
        texto: "A massa é absurdamente leve e chega quentinha. Dá para sentir a qualidade dos ingredientes.",
      },
      {
        id: "p2",
        nome: "Aline C.",
        referencia: "Parma & Rúcula",
        texto: "Pedimos pelo WhatsApp e foi super rápido. Melhor pizza artesanal do bairro.",
      },
      {
        id: "p3",
        nome: "Eduardo N.",
        referencia: "Quattro Formaggi",
        texto: "Ambiente super agradável para jantar em família e atendimento excelente.",
      },
    ],
  },

  acai: {
    slug: "acai",
    modoDemonstracao: true,
    tipoAcao: "pedido",
    opcoesExtrasPedido: [
      "Morango fresco",
      "Banana fatiada",
      "Granola artesanal",
      "Leite em pó",
      "Mel puro",
      "Paçoca crocante",
      "Leite condensado",
      "Opção zero açúcar",
    ],
    marca: {
      monograma: "AN",
      nome: "Açaí Nativo",
      subtitulo: "Açaí Artesanal & Gelatos",
      tagline: "Cremosidade de verdade, frutas frescas do dia e acompanhamentos selecionados.",
      descricaoCurta:
        "Açaiteria artesanal com polpa pura cremosa, frutas cortadas na hora, granolas crocantes e pedido direto no WhatsApp.",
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
      whatsappNumero: "5500999990000",
      whatsappExibicao: "(00) 99999-0000 (Ilustrativo)",
      mensagemPadrao:
        "Olá! Gostaria de fazer um pedido na Casa do Açaí Nativo.",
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
    hero: {
      eyebrow: "Açaí Puro & Cremoso • Frutas Frescas",
      titulo: "Açaí artesanal super cremoso, montado do seu jeito.",
      subtitulo:
        "Polpa selecionada sem cristais de gelo, frutas cortadas na hora e acompanhamentos crocantes. Peça pelo WhatsApp.",
      ctaPrincipal: "Pedir pelo WhatsApp",
      ctaSecundario: "Ver Cardápio",
      imagem: "/images/acai/hero.jpg",
      destaques: [
        { titulo: "Ultra Cremoso", subtitulo: "Polpa pura selecionada" },
        { titulo: "Frutas do Dia", subtitulo: "Cortadas na hora" },
        { titulo: "Entrega Rápida", subtitulo: "Embalagem térmica" },
      ],
    },
    catalogo: {
      eyebrow: "Tamanhos & Combinações",
      titulo: "Escolha sua taça ou copo e peça em segundos.",
      subtitulo:
        "Toque na opção desejada para iniciar seu pedido diretamente pelo WhatsApp.",
      labelBotaoItem: "Pedir esta opção",
      itens: [
        {
          id: "acai-300",
          nome: "Copo 300ml — Monte do Seu Jeito",
          categoria: "Copos",
          descricao: "Açaí cremoso + 3 acompanhamentos à escolha (frutas frescas, granola, leite em pó ou mel).",
          detalhe: "300 ml",
          precoIlustrativo: "R$ 19,00",
          precoCentavos: 1900,
          imagem: "/images/acai/taca.jpg",
        },
        {
          id: "acai-500",
          nome: "Copo 500ml — Mais Pedido",
          categoria: "Copos",
          descricao: "Açaí artesanal super cremoso + 4 acompanhamentos selecionados à sua escolha.",
          detalhe: "500 ml",
          precoIlustrativo: "R$ 27,00",
          precoCentavos: 2700,
          imagem: "/images/acai/taca.jpg",
        },
        {
          id: "bowl-tropical",
          nome: "Bowl Tropical Especial",
          categoria: "Bowls",
          descricao: "Açaí puro servido com morango, banana, kiwi, granola artesanal dourada e mel puro.",
          detalhe: "450 ml",
          precoIlustrativo: "R$ 32,00",
          precoCentavos: 3200,
          imagem: "/images/acai/hero.jpg",
        },
        {
          id: "barca-familia",
          nome: "Combo 1 Litro para Compartilhar",
          categoria: "Combos",
          descricao: "1 litro de açaí cremoso com potinhos separados de frutas frescas e acompanhamentos.",
          detalhe: "1 Litro",
          precoIlustrativo: "R$ 54,00",
          precoCentavos: 5400,
          imagem: "/images/acai/hero.jpg",
        },
      ],
    },
    sobre: {
      eyebrow: "Nosso Açaí",
      titulo: "Sabor autêntico, textura aveludada e ingredientes frescos.",
      paragrafos: [
        "Na Casa do Açaí Nativo, trabalhamos com polpa de alta concentração, garantindo cremosidade real e sabor equilibrado sem excesso de açúcar.",
        "Nossas frutas são higienizadas e cortadas diariamente para manter frescor em cada copo ou bowl.",
      ],
      diferenciais: [
        { titulo: "Sem cristais de gelo", descricao: "Textura cremosa do início ao fim." },
        { titulo: "Opção zero açúcar", descricao: "Disponível em todos os tamanhos sob consulta." },
        { titulo: "Pedido rápido", descricao: "Escolha e peça em poucos cliques pelo WhatsApp." },
      ],
      imagem: "/images/acai/ambiente.jpg",
    },
    galeria: [
      { titulo: "Bowls com Frutas Frescas", categoria: "Bowls", imagem: "/images/acai/hero.jpg" },
      { titulo: "Camadas Cremosas", categoria: "Copos", imagem: "/images/acai/taca.jpg" },
      { titulo: "Nosso Espaço", categoria: "Ambiente", imagem: "/images/acai/ambiente.jpg" },
    ],
    depoimentos: [
      {
        id: "a1",
        nome: "Gabriela M.",
        referencia: "Bowl Tropical",
        texto: "Açaí super cremoso e frutas realmente frescas. Chegou geladinho em casa.",
      },
      {
        id: "a2",
        nome: "Matheus R.",
        referencia: "Copo 500ml",
        texto: "A granola artesanal faz toda diferença e o atendimento no WhatsApp é muito ágil.",
      },
      {
        id: "a3",
        nome: "Carolina S.",
        referencia: "Combo 1 Litro",
        texto: "Os acompanhamentos vêm separados e tudo muito bem embalado. Excelente padrão.",
      },
    ],
  },

  eventos: {
    slug: "eventos",
    modoDemonstracao: true,
    tipoAcao: "agendamento",
    marca: {
      monograma: "MV",
      nome: "Maison Verbena",
      subtitulo: "Gastronomia & Eventos",
      tagline: "Alta gastronomia, mesas postas autorais e serviço de salão impecável.",
      descricaoCurta:
        "Buffet de alto padrão para casamentos, recepções intimistas e eventos corporativos, unindo gastronomia refinada, mesas postas e equipe completa de garçons e maître.",
    },
    tema: {
      bg: "#F9F6F0",
      surface: "#EFE9DE",
      card: "#FFFFFF",
      border: "#E2D8C7",
      text: "#1F1B18",
      textMuted: "#645A50",
      accent: "#A88952",
      accentContrast: "#FFFFFF",
      ctaBg: "#1F1B18",
      ctaText: "#F9F6F0",
      darkSectionBg: "#1A1917",
      darkSectionText: "#F9F6F0",
    },
    contato: {
      whatsappNumero: "5500999990000",
      whatsappExibicao: "(00) 99999-0000 (Ilustrativo)",
      mensagemPadrao:
        "Olá! Gostaria de solicitar uma proposta personalizada da Maison Verbena para o meu evento.",
      instagramHandle: "@maisonverbena.eventos",
      instagramUrl: "https://www.instagram.com/",
      enderecoLinha1: "Alameda das Magnólias, 740 — Espaço Degustação",
      enderecoLinha2: "Jardim Europa • Cidade Exemplo — SP",
      cep: "CEP 00000-000",
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Jardim+Europa+Sao+Paulo+SP",
    },
    horarios: [
      { dias: "Atendimento & Degustação", horario: "Segunda a Sexta, 09h às 19h" },
      { dias: "Realização de Eventos", horario: "Todos os dias sob reserva" },
    ],
    hero: {
      eyebrow: "Alta Gastronomia • Mesas Postas • Serviço de Garçons",
      titulo: "Recepções memoráveis com gastronomia autoral e serviço impecável.",
      subtitulo:
        "Do menu empratado às ilhas gastronômicas, cuidamos da mesa posta com porcelanas e cristais e de toda a equipe de garçons e maître para você apenas celebrar.",
      ctaPrincipal: "Solicitar Orçamento no WhatsApp",
      ctaSecundario: "Conhecer Experiências",
      imagem: "/images/eventos/hero.jpg",
      destaques: [
        { titulo: "Alta Gastronomia", subtitulo: "Menus autorais" },
        { titulo: "Mesas Postas", subtitulo: "Louças, cristais e flores" },
        { titulo: "Garçons & Maître", subtitulo: "Serviço de salão completo" },
      ],
    },
    catalogo: {
      eyebrow: "Experiências & Formatos",
      titulo: "Cada evento desenhado sob medida nos mínimos detalhes.",
      subtitulo:
        "Escolha o formato ideal para sua celebração e solicite uma proposta personalizada pelo WhatsApp.",
      labelBotaoItem: "Solicitar orçamento",
      itens: [
        {
          id: "jantar-empratado",
          nome: "Jantar Empratado em 3 Tempos",
          categoria: "Alta Gastronomia",
          descricao:
            "Entrada, prato principal e sobremesa finalizados na hora pelo chef, servidos à mesa por garçons uniformizados.",
          detalhe: "A partir de 20 convidados",
          precoIlustrativo: "Sob consulta",
          imagem: "/images/eventos/mesa-posta.jpg",
        },
        {
          id: "ilha-gastronomica",
          nome: "Ilha Gastronômica & Antepastos",
          categoria: "Coquetel",
          descricao:
            "Curadoria de queijos finos, charcutaria artesanal, finger foods quentes e frios montados em travessas nobres.",
          detalhe: "A partir de 30 convidados",
          precoIlustrativo: "Sob consulta",
          imagem: "/images/eventos/garcom.jpg",
        },
        {
          id: "buffet-rechaud",
          nome: "Buffet Clássico em Réchauds Nobres",
          categoria: "Alta Gastronomia",
          descricao:
            "Estação quente completa com pratos contemporâneos, guarnições refinadas e reposição contínua pela brigada.",
          detalhe: "A partir de 40 convidados",
          precoIlustrativo: "Sob consulta",
          imagem: "/images/eventos/gastronomia.jpg",
        },
        {
          id: "mesa-posta-salao",
          nome: "Mesa Posta Completa + Equipe de Garçons",
          categoria: "Salão & Mesa Posta",
          descricao:
            "Montagem com sousplats, porcelanas, taças de cristal, guardanapos de linho, arranjos florais, maître e garçons.",
          detalhe: "Serviço completo",
          precoIlustrativo: "Sob consulta",
          imagem: "/images/eventos/hero.jpg",
        },
      ],
    },
    sobre: {
      eyebrow: "Nosso Padrão",
      titulo: "Hospitalidade refinada para casamentos, jantares e corporativos.",
      paragrafos: [
        "A Maison Verbena une cozinha contemporânea de alto nível, estética impecável de mesa posta e uma brigada treinada de garçons e maîtres para conduzir o salão com discrição e elegância.",
        "Atendemos desde jantares intimistas em residência até recepções corporativas e celebrações sociais completas — sempre com planejamento personalizado.",
      ],
      diferenciais: [
        { titulo: "Brigada uniformizada", descricao: "Garçons, copeiros e maître experientes." },
        { titulo: "Acervo próprio", descricao: "Porcelanas finas, cristais, talheres e linho." },
        { titulo: "Menu sob medida", descricao: "Degustação prévia e adaptações alimentares." },
      ],
      imagem: "/images/eventos/mesa-posta.jpg",
    },
    galeria: [
      { titulo: "Mesa Posta com Cristais & Flores", categoria: "Mesa Posta", imagem: "/images/eventos/hero.jpg" },
      { titulo: "Jantar Empratado à Luz de Velas", categoria: "Alta Gastronomia", imagem: "/images/eventos/mesa-posta.jpg" },
      { titulo: "Estação de Buffet & Réchauds", categoria: "Buffet", imagem: "/images/eventos/gastronomia.jpg" },
    ],
    depoimentos: [
      {
        id: "ev1",
        nome: "Helena & Ricardo",
        referencia: "Jantar de Casamento Intimista",
        texto: "A mesa posta parecia saída de revista e os garçons conduziram todo o jantar com uma elegância impecável.",
      },
      {
        id: "ev2",
        nome: "Marina B.",
        referencia: "Recepção Corporativa",
        texto: "Comida quente, apresentação refinada e zero preocupação para nossa equipe. Todos os convidados elogiaram.",
      },
      {
        id: "ev3",
        nome: "cláudia M.",
        referencia: "Aniversário em Casa",
        texto: "Transformaram minha sala de jantar em um restaurante estrelado. Serviço de salão nota dez.",
      },
    ],
  },
};
