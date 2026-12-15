# Vitrine de Sites Comerciais — Demonstração Salão de Beleza

Projeto em **Next.js (App Router) + TypeScript + Tailwind CSS** estruturado como vitrine escalável de demonstrações de sites para negócios locais, acompanhado de uma **Apresentação Comercial em PDF** pronta para envio pelo WhatsApp.

## Rotas do Projeto

- `/` — Vitrine comercial principal (apresenta a demonstração disponível e os próximos segmentos planejados).
- `/salao` — Demonstração completa do salão fictício **Maison Lumière — Atelier de Beleza & Cabelos**.
- Arquitetura preparada para futuras rotas: `/barbearia`, `/estetica`, `/unhas`, `/pizzaria`, `/acai`.

## Entregáveis Principais

- **Site (código-fonte):** `src/app/salao/page.tsx` e componentes em `src/components/salao/`
- **Configuração centralizada do salão:** `src/config/salao.ts`
- **Catálogo de segmentos e dados comerciais:** `src/config/demos.ts`
- **Configuração do PDF comercial:** `src/config/pdf-comercial.json`
- **PDF comercial final (4 páginas):** `entregaveis/Apresentacao-Comercial-Sites.pdf`
- **Guia de personalização:** `COMO_PERSONALIZAR.md`

## Comandos Úteis

```bash
npm install        # Instalar dependências
npm run dev        # Rodar em desenvolvimento (http://localhost:3000/salao)
npm run typecheck  # Verificar tipos TypeScript
npm run build      # Gerar build de produção
npm run pdf        # Regerar o PDF comercial em entregaveis/
```

## Publicação na Vercel

O repositório já está publicado no GitHub (`gustavosouza9925-lab/vitrine-sites-comerciais`). Para publicar na Vercel:

1. Acesse [vercel.com/new](https://vercel.com/new) logado na conta `gustavosouza9925-lab`.
2. Importe o repositório `vitrine-sites-comerciais` (framework Next.js detectado automaticamente, sem variáveis de ambiente obrigatórias).
3. Clique em **Deploy**.
4. Se a URL final gerada for diferente de `https://vitrine-sites-comerciais.vercel.app`, atualize `urlDemonstracao` em `src/config/pdf-comercial.json` e rode `npm run pdf` para atualizar o link e o QR Code do PDF.
