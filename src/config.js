// Edite somente este arquivo para mudar valores, checkouts, suporte e imagens.
export const offer = {
  name: 'Curso Tranças Nagô',
  basic: 7.90, premium: 19.90,
  checkoutBasic: '', // Cole a URL HTTPS do checkout básico
  checkoutPremium: '', // Cole a URL HTTPS do checkout Premium
  supportEmail: '', supportWhatsApp: '', seller: '',
  privacyUrl: '', termsUrl: '', refundUrl: '',
  pixelId: '', // Mesmo ID numérico usado na variável META_PIXEL_ID da Vercel
  enableUpgrade: true,
  // false = não há promoção com prazo. Para ativar, informe data ISO real com fuso.
  promotionEndsAt: '',
  heroImage: '/public/images/mockup-nago-pro.webp',
  // Substitua as ilustrações por fotos e prévias dos materiais reais, se disponíveis.
  illustrativeAssets: true,
  testimonials: [], // [{image:'/public/images/depoimento.webp', alt:'Depoimento autorizado'}]
  modules: [
    ['Materiais e preparação','Conheça os instrumentos e prepare o cabelo.','classica.svg'],
    ['Divisão correta do cabelo','Organização das mechas e linhas de base.','geometrica.svg'],
    ['Nagô reta simples','Comece com o modelo clássico.','classica.svg'],
    ['Nagô reta dupla','Pratique novas combinações.','dupla.svg'],
    ['Nagô diagonal e geométrica','Explore direções e desenhos.','geometrica.svg'],
    ['Nagô coração','Estude formas e curvas.','coracao.svg'],
    ['Acabamento e finalização','Cuidados e detalhes do acabamento.','curvas.svg'],
    ['Modelos avançados','Amplie seu repertório de estilos.','coque.svg']
  ],
  models: [['Clássicas','classica.svg'],['Geométricas','geometrica.svg'],['Coração e curvas','coracao.svg'],['Masculinas','dupla.svg'],['Infantis','curvas.svg'],['Coques e penteados','coque.svg'],['Com acessórios','acessorios.svg'],['Avançadas','avancada.svg']],
  bonuses: [ ['Guia de materiais','Conheça os principais materiais para praticar.'],['Divisão e preparação','Organize as mechas antes de começar.'],['Catálogo de inspirações','Explore novos estilos e referências.'],['Tabela de preços','Organize custos, tempo e margem dos serviços.'] ]
};
