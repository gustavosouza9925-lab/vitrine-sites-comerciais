import type { Metadata } from "next";
import { SEGMENTOS_CONFIG } from "@/config/segmentos";
import { SegmentoLanding } from "@/components/segmentos/SegmentoLanding";

const config = SEGMENTOS_CONFIG.barbearia;

export const metadata: Metadata = {
  title: `${config.marca.nome} — ${config.marca.subtitulo}`,
  description: config.marca.descricaoCurta,
  openGraph: {
    title: `${config.marca.nome} — ${config.marca.subtitulo}`,
    description: config.marca.descricaoCurta,
    images: [config.hero.imagem],
  },
};

export default function BarbeariaPage() {
  return <SegmentoLanding config={config} />;
}
