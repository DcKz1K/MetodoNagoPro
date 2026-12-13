# Curso Tranças Nagô — Landing page

LP estática responsiva, com HTML, CSS e JavaScript nativos (sem dependências externas de build). Estética dark, marrom, dourado e CTAs verdes. Planos de R$ 10,00 e R$ 27,00, pop-up de upgrade por R$ 19,90, carrosséis e FAQ. API serverless de conversões opcional na Vercel.

## 1. Antes de publicar (obrigatório)
- Abra `src/config.js` e preencha `checkoutBasic` (R$ 10,00), `checkoutPremium` (R$ 27,00) e `checkoutUpgrade` (Premium promocional de R$ 19,90) com os links HTTPS reais. Sem esses links, o botão apresenta um aviso, sem efetuar uma compra.
- Preencha `supportEmail`, `supportWhatsApp` (com DDI 55), `seller` (identificação do vendedor) e as URLs de termos, privacidade e reembolso.
- Verifique que os preços, módulos, mais de 50 modelos, bônus, acesso vitalício, certificado e garantia correspondem ao conteúdo que será efetivamente entregue. A LP não contém as videoaulas nem o curso em si.
- As imagens SVG em `public/images/` são arte original conceitual, não fotografias, não material real de ensino e não prova social. Substitua as ilustrações e o mockup pelos materiais reais e fotos próprias/licenciadas. Ajuste os nomes dos arquivos em `src/config.js` e os caminhos fixos em `src/main.js` se necessário. Mude `illustrativeAssets` para `false` só quando TODAS as prévias tiverem sido substituídas. O mockup mostra um conceito da área de membros, não uma plataforma funcional.
- Depoimentos ficam ocultos até serem adicionados em `testimonials`, com autorização. Não há contador falso ou sorteio.
- Se quiser alterar a marca "Nagô Academy", edite o texto em `src/main.js` e as artes SVG; o nome foi escolhido como identidade provisória.

## 2. Testar no computador (opcional)
Instale Node.js 20 ou mais recente. No terminal da pasta:

```sh
npm install
npm run dev
```
Abra http://localhost:5173. Para compilar: `npm run build`. A API funciona na Vercel, não no servidor local simples.

## 3. Enviar ao GitHub e publicar na Vercel
1. Extraia o ZIP. Os arquivos `package.json`, `vercel.json`, `index.html` e as pastas `src`, `api`, `public`, `scripts` devem estar na raiz do repositório, e não dentro de uma subpasta adicional.
2. Crie um repositório no GitHub ou use um existente dedicado a esta LP. Em Add file > Upload files, arraste os arquivos e pastas extraídos (inclua `.gitignore` e `.env.example` se o sistema os exibir). Confirme o commit. Alternativamente use Git.
3. Na Vercel, escolha Add New > Project e importe o repositório. Framework: Other; build command: `npm run build`; output directory: `dist`. O `vercel.json` já configura esses valores. Use Node.js 20+.
4. Clique em Deploy. Valide o site no celular e os três links de checkout, o pop-up e as páginas legais antes de anunciar.
5. Novos commits no GitHub disparam um deploy na Vercel quando a integração estiver ativa.

## 4. Pixel + API de Conversões (opcional)
- Em `src/config.js`, preencha `pixelId` com o ID numérico do seu pixel.
- Na Vercel > Settings > Environment Variables, adicione `META_PIXEL_ID` (mesmo ID) e `META_ACCESS_TOKEN` (token CAPI). Nunca coloque o token no GitHub ou no front-end. `META_TEST_EVENT_CODE` é opcional para teste; remova após validar.
- Faça um novo deploy. A faixa de privacidade não aparece automaticamente; o visitante pode abrir suas preferências pelo botão Cookies no rodapé. Sem autorização prévia, o rastreamento opcional permanece desativado. Os eventos PageView, ViewContent e InitiateCheckout são enviados após consentimento opcional, via Pixel + CAPI, com o mesmo event_id para deduplicação. A URL do evento não contém query string; parâmetros UTM são preservados no checkout. Valide no Gerenciador de Eventos da Meta. A integração depende de credenciais válidas e versão suportada da Graph API.
- Purchase não é enviado pela LP. Configure o webhook ou integração oficial do checkout para disparar somente após pagamento confirmado.
- A API tem validação básica de origem, evento e payload, mas não é um sistema antifraude; avalie rate limiting na Vercel antes de campanhas em escala. Revise as obrigações de LGPD e a política de privacidade antes de ativar rastreamento.

## 5. Arquivos principais
- `src/config.js`: parâmetros da oferta.
- `src/main.js`: conteúdo e funcionalidades da página.
- `src/style.css`: identidade e responsividade.
- `src/tracking.js` / `api/meta.js`: rastreamento opcional.
- `public/images/`: ilustrações originais provisórias.
- `scripts/build.mjs`: build estático para `dist`.

A página foi desenvolvida para o projeto. Não utiliza depoimentos, materiais ou código dos concorrentes. A performance real depende da hospedagem, imagens finais, pixel e rede. Não há garantia de nota específica de PageSpeed.
