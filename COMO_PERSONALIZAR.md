# Como Personalizar os Dados Fictícios

Todos os dados fictícios do site e do PDF comercial foram centralizados em arquivos de configuração para que você não precise editar componentes visuais.

## 1. Personalizar o Salão de Beleza (`/salao`)

Edite o arquivo **`src/config/salao.ts`**:

- **`modoDemonstracao`**: altere para `false` quando publicar para um cliente real (remove a faixa superior de demonstração e a nota de valores ilustrativos).
- **`marca`**: nome, subtítulo, tagline e descrição curta.
- **`contato`**:
  - `whatsappNumero`: informe apenas números com DDI + DDD (ex.: `"5511999999999"`). Todos os botões de agendamento e mensagens com o nome do serviço passam a usar esse número automaticamente.
  - `instagramHandle` e `instagramUrl`: perfil real do salão.
  - `enderecoLinha1`, `enderecoLinha2`, `cep` e `googleMapsUrl`: endereço real e link do Google Maps.
- **`horarios`**: dias e horários de funcionamento.
- **`servicos`**: nome, categoria, descrição, duração, preço e imagem.
- **`equipe`**, **`galeria`**, **`depoimentos`** e **`sobre`**: substitua textos e troque as imagens na pasta `public/images/salao/`.

## 2. Personalizar o PDF Comercial (WhatsApp)

Edite o arquivo **`src/config/pdf-comercial.json`**:

- **`urlDemonstracao`**: cole a URL real publicada na Vercel (ex.: `https://seu-projeto.vercel.app/salao`).
- **`contatoComercial`**: substitua `[SEU NOME OU ESTÚDIO]`, WhatsApp, Instagram e e-mail pelos seus dados comerciais reais.

Em seguida, regere o PDF executando:

```bash
npm run pdf
```

O arquivo atualizado será salvo automaticamente em **`entregaveis/Apresentacao-Comercial-Sites.pdf`** com o novo link clicável e o novo QR Code.
