import {cp, mkdir, rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); await mkdir('dist');
for(const f of ['index.html','src','public']) await cp(f,`dist/${f}`,{recursive:true});
console.log('Build concluído: dist/');
