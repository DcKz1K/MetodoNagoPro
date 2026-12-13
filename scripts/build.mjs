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

