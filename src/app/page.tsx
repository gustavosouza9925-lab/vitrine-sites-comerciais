import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { DEMOS_CONFIG, COMERCIAL_CONFIG } from "@/config/demos";

export default function HomeVitrinePage() {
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
          <Link
            href="/salao"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2A2420] px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF7F2] transition-colors hover:bg-[#3F3630]"
          >
            Demo Destaque
            <ArrowUpRight className="h-3.5 w-3.5 text-[#D6BC92]" />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#DFD1BC] bg-[#F4EDE2] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#8A6D43]">
            <Sparkles className="h-3.5 w-3.5 text-[#B59461]" />
            7 Demonstrações Interativas Disponíveis
          </p>
          <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-[#2A2420] sm:text-5xl">
            Sites profissionais desenhados para valorizar negócios locais.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#62564C]">
            Escolha um segmento abaixo para navegar por uma demonstração completa, responsiva e
            com agendamento ou pedido direto pelo WhatsApp.
          </p>
        </div>

        <section className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {DEMOS_CONFIG.map((demo) => (
            <Link
              key={demo.slug}
              href={demo.rota}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#E2D6C5] bg-white shadow-[0_12px_36px_rgba(42,36,32,0.05)] transition-all hover:border-[#B59461] hover:shadow-[0_18px_48px_rgba(42,36,32,0.09)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE7DB]">
                <Image
                  src={demo.imagem}
                  alt={demo.titulo}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#FAF7F2]/90 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#2A2420] backdrop-blur-sm">
                  {demo.segmento}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-serif text-2xl font-medium text-[#2A2420]">
                  {demo.titulo}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#62564C]">
                  {demo.descricao}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-[#EFE7DB] pt-4">
                  <span className="font-mono text-xs text-[#8E7F72]">{demo.rota}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.12em] uppercase text-[#2A2420] group-hover:text-[#9A7B4C]">
                    Abrir
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
