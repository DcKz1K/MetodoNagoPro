import {readFile,writeFile,mkdir,copyFile,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {build,transform} from 'esbuild';
import {markup} from '../src/page.js';

const fingerprint=data=>createHash('sha256').update(data).digest('hex').slice(0,16);
const read=name=>readFile(name,'utf8');
const out='dist';
await rm(out,{recursive:true,force:true});
await mkdir(out+'/nago-assets',{recursive:true});
await mkdir(out+'/public',{recursive:true});

const [template,styles,bundle]=await Promise.all([
  read('index.html'),
  read('src/style.css').then(css=>transform(css,{loader:'css',minify:true,target:'es2020'})),
  build({entryPoints:['src/client.js'],bundle:true,write:false,format:'esm',target:'es2020',minify:true,legalComments:'none'})
]);
const js=bundle.outputFiles[0].contents;
const entry='/nago-assets/'+fingerprint(js)+'-app.js';
await writeFile(out+entry,js);

// O conteúdo visível já vem pronto. O módulo apenas ativa controles e medição.
let html=template
 .replace('<link rel="stylesheet" href="/src/style.css">',()=>'<style>'+styles.code+'</style>')
 .replace('<div id="app"></div>',()=>'<div id="app">'+markup+'</div>')
 .replace('/src/main.js',entry)
 .replace(/<button data-consent-settings>Cookies<\/button>/g,'')
 .replace(/<div class="cookie" id="cookie" hidden>.*?<\/div><\/div>/,'')
 .replace(/\n[ \t]+</g,'\n<');
if(!html.includes('<h1>')||!html.includes(entry)||html.includes('/src/'))throw Error('HTML de produção incompleto');

// O preload, o picture, o pôster e as fotos sob demanda apontam para as mesmas URLs versionadas.
const pattern=/(?<=["'\s])\/images\/[\w.-]+/g;
const paths=new Map();
for(const url of new Set(html.match(pattern))){
  const data=await readFile('public'+url);
  const dest='/nago-assets/'+fingerprint(data)+'-'+url.split('/').pop();
  await writeFile(out+dest,data);
  paths.set(url,dest);
}
html=html.replace(pattern,url=>paths.get(url));
await copyFile('public/biblioteca-nago.mp4',out+'/public/biblioteca-nago.mp4');
await writeFile(out+'/index.html',html);
console.log('Página pronta. Imagens versionadas:',paths.size);
