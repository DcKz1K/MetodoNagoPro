# Método Nagô Pro

A página principal apresenta a opção de atender em casa. A rota /economia apresenta a opção de fazer as próprias tranças. O build gera as duas páginas.

## Publicação pelo GitHub

Extraia o ZIP. No repositório conectado à Vercel, use Add file → Upload files e arraste todo o conteúdo extraído para a raiz. Mantenha package.json e vercel.json no primeiro nível. Confirme em Commit changes.

A Vercel executa npm run build e serve dist. Mantenha as variáveis de ambiente atuais da API da Meta. Nunca envie tokens ao GitHub. Após o deploy, confira as duas rotas e os preços exibidos na Vopax.

## Manutenção

- src/config.js reúne valores, links e dados de suporte. Básico R$ 10, Premium R$ 27 e oferta no pop-up R$ 19,90.
- public/biblioteca-nago.mp4 contém a demonstração. Os atalhos em src/main.js apontam para 3, 16 e 20 segundos.
- src/main.js e src/style.css definem a página principal. scripts/build.mjs gera a versão de economia a partir dela.
- A integração da Meta usa PageView e ViewContent. O checkout recebe os parâmetros utm_*, fbclid, src e sck. O projeto não inclui script próprio da UTMify.
- Os campos de contato e identificação do vendedor vieram em branco. Confira os dados de suporte e as condições da oferta antes de anunciar.
