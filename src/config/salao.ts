export interface ServicoSalao {
  id: string;
  nome: string;
  categoria: "Cabelos" | "Coloração & Mechas" | "Tratamentos" | "Penteados & Eventos" | "Mãos & Pés";
  descricao: string;
  duracao: string;
  precoIlustrativo: string;
  imagem: string;
  destaque?: boolean;
}

export interface ProfissionalSalao {
  id: string;
  nome: string;
  especialidade: string;
  descricao: string;
  imagem: string;
}

export interface ItemGaleriaSalao {
  id: string;
  titulo: string;
  categoria: string;
  imagem: string;
  proporcao?: "tall" | "wide" | "square";
}

export interface DepoimentoSalao {
  id: string;
  nome: string;
  servico: string;
  texto: string;
}

export interface HorarioFuncionamento {
  dias: string;
  horario: string;
}

/**
 * CONFIGURAÇÃO CENTRALIZADA DO SALÃO DE BELEZA (DEMONSTRAÇÃO)
 * -----------------------------------------------------------
 * Para adaptar este site para um salão real, basta substituir os valores abaixo.
 * Nenhum dado fictício fica espalhado pelos componentes visuais.
 */
export const SALAO_CONFIG = {
  // Flag de aviso demonstrativo (altere para false ao publicar para um cliente real)
  modoDemonstracao: true,
  avisoDemonstracao:
    "Demonstração ilustrativa — nomes, valores, equipe, depoimentos e contatos são fictícios e totalmente personalizáveis.",

  marca: {
    nome: "Maison Lumière",
    subtitulo: "Atelier de Beleza & Cabelos",
    tagline: "Beleza natural, técnica apurada e cuidado em cada detalhe.",
    descricaoCurta:
      "Um refúgio contemporâneo dedicado à saúde dos fios, à coloração luminosa e a rituais personalizados de beleza.",
    anoFundacao: "2019",
  },

  // Paleta de referência (alinhada ao tema editorial)
  cores: {
    fundo: "#FAF7F2",
    superficie: "#F2EBE1",
    textoPrincipal: "#2A2420",
    textoSecundario: "#6B5E54",
    acento: "#B59461",
    acentoEscuro: "#967647",
  },

  contato: {
    /**
     * ATENÇÃO: Número fictício de demonstração.
     * Substitua pelo WhatsApp comercial real (apenas dígitos, com DDI 55 + DDD).
     * Exemplo: "5511999999999"
     */
    whatsappNumero: "5500999990000",
    whatsappExibicao: "(00) 99999-0000 (Número ilustrativo)",
    mensagemPadrao:
      "Olá! Gostaria de solicitar um agendamento na Maison Lumière. Poderiam me informar os horários disponíveis?",

    /**
     * ATENÇÃO: Perfil ilustrativo de demonstração.
     * Substitua pelo @ e URL reais do Instagram do salão.
     */
    instagramHandle: "@maisonlumiere.atelier",
    instagramUrl: "https://www.instagram.com/",

    email: "contato@maisonlumiere-demo.exemplo",

    /**
     * ATENÇÃO: Endereço fictício de demonstração.
     */
    enderecoLinha1: "Rua das Acácias, 480 — Sala 02",
    enderecoLinha2: "Jardins • Cidade Exemplo — SP",
    cep: "CEP 00000-000",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Jardins+Sao+Paulo+SP",
  },

  horarios: [
    { dias: "Terça a Sexta", horario: "09h00 às 20h00" },
    { dias: "Sábado", horario: "09h00 às 18h00" },
    { dias: "Domingo e Segunda", horario: "Fechado" },
  ] as HorarioFuncionamento[],

  hero: {
    eyebrow: "Atelier de Beleza • Atendimento com Hora Marcada",
    titulo: "Sua beleza revelada com leveza, técnica e sofisticação.",
    subtitulo:
      "Cortes precisos, mechas iluminadas e rituais capilares pensados exclusivamente para o seu estilo e a saúde dos seus fios.",
    ctaPrincipal: "Agendar pelo WhatsApp",
    ctaSecundario: "Conhecer Serviços",
    imagem: "/images/salao/hero-salao.jpg",
    imagemAlt: "Interior iluminado e sofisticado do atelier Maison Lumière",
  },

  servicos: [
    {
      id: "corte-feminino",
      nome: "Corte Feminino & Visagismo",
      categoria: "Cabelos",
      descricao:
        "Consultoria de formato e caimento natural, higienização relaxante e finalização modelada para valorizar seus traços.",
      duracao: "1h",
      precoIlustrativo: "R$ 160",
      imagem: "/images/salao/servico-corte.jpg",
      destaque: true,
    },
    {
      id: "escova-modelada",
      nome: "Escova Modelada & Ondas",
      categoria: "Cabelos",
      descricao:
        "Acabamento polido, movimento leve e proteção térmica de alta performance para o dia a dia ou ocasiões especiais.",
      duracao: "50 min",
      precoIlustrativo: "R$ 95",
      imagem: "/images/salao/servico-corte.jpg",
    },
    {
      id: "mechas-iluminadas",
      nome: "Mechas Iluminadas & Balayage",
      categoria: "Coloração & Mechas",
      descricao:
        "Iluminação sob medida com transição suave, preservação da fibra capilar e tonalização personalizada.",
      duracao: "3h30",
      precoIlustrativo: "a partir de R$ 480",
      imagem: "/images/salao/servico-mechas.jpg",
      destaque: true,
    },
    {
      id: "coloracao-global",
      nome: "Coloração Global & Brilho",
      categoria: "Coloração & Mechas",
      descricao:
        "Cobertura uniforme, nuances sofisticadas e tratamento pós-cor para manter a maciez e o reflexo luminoso.",
      duracao: "2h",
      precoIlustrativo: "a partir de R$ 260",
      imagem: "/images/salao/servico-mechas.jpg",
    },
    {
      id: "hidratacao-ritual",
      nome: "Ritual de Hidratação & Nutrição",
      categoria: "Tratamentos",
      descricao:
        "Terapia capilar com ativos botânicos e massagem craniana para devolver maciez, elasticidade e brilho espelhado.",
      duracao: "1h15",
      precoIlustrativo: "R$ 190",
      imagem: "/images/salao/servico-tratamento.jpg",
      destaque: true,
    },
    {
      id: "reconstrucao-capilar",
      nome: "Reconstrução Profunda dos Fios",
      categoria: "Tratamentos",
      descricao:
        "Reposição intensiva de aminoácidos e lipídios indicada para fios sensibilizados por química ou calor.",
      duracao: "1h30",
      precoIlustrativo: "R$ 240",
      imagem: "/images/salao/servico-tratamento.jpg",
    },
    {
      id: "penteado-eventos",
      nome: "Penteados & Produção para Eventos",
      categoria: "Penteados & Eventos",
      descricao:
        "Coques despojados, semipresos elegantes e ondas clássicas com alta fixação e acabamento impecável.",
      duracao: "1h30",
      precoIlustrativo: "R$ 280",
      imagem: "/images/salao/servico-penteado.jpg",
      destaque: true,
    },
    {
      id: "manicure-pedicure-spa",
      nome: "Manicure & Pedicure Spa",
      categoria: "Mãos & Pés",
      descricao:
        "Cuidado minucioso das unhas e cutículas, esfoliação suave, hidratação e esmaltação clássica ou em gel.",
      duracao: "1h20",
      precoIlustrativo: "R$ 110",
      imagem: "/images/salao/servico-manicure.jpg",
    },
  ] as ServicoSalao[],

  equipe: [
    {
      id: "clara-mendes",
      nome: "Clara Mendes",
      especialidade: "Diretora Criativa & Hairstylist",
      descricao:
        "Especialista em cortes contemporâneos e visagismo, com foco em movimento natural e praticidade no dia a dia.",
      imagem: "/images/salao/equipe-1.jpg",
    },
    {
      id: "helena-duarte",
      nome: "Helena Duarte",
      especialidade: "Especialista em Cor & Mechas",
      descricao:
        "Referência em iluminação suave, loiros champagne e castanhos iluminados com máxima preservação dos fios.",
      imagem: "/images/salao/equipe-2.jpg",
    },
    {
      id: "sofia-alencar",
      nome: "Sofia Alencar",
      especialidade: "Terapia Capilar & Penteados",
      descricao:
        "Dedica-se a protocolos de recuperação capilar e produções sofisticadas para noivas, madrinhas e eventos.",
      imagem: "/images/salao/equipe-3.jpg",
    },
  ] as ProfissionalSalao[],

  galeria: [
    {
      id: "gal-1",
      titulo: "Ambiente do Atelier",
      categoria: "Espaço",
      imagem: "/images/salao/hero-salao.jpg",
      proporcao: "wide",
    },
    {
      id: "gal-2",
      titulo: "Iluminação Champagne",
      categoria: "Mechas",
      imagem: "/images/salao/servico-mechas.jpg",
      proporcao: "tall",
    },
    {
      id: "gal-3",
      titulo: "Corte em Camadas Suaves",
      categoria: "Cabelos",
      imagem: "/images/salao/servico-corte.jpg",
      proporcao: "square",
    },
    {
      id: "gal-4",
      titulo: "Penteado Editorial",
      categoria: "Eventos",
      imagem: "/images/salao/servico-penteado.jpg",
      proporcao: "tall",
    },
    {
      id: "gal-5",
      titulo: "Rituais Botânicos",
      categoria: "Tratamentos",
      imagem: "/images/salao/servico-tratamento.jpg",
      proporcao: "square",
    },
    {
      id: "gal-6",
      titulo: "Detalhes da Recepção",
      categoria: "Espaço",
      imagem: "/images/salao/sobre-atelier.jpg",
      proporcao: "square",
    },
    {
      id: "gal-7",
      titulo: "Manicure Minimalista",
      categoria: "Mãos & Pés",
      imagem: "/images/salao/servico-manicure.jpg",
      proporcao: "square",
    },
  ] as ItemGaleriaSalao[],

  depoimentos: [
    {
      id: "dep-1",
      nome: "Mariana C.",
      servico: "Mechas Iluminadas",
      texto:
        "O atendimento é calmo, pontual e muito cuidadoso. Minhas mechas ficaram super naturais e o cabelo saiu ainda mais macio.",
    },
    {
      id: "dep-2",
      nome: "Beatriz R.",
      servico: "Corte & Hidratação",
      texto:
        "Ambiente lindo e acolhedor. Pela primeira vez saí de um salão com um corte que realmente funciona no meu dia a dia sem esforço.",
    },
    {
      id: "dep-3",
      nome: "Fernanda L.",
      servico: "Penteado para Evento",
      texto:
        "Fiz meu penteado para um casamento e durou a festa inteira com leveza. Equipe atenciosa do início ao fim.",
    },
  ] as DepoimentoSalao[],

  sobre: {
    eyebrow: "Nossa Essência",
    titulo: "Um espaço criado para desacelerar e cuidar de você.",
    paragrafos: [
      "A Maison Lumière nasceu com o propósito de transformar o momento no salão em uma experiência tranquila, acolhedora e personalizada. Acreditamos que a beleza mais marcante é aquela que respeita a identidade de cada mulher e a saúde real dos fios.",
      "Em um ambiente iluminado e intimista, trabalhamos com hora marcada, diagnóstico individual e técnicas atualizadas — unindo elegância, precisão e bem-estar em cada atendimento.",
    ],
    diferenciais: [
      { titulo: "Atendimento com hora marcada", descricao: "Pontualidade e dedicação exclusiva sem pressa." },
      { titulo: "Diagnóstico personalizado", descricao: "Cada cor, corte e ritual é adaptado ao seu fio." },
      { titulo: "Produtos de alta performance", descricao: "Fórmulas selecionadas para brilho e saúde duradoura." },
    ],
    imagem: "/images/salao/sobre-atelier.jpg",
    imagemAlt: "Recepção acolhedora do atelier Maison Lumière em tons claros",
  },
} as const;

/**
 * Gera link oficial do WhatsApp com mensagem pré-preenchida.
 */
export function gerarLinkWhatsAppSalao(nomeServico?: string): string {
  const numero = SALAO_CONFIG.contato.whatsappNumero.replace(/\D/g, "");
  const mensagem = nomeServico
    ? `Olá! Gostaria de solicitar um agendamento para o serviço de ${nomeServico}. Poderiam me informar os horários disponíveis?`
    : SALAO_CONFIG.contato.mensagemPadrao;

  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}
