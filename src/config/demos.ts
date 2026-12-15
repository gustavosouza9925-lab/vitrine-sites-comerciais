export interface DemoSegmento {
  slug: string;
  rota: string;
  titulo: string;
  segmento: string;
  descricao: string;
  status: "disponivel" | "em_breve";
  imagem: string;
}

/**
 * CATÁLOGO DE DEMONSTRAÇÕES (TODOS OS 6 SEGMENTOS ATIVOS)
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
    titulo: "Navalha & Cedro",
    segmento: "Barbearia Clássica",
    descricao:
      "Visual masculino clássico em madeira e cobre com cortes, barboterapia, combos e agendamento rápido pelo WhatsApp.",
    status: "disponivel",
    imagem: "/images/barbearia/hero.jpg",
  },
  {
    slug: "estetica",
    rota: "/estetica",
    titulo: "Lumina Derme",
    segmento: "Estética & Bem-Estar",
    descricao:
      "Clínica de estética facial e corporal com estética serena em porcelana e verde-sálvia e agendamento direto.",
    status: "disponivel",
    imagem: "/images/estetica/hero.jpg",
  },
  {
    slug: "unhas",
    rota: "/unhas",
    titulo: "Véu & Verniz",
    segmento: "Studio de Unhas",
    descricao:
      "Portfólio delicado para nail design, esmaltação em gel, alongamentos e spa das mãos com agenda no WhatsApp.",
    status: "disponivel",
    imagem: "/images/unhas/hero.jpg",
  },
  {
    slug: "pizzaria",
    rota: "/pizzaria",
    titulo: "Forneria Pietra",
    segmento: "Pizzaria Artesanal",
    descricao:
      "Cardápio visual artesanal de forno a lenha com sabores, preços ilustrativos e pedido rápido pelo WhatsApp.",
    status: "disponivel",
    imagem: "/images/pizzaria/hero.jpg",
  },
  {
    slug: "acai",
    rota: "/acai",
    titulo: "Açaí Nativo",
    segmento: "Açaiteria & Gelatos",
    descricao:
      "Cardápio montável com copos, bowls, acompanhamentos selecionáveis e pedido pronto pelo WhatsApp.",
    status: "disponivel",
    imagem: "/images/acai/hero.jpg",
  },
  {
    slug: "eventos",
    rota: "/eventos",
    titulo: "Maison Verbena",
    segmento: "Eventos & Alta Gastronomia",
    descricao:
      "Buffet de alto padrão com menus autorais, mesas postas com cristais e flores e equipe completa de garçons e maître.",
    status: "disponivel",
    imagem: "/images/eventos/hero.jpg",
  },
];

export const COMERCIAL_CONFIG = {
  marcaComercial: "Studio Digital — Sites para Negócios Locais",
  subtitulo: "Criação de Sites & Landing Pages Profissionais",
  whatsappComercial: "5500999990000",
  whatsappExibicao: "(00) 99999-0000 — [Substituir pelo seu WhatsApp]",
  instagramComercial: "@seu.instagram",
  emailComercial: "contato@seudominio.com.br",
  urlBaseDemonstracao: "https://vitrine-sites-comerciais.vercel.app",
  rotaDemonstracaoPrincipal: "/salao",
} as const;
