import {readFile,writeFile,mkdir,cp,rm,unlink} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {offer} from '../src/config.js';

const read = name=>readFile(name,'utf8');
const hash = bytes=>createHash('sha256').update(bytes).digest('hex');
await rm('dist',{recursive:true,force:true});
await mkdir('dist/nago-assets',{recursive:true});
for(const dir of ['src','public']) await cp(dir,'dist/'+dir,{recursive:true});
await cp('public/images','dist/images',{recursive:true});
let html=await read('index.html');
const css=await read('src/style.css');
const source=(await read('src/main.js')).replaceAll('\r\n','\n');
const marker="document.querySelector('#app').innerHTML=";
const cut=source.indexOf(marker);
const end=source.indexOf('const info=document.querySelector',cut);
if(cut<0||end<=cut||!html.includes('<div id="app"></div>')) throw Error('Estrutura da LP mudou. Confira src/main.js e index.html antes de publicar.');
const imports=source.match(/^import .*?;$/gm).join('\n');
// Pré-renderiza a mesma oferta usada pelo checkout, sem inicializar o Pixel no servidor.
const render=source.slice(0,cut).replace(/^import .*tracking\.js.*$/gm,'')+
  'export default '+source.slice(cut+marker.length,end);
await writeFile('dist/src/render.mjs',render);
let markup;
try {markup=(await import('../dist/src/render.mjs')).default}
finally {await unlink('dist/src/render.mjs')}
const tracking=await read('src/tracking.js');
if(tracking.includes('data-consent-settings') && tracking.includes('el.remove()')){
  markup=markup.replace(/<button data-consent-settings>Cookies<\/button>/g,'')
    .replace(/<div class="cookie" id="cookie" hidden>.*?<\/div><\/div>\s*$/,'');
}
const paths=new Map();
async function fingerprint(url){
  if(!url.startsWith('/images/') || url.includes('..') || paths.has(url)) return;
  const data=await readFile('dist'+url);
  const dest='/nago-assets/'+hash(data).slice(0,16)+'-'+url.split('/').pop();
  await writeFile('dist'+dest,data);
  paths.set(url,dest);
}
for(const m of markup.matchAll(/<img [^>]*?src="(\/images\/[\w.-]+)"/g)) await fingerprint(m[1]);
const hero='/images/nago-pro-hero.webp';
const sizes='(max-width: 696px) calc(100vw - 30px), 660px';
let srcset='';
if(offer.heroImage===hero && hash(await readFile('public'+hero))==='ef8da990673bc0faa26f774378282bb9bd530b1391fd262e362fd210367d31fa'){
  const variants=[];
  for(const w of [480,720,960]){
    const url='/images/hero-'+w+'.webp';
    await fingerprint(url);
    variants.push(paths.get(url)+' '+w+'w');
  }
  srcset=variants.join(', ');
}
markup=markup.replace(/<img [^>]+>/g,tag=>{
  const url=tag.match(/src="([^"]+)"/)?.[1];
  if(!paths.has(url)) return tag;
  if(url===hero && srcset){
    const first=tag.includes('fetchpriority="high"');
    tag=tag.replace('src="'+hero+'"','src="'+paths.get('/images/hero-720.webp')+'" srcset="'+srcset+'" sizes="'+sizes+'"');
    if(!first && !tag.includes('loading='))tag=tag.replace('<img ','<img loading="lazy" ');
    return tag;
  }
  return tag.replace(url,paths.get(url));
});
const preload=srcset?'<link rel="preload" as="image" fetchpriority="high" imagesrcset="'+srcset+'" imagesizes="'+sizes+'">':'';
html=html.replace(/<link [^>]*rel="preload"[^>]*as="image"[^>]*>/g,'')
 .replace(/<link [^>]*href="\/src\/style.css"[^>]*>/,()=>preload+
 '<link rel="modulepreload" href="/src/main.js"><link rel="modulepreload" href="/src/config.js"><link rel="modulepreload" href="/src/tracking.js"><style>'+css+'</style>')
 .replace('<div id="app"></div>',()=>'<div id="app">'+markup+'</div>');
