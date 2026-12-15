import type { Metadata } from "next";
import Image from "next/image";
import {
  MessageCircle,
  Instagram,
  MapPin,
  Clock,
  Sparkles,
  ArrowUpRight,
  Quote,
} from "lucide-react";
import { SALAO_CONFIG, gerarLinkWhatsAppSalao } from "@/config/salao";
import { NavbarSalao } from "@/components/salao/NavbarSalao";
import { LogoMaisonLumiere } from "@/components/salao/LogoMaisonLumiere";
import { ServicosSection } from "@/components/salao/ServicosSection";
import { GaleriaSection } from "@/components/salao/GaleriaSection";

export const metadata: Metadata = {
  title: `${SALAO_CONFIG.marca.nome} — ${SALAO_CONFIG.marca.subtitulo}`,
  description: SALAO_CONFIG.marca.descricaoCurta,
  openGraph: {
    title: `${SALAO_CONFIG.marca.nome} — ${SALAO_CONFIG.marca.subtitulo}`,
    description: SALAO_CONFIG.marca.descricaoCurta,
    images: [SALAO_CONFIG.hero.imagem],
  },
};

export default function SalaoPage() {
  const whatsappGeral = gerarLinkWhatsAppSalao();

  return (
    <div id="inicio" className="min-h-screen bg-[#FAF7F2] text-[#2A2420]">
      {/* Faixa discreta de demonstração (desativável em SALAO_CONFIG.modoDemonstracao) */}
      {SALAO_CONFIG.modoDemonstracao && (
        <div className="bg-[#2A2420] px-4 py-2 text-center text-[11px] tracking-wide text-[#E6D7C1]">
          {SALAO_CONFIG.avisoDemonstracao}
        </div>
      )}

      <NavbarSalao />

      <main>
        {/* HERO — Primeira dobra de alto impacto */}
        <section className="relative overflow-hidden border-b border-[#E8DEC9]/70">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#DFD1BC] bg-[#F4EDE2] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#8A6D43]">
                <Sparkles className="h-3.5 w-3.5 text-[#B59461]" />
                {SALAO_CONFIG.hero.eyebrow}
              </p>

              <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#2A2420] sm:text-5xl lg:text-[3.6rem]">
                {SALAO_CONFIG.hero.titulo}
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#62564C] sm:text-lg">
                {SALAO_CONFIG.hero.subtitulo}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={whatsappGeral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#2A2420] px-7 py-4 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF7F2] shadow-[0_10px_30px_rgba(42,36,32,0.16)] transition-all hover:bg-[#3F3630]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D6BC92]" />
                  {SALAO_CONFIG.hero.ctaPrincipal}
                </a>
                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4C4AE] bg-transparent px-7 py-4 text-xs font-medium tracking-[0.14em] uppercase text-[#2A2420] transition-colors hover:border-[#2A2420] hover:bg-[#F2EBE1]"
                >
                  {SALAO_CONFIG.hero.ctaSecundario}
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E5DACB] pt-6">
                <div>
                  <span className="font-serif text-2xl font-medium text-[#2A2420] sm:text-3xl">
                    Hora Marcada
                  </span>
                  <span className="mt-0.5 block text-xs text-[#7D6E62]">
                    Atendimento exclusivo
                  </span>
                </div>
                <div>
                  <span className="font-serif text-2xl font-medium text-[#2A2420] sm:text-3xl">
                    Visagismo
                  </span>
                  <span className="mt-0.5 block text-xs text-[#7D6E62]">
                    Consultoria individual
                  </span>
                </div>
                <div>
                  <span className="font-serif text-2xl font-medium text-[#2A2420] sm:text-3xl">
                    Alta Linha
                  </span>
                  <span className="mt-0.5 block text-xs text-[#7D6E62]">
                    Saúde dos fios
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-[#EFE7DB] shadow-[0_24px_60px_rgba(42,36,32,0.10)] sm:aspect-[16/11] lg:aspect-[5/4]">
                <Image
                  src={SALAO_CONFIG.hero.imagem}
                  alt={SALAO_CONFIG.hero.imagemAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SERVIÇOS E PROCEDIMENTOS */}
        <ServicosSection />

        {/* SOBRE O SALÃO */}
        <section id="sobre" className="scroll-mt-20 bg-[#F2EBE1] py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] bg-[#E6DDD0]">
                <Image
                  src={SALAO_CONFIG.sobre.imagem}
                  alt={SALAO_CONFIG.sobre.imagemAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#9A7B4C]">
                {SALAO_CONFIG.sobre.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#2A2420] sm:text-5xl">
                {SALAO_CONFIG.sobre.titulo}
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#5A4E45]">
                {SALAO_CONFIG.sobre.paragrafos.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {SALAO_CONFIG.sobre.diferenciais.map((dif) => (
                  <div
                    key={dif.titulo}
                    className="rounded-2xl border border-[#E2D6C5] bg-[#FAF7F2]/80 p-5"
                  >
                    <h3 className="font-serif text-lg font-medium text-[#2A2420]">
                      {dif.titulo}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#6B5E54]">
                      {dif.descricao}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EQUIPE */}
        <section id="equipe" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#9A7B4C]">
                Nossa Equipe
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#2A2420] sm:text-5xl">
                Especialistas dedicadas ao seu cuidado.
              </h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {SALAO_CONFIG.equipe.map((prof) => (
                <article key={prof.id} className="group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#EFE7DB]">
                    <Image
                      src={prof.imagem}
                      alt={`${prof.nome} — ${prof.especialidade}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-5">
                    <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#9A7B4C]">
                      {prof.especialidade}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-medium text-[#2A2420]">
                      {prof.nome}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B5E54]">
                      {prof.descricao}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GALERIA */}
        <div className="border-t border-[#E8DEC9]/70 bg-[#F6F0E7]/60">
          <GaleriaSection />
        </div>

        {/* DEPOIMENTOS ILUSTRATIVOS */}
        <section className="border-t border-[#E8DEC9]/70 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#9A7B4C]">
                  Experiência das Clientes
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#2A2420] sm:text-5xl">
                  O carinho em cada atendimento.
                </h2>
              </div>
              <p className="text-xs text-[#8E7F72]">
                * Depoimentos ilustrativos de demonstração, substituíveis por avaliações reais do estabelecimento.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {SALAO_CONFIG.depoimentos.map((dep) => (
                <figure
                  key={dep.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5DACB] bg-white/75 p-7"
                >
                  <div>
                    <Quote className="h-6 w-6 text-[#C9AF86]" />
                    <blockquote className="mt-4 text-sm leading-relaxed text-[#4E433B]">
                      &ldquo;{dep.texto}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-[#EFE7DB] pt-4">
                    <span className="block font-serif text-lg font-medium text-[#2A2420]">
                      {dep.nome}
                    </span>
                    <span className="text-xs text-[#8E7F72]">{dep.servico}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CONTATO E LOCALIZAÇÃO */}
        <section id="contato" className="scroll-mt-20 bg-[#2A2420] py-20 text-[#FAF7F2] sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#D6BC92]">
                  Contato & Localização
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#FAF7F2] sm:text-5xl">
                  Agende seu momento na {SALAO_CONFIG.marca.nome}.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#CFC3B4]">
                  Fale diretamente com nossa equipe pelo WhatsApp para consultar disponibilidade de horários ou tirar dúvidas sobre procedimentos.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappGeral}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D6BC92] px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#2A2420] transition-colors hover:bg-[#E4CFAF]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Agendar pelo WhatsApp
                  </a>
                  <a
                    href={SALAO_CONFIG.contato.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#5A4E45] px-7 py-4 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF7F2] transition-colors hover:border-[#D6BC92] hover:text-[#D6BC92]"
                  >
                    <Instagram className="h-4 w-4" />
                    {SALAO_CONFIG.contato.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
                {/* Endereço clicável */}
                <a
                  href={SALAO_CONFIG.contato.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-[#433A33] bg-[#332C27] p-6 transition-colors hover:border-[#D6BC92]"
                >
                  <div className="flex items-center justify-between">
                    <MapPin className="h-5 w-5 text-[#D6BC92]" />
                    <ArrowUpRight className="h-4 w-4 text-[#9B8D7E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D6BC92]" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl text-[#FAF7F2]">Endereço</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CFC3B4]">
                    {SALAO_CONFIG.contato.enderecoLinha1}
                    <br />
                    {SALAO_CONFIG.contato.enderecoLinha2}
                    <br />
                    <span className="text-xs text-[#9B8D7E]">{SALAO_CONFIG.contato.cep}</span>
                  </p>
                  <span className="mt-4 inline-block text-xs font-medium tracking-wider uppercase text-[#D6BC92]">
                    Abrir no Google Maps
                  </span>
                </a>

                {/* Horários */}
                <div className="rounded-2xl border border-[#433A33] bg-[#332C27] p-6">
                  <Clock className="h-5 w-5 text-[#D6BC92]" />
                  <h3 className="mt-4 font-serif text-xl text-[#FAF7F2]">
                    Horário de Funcionamento
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm">
                    {SALAO_CONFIG.horarios.map((h) => (
                      <li
                        key={h.dias}
                        className="flex flex-col border-b border-[#433A33]/70 pb-2 last:border-0 last:pb-0"
                      >
                        <span className="text-xs text-[#A89A8A]">{h.dias}</span>
                        <span className="font-medium text-[#FAF7F2]">{h.horario}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ COMPLETO */}
      <footer className="border-t border-[#3D352F] bg-[#221D1A] py-12 text-[#B8AB9C]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <LogoMaisonLumiere variant="light" />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#9C8E7E]">
              {SALAO_CONFIG.marca.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-xs tracking-wider uppercase">
            <a href="#servicos" className="hover:text-[#FAF7F2]">
              Serviços
            </a>
            <a href="#sobre" className="hover:text-[#FAF7F2]">
              O Atelier
            </a>
            <a href="#equipe" className="hover:text-[#FAF7F2]">
              Equipe
            </a>
            <a href="#galeria" className="hover:text-[#FAF7F2]">
              Galeria
            </a>
            <a href="#contato" className="hover:text-[#FAF7F2]">
              Contato
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-6xl flex-col justify-between gap-2 border-t border-[#332C27] px-5 pt-6 text-[11px] text-[#847769] sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {SALAO_CONFIG.marca.nome}. Site demonstrativo ilustrativo.
          </p>
          <p>WhatsApp configurado: {SALAO_CONFIG.contato.whatsappExibicao}</p>
        </div>
      </footer>

      {/* Botão flutuante discreto de WhatsApp */}
      <a
        href={whatsappGeral}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#2A2420] px-4 py-3 text-xs font-medium tracking-wider uppercase text-[#FAF7F2] shadow-[0_12px_32px_rgba(42,36,32,0.28)] ring-1 ring-[#D6BC92]/40 transition-transform hover:scale-105"
      >
        <MessageCircle className="h-4 w-4 text-[#D6BC92]" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
