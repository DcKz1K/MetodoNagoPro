// Edite somente este arquivo para mudar valores, checkouts, suporte e imagens.
export const offer = {
  name: 'Curso Tranças Nagô',
  basic: 10.00, premium: 27.00, upgrade: 19.00,
  checkoutBasic: 'https://pay.vopax.com.br/c/f8dcfbae-0d5a-4b21-b945-88de204a44cc', // Checkout básico de R$ 10,00
  checkoutPremium: 'https://pay.vopax.com.br/c/70195448-783a-47fc-9a9c-af3a6c268760', // Checkout Premium de R$ 27,00
  checkoutUpgrade: 'https://pay.vopax.com.br/c/17628b09-b382-4634-81e8-1e1788f1738a', // Checkout Premium promocional de R$ 19,00
  supportEmail: '', supportWhatsApp: '', seller: '',
  privacyUrl: '', termsUrl: '', refundUrl: '',
  pixelId: '1554890773228800', // Mesmo ID numérico usado na variável META_PIXEL_ID da Vercel
  enableUpgrade: true,
  // false = não há promoção com prazo. Para ativar, informe data ISO real com fuso.
  promotionEndsAt: '',
  heroImage: '/images/nago-pro-hero.webp',
  // Imagens fotorealistas geradas por IA; substitua por fotos e prévias reais quando disponíveis.
  illustrativeAssets: true,
  testimonials: [], // [{image:'/public/images/depoimento.webp', alt:'Depoimento autorizado'}]
  modules: [
    ['Materiais e preparação','Conheça os instrumentos e prepare o cabelo.','nago-foto-materiais.webp'],
    ['Divisão correta do cabelo','Organização das mechas e linhas de base.','nago-foto-preparacao.webp'],
    ['Nagô reta simples','Comece com o modelo clássico.','nago-foto-classica.webp'],
    ['Nagô reta dupla','Pratique novas combinações.','nago-foto-dupla.webp'],
    ['Nagô diagonal e geométrica','Explore direções e desenhos.','nago-foto-geometrica.webp'],
    ['Nagô coração','Estude formas e curvas.','nago-foto-coracao.webp'],
    ['Acabamento e finalização','Cuidados e detalhes do acabamento.','nago-foto-curvas.webp'],
    ['Modelos avançados','Amplie seu repertório de estilos.','nago-foto-coque.webp']
  ],
  models: [['Clássicas','nago-foto-classica.webp'],['Geométricas','nago-foto-geometrica.webp'],['Coração e curvas','nago-foto-coracao.webp'],['Masculinas','nago-foto-masculina.webp'],['Infantis','nago-foto-infantil.webp'],['Coques e penteados','nago-foto-coque.webp'],['Com acessórios','nago-foto-acessorios.webp'],['Avançadas','nago-foto-avancada.webp']],
  bonuses: [ ['Guia de materiais','Conheça os principais materiais para praticar.'],['Divisão e preparação','Organize as mechas antes de começar.'],['Catálogo de inspirações','Explore novos estilos e referências.'],['Tabela de preços','Organize custos, tempo e margem dos serviços.'] ]
};