// Só movimentar carrosséis visíveis. Pausar durante interação ou em abas ocultas.
function setupCarousel(car){
  const copy=car.querySelector('.copy-track'),track=car.querySelector('.track');
  if(!copy||!track||!('IntersectionObserver' in window))return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false,hover=false,focused=false,touch=false,until=0,last=0,frame=0,limit=0,residue=0;
  const measure=()=>{limit=copy.getBoundingClientRect().left-track.getBoundingClientRect().left};
  function step(t){
    if(last && t>until && limit>0){
      residue+=Math.min(80,t-last)*0.035;
      const dx=Math.floor(residue);
      if(dx){residue-=dx;car.scrollLeft=(car.scrollLeft+dx)%limit}
    }
    last=t;frame=requestAnimationFrame(step);
  }
  function sync(){
    cancelAnimationFrame(frame);last=0;
    if(visible&&!motion.matches&&!document.hidden&&!hover&&!focused&&!touch)frame=requestAnimationFrame(step);
  }
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)measure();sync()}).observe(car);
  if('ResizeObserver' in window)new ResizeObserver(measure).observe(track);
  else window.addEventListener('resize',measure);
  document.addEventListener('visibilitychange',sync);
  motion.addEventListener?.('change',sync);
  car.addEventListener('mouseenter',()=>{hover=true;sync()});
  car.addEventListener('mouseleave',()=>{hover=false;sync()});
  car.addEventListener('focusin',()=>{focused=true;sync()});
  car.addEventListener('focusout',()=>{focused=false;sync()});
  car.addEventListener('touchstart',()=>{touch=true;sync()},{passive:true});
  const resume=()=>{touch=false;until=performance.now()+2500;sync()};
  for(const event of ['touchend','touchcancel'])car.addEventListener(event,resume,{passive:true});
  car.addEventListener('wheel',()=>{until=performance.now()+2500},{passive:true});
}
let runtime=source.slice(end).replace(/track\('InitiateCheckout',\{[^;]*?\}\);/g,'');
runtime=runtime.replace(/^for\(const car of document\.querySelectorAll\('\[data-carousel\]'\)\).*$/m,
  ()=>setupCarousel.toString()+"\ndocument.querySelectorAll('[data-carousel]').forEach(setupCarousel);");
const helpers=source.slice(source.indexOf('const money='),source.indexOf('const img='));
await writeFile('dist/src/main.js',imports+'\n'+helpers+runtime);
await writeFile('dist/index.html',html);
console.log('Nagô Pro pronta. Imagens responsivas:',!!srcset);


