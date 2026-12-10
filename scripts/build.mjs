import {cp, mkdir, rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); await mkdir('dist');
for(const f of ['index.html','src','public']) await cp(f,`dist/${f}`,{recursive:true});
// A Vercel serve os arquivos de dist a partir da raiz da URL.
await cp('public/images', 'dist/images', {recursive:true});
console.log('Build concluído: dist/');
