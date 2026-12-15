import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { DEMOS_CONFIG, COMERCIAL_CONFIG } from "@/config/demos";

export default function HomeVitrinePage() {
  const demoPrincipal = DEMOS_CONFIG.find((d) => d.status === "disponivel");
  const proximasDemos = DEMOS_CONFIG.filter((d) => d.status === "em_breve");

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2A2420]">
      <header className="border-b border-[#E5DACB] bg-[#FAF7F2]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <div>
            <span className="font-serif text-xl font-medium tracking-wide text-[#2A2420]">
              {COMERCIAL_CONFIG.marcaComercial}
            </span>
            <p className="text-xs text-[#7D6E62]">{COMERCIAL_CONFIG.subtitulo}</p>
          </div>
          {demoPrincipal && (
            <Link
              href={demoPrincipal.rota}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2A2420] px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF7F2] transition-colors hover:bg-[#3F3630]"
            >
              Ver Demo Salão
              <ArrowUpRight className="h-3.5 w-3.5 text-[#D6BC92]" />
            </Link>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#DFD1BC] bg-[#F4EDE2] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#8A6D43]">
            <Sparkles className="h-3.5 w-3.5 text-[#B59461]" />
            Vitrine de Demonstrações
          </p>
          <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-[#2A2420] sm:text-5xl">
            Sites profissionais desenhados para valorizar negócios locais.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#62564C]">
            Explore nossa demonstração interativa abaixo para ver na prática como um site
            organizado, bonito e responsivo facilita o contato e o agendamento pelo WhatsApp.
          </p>
        </div>

        {/* Demonstração disponível */}
        {demoPrincipal && (
          <section className="mt-12">
            <Link
              href={demoPrincipal.rota}
              className="group grid overflow-hidden rounded-3xl border border-[#E2D6C5] bg-white shadow-[0_16px_48px_rgba(42,36,32,0.06)] transition-all hover:border-[#B59461] lg:grid-cols-12"
            >
              <div className="relative aspect-[16/10] w-full bg-[#EFE7DB] lg:col-span-7 lg:aspect-auto">
                {demoPrincipal.imagem && (
                  <Image
                    src={demoPrincipal.imagem}
                    alt={demoPrincipal.titulo}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-5">
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#9A7B4C]">
                  Disponível • {demoPrincipal.segmento}
                </span>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#2A2420]">
                  {demoPrincipal.titulo}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#62564C]">
                  {demoPrincipal.descricao}
                </p>
                <span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#2A2420] group-hover:text-[#9A7B4C]">
                  Abrir demonstração ({demoPrincipal.rota})
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </section>
        )}

        {/* Próximos segmentos planejados */}
        <section className="mt-16">
          <h2 className="font-serif text-2xl font-medium text-[#2A2420]">
            Próximos segmentos preparados na arquitetura
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {proximasDemos.map((demo) => (
              <div
                key={demo.slug}
                className="rounded-2xl border border-[#E8DEC9] bg-[#F6F0E7]/70 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#8E7F72]">
                    {demo.segmento}
                  </span>
                  <span className="rounded-full border border-[#DFD1BC] px-2.5 py-0.5 text-[10px] tracking-wider uppercase text-[#8A6D43]">
                    Em breve
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-medium text-[#2A2420]">
                  {demo.titulo}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6B5E54]">
                  {demo.descricao}
                </p>
                <p className="mt-4 font-mono text-[11px] text-[#9A8B7C]">
                  Rota prevista: {demo.rota}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
