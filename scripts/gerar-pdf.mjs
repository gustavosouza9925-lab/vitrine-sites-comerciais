import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import QRCode from "qrcode";

const ROOT = process.cwd();
const CONFIG_PATH = path.join(ROOT, "src", "config", "pdf-comercial.json");
const OUT_DIR = path.join(ROOT, "entregaveis");
const PDF_PATH = path.join(OUT_DIR, "Apresentacao-Comercial-Sites.pdf");
const TEMP_HTML = path.join(OUT_DIR, "_temp_apresentacao.html");

function imgToDataUri(relPath) {
  const full = path.join(ROOT, relPath);
  const buf = fs.readFileSync(full);
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

function findBrowser() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error("Chrome ou Edge não encontrado para geração do PDF.");
}

async function main() {
  const config = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf-8"));
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const qrSvg = await QRCode.toString(config.urlDemonstracao, {
    type: "svg",
    margin: 1,
    width: 170,
    color: { dark: "#14171C", light: "#FFFFFF" },
  });

  const capaImg = imgToDataUri("public/images/salao/capa-pdf.jpg");
  const demoImg = imgToDataUri("public/images/salao/hero-salao.jpg");

  const whatsappNum = config.contatoComercial.whatsappNumero.replace(/\D/g, "");
  const whatsappLink = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(
    "Olá Gustavo! Vi sua apresentação comercial e gostaria de conversar sobre um site para o meu negócio."
  )}`;

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>Apresentação Comercial — Criação de Sites Profissionais</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
      color: #1C2127;
      background: #FFFFFF;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .page {
      width: 210mm;
      height: 297mm;
      padding: 20mm 20mm 18mm 20mm;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      overflow: hidden;
      background: #F8F7F4;
    }
    .page:last-child {
      page-break-after: auto;
    }
    .page-cover {
      padding: 0;
      background: #14171C;
      color: #F8F7F4;
    }
    .cover-photo-wrap {
      position: relative;
      width: 100%;
      height: 128mm;
      overflow: hidden;
    }
    .cover-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: brightness(0.84) contrast(1.04);
    }
    .cover-photo-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(20,23,28,0.22) 0%, rgba(20,23,28,0.12) 45%, rgba(20,23,28,0.96) 100%);
    }
    .cover-top-badge {
      position: absolute;
      top: 16mm;
      left: 20mm;
      right: 20mm;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 9pt;
      font-weight: 600;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #F4EFE6;
    }
    .cover-pill-top {
      background: rgba(20,23,28,0.68);
      border: 1px solid rgba(210,184,147,0.55);
      color: #E4CFAF;
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 8.5pt;
      letter-spacing: 0.16em;
    }
    .cover-body {
      padding: 6mm 20mm 18mm 20mm;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .cover-accent-line {
      width: 52px;
      height: 3px;
      background: #D2B893;
      border-radius: 2px;
    }
    .cover-title {
      font-family: Georgia, "Times New Roman", serif;
      font-weight: 500;
      font-size: 38pt;
      line-height: 1.09;
      color: #FFFFFF;
      margin-top: 16px;
    }
    .cover-title span {
      color: #D9BF96;
    }
    .cover-lead {
      font-size: 13pt;
      line-height: 1.58;
      color: #C9CFD6;
      margin-top: 18px;
      max-width: 158mm;
    }
    .cover-highlights {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-top: 24px;
    }
    .cover-hl-card {
      background: #1D222A;
      border: 1px solid #2E3642;
      border-radius: 12px;
      padding: 14px 15px;
    }
    .cover-hl-num {
      font-size: 8.5pt;
      font-weight: 700;
      letter-spacing: 0.16em;
      color: #D2B893;
    }
    .cover-hl-title {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 13pt;
      color: #FFFFFF;
      margin-top: 5px;
    }
    .cover-hl-desc {
      font-size: 9pt;
      line-height: 1.45;
      color: #9DA6B1;
      margin-top: 4px;
    }
    .page-dark {
      background: #14171C;
      color: #F8F7F4;
    }
    .eyebrow {
      font-size: 9.5pt;
      font-weight: 600;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #8C7456;
    }
    .page-dark .eyebrow {
      color: #D2B893;
    }
    h1, h2, h3 {
      font-family: Georgia, "Times New Roman", serif;
      font-weight: 500;
    }
    .section-title {
      font-size: 27pt;
      line-height: 1.15;
      margin-top: 12px;
    }
    .lead {
      font-size: 12pt;
      line-height: 1.6;
      color: #555D66;
      margin-top: 14px;
      max-width: 155mm;
    }
    .page-dark .lead {
      color: #C7CDD4;
    }
    .footer-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid #E2DDD4;
      padding-top: 10px;
      font-size: 8.5pt;
      color: #7A8189;
    }
    .page-dark .footer-bar,
    .page-cover .footer-bar {
      border-top-color: #2B323C;
      color: #8F98A3;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      margin-top: 22px;
    }
    .card {
      background: #FFFFFF;
      border: 1px solid #E6E1D8;
      border-radius: 12px;
      padding: 16px 18px;
    }
    .card-num {
      font-size: 9pt;
      font-weight: 700;
      color: #8C7456;
      letter-spacing: 0.14em;
    }
    .card h3 {
      font-size: 14pt;
      margin-top: 6px;
      color: #1C2127;
    }
    .card p {
      font-size: 10pt;
      line-height: 1.5;
      color: #5C646D;
      margin-top: 6px;
    }
    .benefit-list {
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin-top: 22px;
    }
    .benefit-item {
      display: flex;
      gap: 16px;
      align-items: flex-start;
      background: #FFFFFF;
      border: 1px solid #E6E1D8;
      border-left: 3px solid #8C7456;
      border-radius: 10px;
      padding: 15px 18px;
    }
    .benefit-badge {
      width: 28px;
      height: 28px;
      border-radius: 999px;
      background: #F2ECE3;
      color: #8C7456;
      font-size: 10pt;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 2px;
    }
    .benefit-item h3 {
      font-size: 13.5pt;
      color: #1C2127;
    }
    .benefit-item p {
      font-size: 10pt;
      line-height: 1.48;
      color: #5C646D;
      margin-top: 4px;
    }
    .demo-box {
      background: #1D222A;
      border: 1px solid #303845;
      border-radius: 16px;
      padding: 20px;
      margin-top: 20px;
      display: grid;
      grid-template-columns: 1fr 185px;
      gap: 20px;
      align-items: center;
    }
    .demo-thumb {
      width: 100%;
      height: 52mm;
      object-fit: cover;
      border-radius: 10px;
      margin-bottom: 12px;
    }
    .qr-card {
      background: #FFFFFF;
      border-radius: 12px;
      padding: 12px;
      text-align: center;
      color: #14171C;
    }
    .qr-card svg {
      width: 150px;
      height: 150px;
      display: block;
      margin: 0 auto;
    }
    .qr-caption {
      font-size: 8.5pt;
      font-weight: 600;
      color: #4A525B;
      margin-top: 6px;
    }
    .btn-link {
      display: inline-block;
      margin-top: 12px;
      background: #D2B893;
      color: #14171C;
      text-decoration: none;
      font-size: 10pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 11px 22px;
      border-radius: 999px;
    }
    .url-text {
      display: block;
      margin-top: 8px;
      font-size: 9pt;
      color: #D2B893;
      word-break: break-all;
      text-decoration: underline;
    }
    .contact-box {
      background: #1D222A;
      border: 1px solid #303845;
      border-radius: 14px;
      padding: 20px 22px;
      margin-top: 20px;
    }
    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px 24px;
      margin-top: 14px;
      font-size: 11pt;
      color: #FFFFFF;
    }
    .contact-label {
      display: block;
      font-size: 8pt;
      text-transform: uppercase;
      letter-spacing: 0.16em;
      color: #9DA6B1;
      margin-bottom: 4px;
    }
    .contact-link {
      color: #D9BF96;
      text-decoration: none;
      font-weight: 600;
    }
  </style>
</head>
<body>

  <!-- PÁGINA 1: CAPA EDITORIAL DE ALTO IMPACTO -->
  <section class="page page-cover">
    <div class="cover-photo-wrap">
      <img class="cover-photo" src="${capaImg}" alt="Presença digital profissional" />
      <div class="cover-photo-overlay"></div>
      <div class="cover-top-badge">
        <span class="cover-pill-top">Apresentação Comercial</span>
        <span>${config.contatoComercial.nomeOuEstudio}</span>
      </div>
    </div>

    <div class="cover-body">
      <div>
        <div class="cover-accent-line"></div>
        <h1 class="cover-title">
          Seu cliente já procura por você no celular.<br />
          <span>O que ele encontra?</span>
        </h1>
        <p class="cover-lead">
          Desenvolvemos sites e cardápios digitais sob medida para pequenos negócios que querem
          transmitir profissionalismo imediato e transformar visitas em conversas diretas no WhatsApp.
        </p>

        <div class="cover-highlights">
          <div class="cover-hl-card">
            <span class="cover-hl-num">01 • VISUAL</span>
            <h3 class="cover-hl-title">Cara de marca grande</h3>
            <p class="cover-hl-desc">Design limpo e elegante pensado para valorizar o seu trabalho.</p>
          </div>
          <div class="cover-hl-card">
            <span class="cover-hl-num">02 • CELULAR</span>
            <h3 class="cover-hl-title">Leve e direto</h3>
            <p class="cover-hl-desc">Feito para abrir rápido e encantar quem acessa pelo WhatsApp ou Instagram.</p>
          </div>
          <div class="cover-hl-card">
            <span class="cover-hl-num">03 • CONTATO</span>
            <h3 class="cover-hl-title">Direto no WhatsApp</h3>
            <p class="cover-hl-desc">O cliente escolhe o serviço ou monta o pedido e já chama você pronto.</p>
          </div>
        </div>
      </div>

      <div class="footer-bar">
        <span>Criação de Sites &amp; Páginas Profissionais</span>
        <span>Deslize para ver na prática → 01 / 04</span>
      </div>
    </div>
  </section>

  <!-- PÁGINA 2: O QUE SEU SITE PODE OFERECER -->
  <section class="page">
    <div>
      <p class="eyebrow">Estrutura Completa</p>
      <h2 class="section-title">O que seu site pode oferecer</h2>
      <p class="lead">
        Cada projeto é adaptado ao segmento e à identidade do seu negócio, reunindo os recursos
        que seus clientes realmente procuram antes de entrar em contato.
      </p>

      <div class="grid-2">
        <div class="card">
          <span class="card-num">01</span>
          <h3>Apresentação da Empresa</h3>
          <p>Sua história, proposta de atendimento e diferenciais exibidos com clareza e elegância.</p>
        </div>
        <div class="card">
          <span class="card-num">02</span>
          <h3>Serviços e Produtos</h3>
          <p>Catálogo organizado com descrições objetivas, fotografias e valores opcionais.</p>
        </div>
        <div class="card">
          <span class="card-num">03</span>
          <h3>Galeria de Fotos</h3>
          <p>Espaço dedicado para mostrar seu ambiente, resultados reais e qualidade do trabalho.</p>
        </div>
        <div class="card">
          <span class="card-num">04</span>
          <h3>Informações de Contato</h3>
          <p>Horários de funcionamento, telefone e canais de atendimento sempre visíveis.</p>
        </div>
        <div class="card">
          <span class="card-num">05</span>
          <h3>Localização no Mapa</h3>
          <p>Endereço clicável que abre a rota diretamente no Google Maps do celular do cliente.</p>
        </div>
        <div class="card">
          <span class="card-num">06</span>
          <h3>Integração com Instagram</h3>
          <p>Acesso direto ao seu perfil para fortalecer a confiança e aproximar novos clientes.</p>
        </div>
        <div class="card">
          <span class="card-num">07</span>
          <h3>Contato Direto no WhatsApp</h3>
          <p>Botões estratégicos que abrem a conversa com mensagem pronta em apenas um toque.</p>
        </div>
        <div class="card">
          <span class="card-num">08</span>
          <h3>Agendamentos ou Pedidos</h3>
          <p>Fluxo direcionado conforme o seu segmento, facilitando o primeiro passo do cliente.</p>
        </div>
      </div>
    </div>

    <div class="footer-bar">
      <span>Recursos adaptáveis ao seu segmento</span>
      <span>02 / 04</span>
    </div>
  </section>

  <!-- PÁGINA 3: BENEFÍCIOS -->
  <section class="page">
    <div>
      <p class="eyebrow">Por que ter um site próprio</p>
      <h2 class="section-title">Vantagens reais no dia a dia do seu negócio</h2>
      <p class="lead">
        Um site bem estruturado complementa suas redes sociais e oferece uma experiência mais
        organizada para quem deseja conhecer seu trabalho.
      </p>

      <div class="benefit-list">
        <div class="benefit-item">
          <div class="benefit-badge">1</div>
          <div>
            <h3>Mais profissionalismo desde o primeiro contato</h3>
            <p>Transmite cuidado, seriedade e atenção aos detalhes logo na primeira impressão.</p>
          </div>
        </div>
        <div class="benefit-item">
          <div class="benefit-badge">2</div>
          <div>
            <h3>Melhor apresentação da sua marca</h3>
            <p>Cores, tipografia e fotografias alinhadas à personalidade do seu estabelecimento.</p>
          </div>
        </div>
        <div class="benefit-item">
          <div class="benefit-badge">3</div>
          <div>
            <h3>Informações organizadas em um só lugar</h3>
            <p>O cliente não precisa procurar em vários destaques ou mensagens antigas para saber o que você oferece.</p>
          </div>
        </div>
        <div class="benefit-item">
          <div class="benefit-badge">4</div>
          <div>
            <h3>Facilidade para encontrar serviços e horários</h3>
            <p>Navegação simples e direta, especialmente confortável na tela do celular.</p>
          </div>
        </div>
        <div class="benefit-item">
          <div class="benefit-badge">5</div>
          <div>
            <h3>Contato direto pelo WhatsApp</h3>
            <p>O cliente escolhe o serviço ou monta o pedido e inicia a conversa já informando o que procura.</p>
          </div>
        </div>
        <div class="benefit-item">
          <div class="benefit-badge">6</div>
          <div>
            <h3>Presença digital acessível a qualquer momento</h3>
            <p>Seu catálogo, endereço e canais de atendimento disponíveis 24 horas por dia.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="footer-bar">
      <span>Clareza, organização e credibilidade</span>
      <span>03 / 04</span>
    </div>
  </section>

  <!-- PÁGINA 4: VITRINE DE DEMONSTRAÇÕES E CONTATO -->
  <section class="page page-dark">
    <div>
      <p class="eyebrow">Veja na Prática</p>
      <h2 class="section-title" style="color: #F8F7F4;">Explore nossas demonstrações reais</h2>
      <p class="lead">
        Acesse a vitrine pelo link ou aponte a câmera do celular para o QR Code e navegue pelos
        modelos prontos de Salão de Beleza, Barbearia, Estética, Unhas, Pizzaria, Açaiteria e Eventos.
      </p>

      <div class="demo-box">
        <div>
          <img class="demo-thumb" src="${demoImg}" alt="Prévia da vitrine de demonstrações" />
          <h3 style="font-size: 16pt; color: #F8F7F4;">${config.tituloDemonstracao}</h3>
          <p style="font-size: 9.8pt; line-height: 1.5; color: #C7CDD4; margin-top: 6px;">
            Navegue como um cliente faria: teste filtros, cardápio montável, galeria e botões
            diretos para o WhatsApp.
          </p>
          <a class="btn-link" href="${config.urlDemonstracao}">Abrir Vitrine Completa</a>
          <a class="url-text" href="${config.urlDemonstracao}">${config.urlDemonstracao}</a>
        </div>

        <div class="qr-card">
          ${qrSvg}
          <p class="qr-caption">Escaneie com a câmera do celular</p>
        </div>
      </div>

      <div class="contact-box">
        <p class="eyebrow">Vamos conversar sobre o seu site?</p>
        <p style="font-size: 10pt; color: #C7CDD4; margin-top: 6px;">
          Chame no WhatsApp para tirar dúvidas ou solicitar uma versão personalizada para o seu negócio.
        </p>
        <div class="contact-grid">
          <div>
            <span class="contact-label">Responsável</span>
            <span>${config.contatoComercial.nomeOuEstudio}</span>
          </div>
          <div>
            <span class="contact-label">WhatsApp</span>
            <a class="contact-link" href="${whatsappLink}">${config.contatoComercial.whatsappExibicao}</a>
          </div>
        </div>
      </div>
    </div>

    <div class="footer-bar">
      <span>Apresentação Comercial • ${config.contatoComercial.nomeOuEstudio}</span>
      <span>04 / 04</span>
    </div>
  </section>

</body>
</html>`;

  fs.writeFileSync(TEMP_HTML, html, "utf-8");

  const browser = findBrowser();
  const fileUrl = `file:///${TEMP_HTML.replace(/\\/g, "/")}`;

  execFileSync(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      `--print-to-pdf=${PDF_PATH}`,
      fileUrl,
    ],
    { stdio: "inherit" }
  );

  fs.unlinkSync(TEMP_HTML);

  const stats = fs.statSync(PDF_PATH);
  console.log(`PDF gerado com sucesso: ${PDF_PATH} (${Math.round(stats.size / 1024)} KB)`);
}

main().catch((err) => {
  console.error("Erro ao gerar PDF:", err);
  process.exit(1);
});
