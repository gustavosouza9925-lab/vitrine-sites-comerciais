export interface DemoSegmento {
  slug: string;
  rota: string;
  titulo: string;
  segmento: string;
  descricao: string;
  status: "disponivel" | "em_breve";
  imagem?: string;
}

/**
 * CATÁLOGO DE DEMONSTRAÇÕES
 * -------------------------
 * Arquitetura preparada para adicionar novos segmentos (/barbearia, /estetica,
 * /unhas, /pizzaria, /acai) dentro do mesmo projeto e deploy.
 */
export const DEMOS_CONFIG: DemoSegmento[] = [
  {
    slug: "salao",
    rota: "/salao",
    titulo: "Maison Lumière",
    segmento: "Salão de Beleza",
    descricao:
      "Site editorial sofisticado com catálogo de serviços, equipe, galeria, localização e agendamento direto pelo WhatsApp.",
    status: "disponivel",
    imagem: "/images/salao/hero-salao.jpg",
  },
  {
    slug: "barbearia",
    rota: "/barbearia",
    titulo: "Barbearia Clássica",
    segmento: "Barbearia",
    descricao: "Vitrine de cortes, barba, combos e agendamento rápido pelo WhatsApp.",
    status: "em_breve",
  },
  {
    slug: "estetica",
    rota: "/estetica",
    titulo: "Clínica de Estética",
    segmento: "Estética & Bem-Estar",
    descricao: "Apresentação de protocolos faciais e corporais com foco em confiança e clareza.",
    status: "em_breve",
  },
  {
    slug: "unhas",
    rota: "/unhas",
    titulo: "Studio de Unhas",
    segmento: "Nail Design",
    descricao: "Portfólio visual de alongamentos, esmaltação em gel e agenda direta.",
    status: "em_breve",
  },
  {
    slug: "pizzaria",
    rota: "/pizzaria",
    titulo: "Pizzaria Artesanal",
    segmento: "Gastronomia",
    descricao: "Cardápio visual organizado com pedido rápido pelo WhatsApp.",
    status: "em_breve",
  },
  {
    slug: "acai",
    rota: "/acai",
    titulo: "Açaiteria & Gelato",
    segmento: "Alimentação",
    descricao: "Apresentação de tamanhos, acompanhamentos e pedido facilitado.",
    status: "em_breve",
  },
];

/**
 * DADOS COMERCIAIS CONFIGURÁVEIS
 * ------------------------------
 * Usados na página inicial da vitrine e no gerador do PDF comercial.
 * Substitua pelos seus dados comerciais reais antes de enviar a clientes.
 */
export const COMERCIAL_CONFIG = {
  marcaComercial: "Studio Digital — Sites para Negócios Locais",
  subtitulo: "Criação de Sites & Landing Pages Profissionais",
  /**
   * ATENÇÃO: Campos configuráveis. Substitua pelo seu contato real antes de distribuir.
   */
  whatsappComercial: "5500999990000",
  whatsappExibicao: "(00) 99999-0000 — [Substituir pelo seu WhatsApp]",
  instagramComercial: "@seu.instagram",
  emailComercial: "contato@seudominio.com.br",
  /**
   * URL base publicada na Vercel (será atualizada automaticamente após o deploy).
   */
  urlBaseDemonstracao: "https://vitrine-sites-comerciais.vercel.app",
  rotaDemonstracaoPrincipal: "/salao",
} as const;
