# Método Nagô Pro | Carnaval 2027

## Publicação pelo GitHub

1. Extraia o ZIP. Abra a pasta que contém `package.json`.
2. No repositório conectado à Vercel, escolha **Add file → Upload files**. Arraste todas as pastas e arquivos extraídos para a raiz do repositório, incluindo `package-lock.json`, `src`, `scripts`, `public` e `api`. Mantenha os caminhos e confirme em **Commit changes**.
3. Aguarde a Vercel concluir o deploy. A instalação padrão pelo npm inclui o esbuild. O comando é `npm run build` e a saída é `dist`. Mantenha as variáveis atuais da Meta na Vercel. Nunca envie tokens ao GitHub.
4. Confira a página, os planos e os redirecionamentos. Faça uma análise nova no [PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fmetodonagopro.vercel.app%2F). O relatório antigo não se atualiza.

A página de renda extra fica em `/`. A Vercel redireciona `/economia` e `/renda` para ela.

## Manutenção

- Use Node.js 20 ou superior, `npm ci` e `npm run dev` para editar localmente. Rode `npm run build` para conferir a compilação.
- `src/config.js` reúne valores, links e dados de suporte. Básico R$ 10, Premium R$ 27 e oferta no pop-up R$ 19,90.
- `src/page.js` contém o HTML da oferta. `src/style.css` define o visual. `src/client.js` ativa a galeria, a simulação, as ofertas, o kit e as compras. `src/main.js` é a entrada local.
- `scripts/build.mjs` prepara HTML, CSS e JavaScript e copia as imagens utilizadas para endereços com versão. Os originais continuam em `public/images`. Para mudar a capa, atualize as versões capa-m.avif, capa-g.avif e carnaval-540.webp e carnaval-1000.webp. Esta última também é usada na arte para WhatsApp. A foto das amigas fica em amigas.webp.
- `public/biblioteca-nago.mp4` é o vídeo original. Os atalhos apontam para 3, 16 e 20 segundos.
- A integração da Meta usa PageView e ViewContent. O checkout recebe os parâmetros utm_*, fbclid, src e sck. O projeto não inclui script próprio da UTMify.
- Os campos de contato e identificação do vendedor vieram em branco. Confira os dados de suporte e as condições da oferta antes de anunciar.