// Página adicional para os anúncios de economia. Mantém a raiz e os checkouts originais.
const brl = n => n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const sections = html.match(/<section\b[^>]*>[\s\S]*?<\/section>/g);
function section(key){
  const found=sections.find(s=>s.includes(key));
  if(!found)throw Error('Revise a versão economia. Seção ausente: '+key);
  return found;
}
const heroOriginal=section('hero wrap');
const mock=heroOriginal.match(/<div class="hero-art">.*?<\/div>/)[0];
const styles=section('BIBLIOTECA DE ESTILOS');
const next=section('UMA NOVA HABILIDADE');
const ecoHero=`<section class="eco wrap">
  <div class="brand"><span class="brand-mark">✦</span> MÉTODO NAGÔ <b>PRO</b></div>
  <h1>Faça suas próprias tranças e <em>economize nas festas</em></h1>
  <div class="show">${mock}<p class="visual-note">Imagens ilustrativas geradas por IA</p></div>
  <p class="hero-desc">Aprenda em casa, da divisão das mechas ao acabamento. Comece com apostilas ilustradas e <strong>mais de 50 modelos</strong> ou escolha o Premium para acompanhar as videoaulas.</p>
  <div><a class="cta" href="#comprar">QUERO APRENDER A TRANÇAR <span aria-hidden="true">→</span></a>
  <p class="micro">Pagamento único · Acesso vitalício · 7 dias de garantia</p></div>
</section>`;
const costs=`<section class="section wrap costs">
<div><span class="eyebrow">NATAL · ANO NOVO · CARNAVAL</span>
<h2>Quanto custam <em>três penteados</em> no salão?</h2>
<p>Imagine escolher um visual diferente para cada festa. Ao aprender a trançar em casa, você pode poupar parte do que gastaria com a mão de obra.</p></div>
<div class="receipt">
<div><span><small>Natal</small>Nagô simples</span><b>R$ 60</b></div>
<div><span><small>Ano Novo</small>Fulani</span><b>R$ 130</b></div>
<div><span><small>Carnaval</small>Box braids</span><b>R$ 210</b></div>
<div><strong>Total no salão</strong><b>R$ 400</b></div>
<p>Exemplo ilustrativo. Os preços variam por região e profissional. Em casa, considere o custo dos materiais e o tempo de prática.</p>
</div></section>`;
const personal=`<section class="section wrap split"><div>
<span class="eyebrow">NA FRENTE DO ESPELHO</span>
<h2>Comece com <em>uma trança de cada vez</em></h2>
<ul class="benefits"><li>✓ Escolha uma nagô reta e treine a divisão das mechas.</li>
<li>✓ Consulte a apostila pelo celular enquanto pratica.</li>
<li>✓ Quando ganhar confiança, experimente novos desenhos em você, na sua filha ou nas amigas.</li></ul>
<p class="muted">Se quiser atender outras pessoas, a tabela de preços do Premium ajuda a calcular quanto cobrar.</p>
</div>${next.slice(next.indexOf('<div class="feature-art">'))}`;
const ecoCSS=`
.eco{display:grid;align-items:center;text-align:center;padding:24px 0 34px;gap:12px}
.eco .brand,.eco p,.eco .hero-art{margin:0 auto}
.eco h1{font-size:clamp(2rem,8.6vw,3rem);line-height:1.06;text-wrap:balance}
.eco .hero-art{max-width: min(100%,46vh,480px)}
.eco .micro{margin-top:10px}.eco .hero-desc{font-size:1rem;text-wrap:pretty}
.eco .cta{font-size:clamp(.75rem,3.5vw,.95rem);padding-inline:8px}
.costs{display:grid;align-items:center;gap:26px}
.costs h2{margin:12px 0 18px;text-wrap:balance}
.receipt{background:linear-gradient(135deg,#2c2016,#19130f);border:1px solid #654626;border-radius:20px;padding:6px clamp(16px,4vw,34px) 20px}
.receipt div{display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid #ffffff17;font-weight:600}
.receipt small{display:block;color:var(--muted);font-weight:400}
.receipt b{color:var(--gold);font-variant-numeric:tabular-nums}
.receipt div:last-of-type{font-size:1.3rem;border:0}
.receipt p{font-size:.8rem}
@media(min-width:850px){
.eco,.costs{grid-template-columns:1fr 1fr;text-align:left;column-gap:4%}
.eco{padding:60px 0;gap:20px 3%}
.eco .brand,.eco .micro{margin-left:0;text-align:left}
.eco h1{font-size:clamp(3rem,4.4vw,4rem)}
.eco .show{grid-column:2;grid-row:1/5}
.eco .hero-art{max-width:100%}.eco .hero-desc{font-size:1.1rem}}
`;
const variant=html.replace(styles,'').replace(heroOriginal,ecoHero)
.replace(section('strip-inner'),s=>s+costs+styles)
.replace(next,personal)
.replace('Videoaulas práticas</h3>','Videoaulas do Premium</h3>')
.replace('Aprenda no seu ritmo e desenvolva uma nova habilidade.','Escolha seu primeiro modelo e pratique em casa.')
.replace('<b>ACADEMY</b>','<b>PRO</b>')
.replace(/<title>.*?<\/title>/,'<title>Faça suas próprias tranças | Método Nagô Pro</title>')
.replace(/<meta name="description"[^>]+>/,'<meta name="description" content="Aprenda tranças nagô em casa com apostilas e mais de 50 modelos. Planos a partir de '+brl(offer.basic)+'. Videoaulas no Premium.">')
.replace('</style>',ecoCSS+'</style>');
await mkdir('dist/economia',{recursive:true});
await writeFile('dist/economia/index.html',variant);
