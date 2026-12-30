import {readFile,writeFile,mkdir,cp,rm,unlink} from 'node:fs/promises';
import {createHash} from 'node:crypto';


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
for(const url of ['/images/kit-premium-600.webp','/images/biblioteca.webp','/images/carnaval-540.webp'])await fingerprint(url);
for(const m of markup.matchAll(/<img [^>]*?src="(\/images\/[\w.-]+)"/g)) await fingerprint(m[1]);
markup=markup.replace(/\/images\/[\w.-]+/g,url=>paths.get(url)||url);
const preload='';
html=html.replace(/<link [^>]*rel="preload"[^>]*as="image"[^>]*>/g,'')
 .replace(/<link [^>]*href="\/src\/style.css"[^>]*>/,()=>preload+
 '<link rel="modulepreload" href="/src/main.js"><link rel="modulepreload" href="/src/config.js"><link rel="modulepreload" href="/src/tracking.js"><style>'+css+'</style>')
 .replace('<div id="app"></div>',()=>'<div id="app">'+markup+'</div>');
const runtime=source.slice(end);
const helpers=source.slice(source.indexOf('const money='),source.indexOf('const img='));
await writeFile('dist/src/main.js',imports+'\n'+helpers+runtime);
await writeFile('dist/index.html',html);
console.log('Página principal pronta');



