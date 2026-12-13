// Edite somente este arquivo para mudar valores, checkouts, suporte e imagens.
export const offer = {
  name: 'Curso Tranças Nagô',
  basic: 10.00, premium: 27.00, upgrade: 19.90,
  checkoutBasic: '', // Cole a URL HTTPS do checkout básico
  checkoutPremium: '', // Cole a URL HTTPS do checkout Premium de R$ 27,00
  checkoutUpgrade: '', // Cole a URL HTTPS do checkout Premium promocional de R$ 19,90
  supportEmail: '', supportWhatsApp: '', seller: '',
  privacyUrl: '', termsUrl: '', refundUrl: '',
  pixelId: '', // Mesmo ID numérico usado na variável META_PIXEL_ID da Vercel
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
