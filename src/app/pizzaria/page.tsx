import type { Metadata } from "next";
import { DELIVERY_CONFIG } from "@/config/delivery";
import { DeliveryLanding } from "@/components/delivery/DeliveryLanding";

const config = DELIVERY_CONFIG.pizzaria;

export const metadata: Metadata = {
  title: `${config.marca.nome} — ${config.marca.subtitulo}`,
  description: config.marca.descricaoCurta,
  openGraph: {
    title: `${config.marca.nome} — ${config.marca.subtitulo}`,
    description: config.marca.descricaoCurta,
    images: [config.hero.imagem],
  },
};

export default function PizzariaPage() {
  return <DeliveryLanding config={config} />;
}
