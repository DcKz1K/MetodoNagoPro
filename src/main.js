// Entrada para o servidor de desenvolvimento. A Vercel entrega o HTML pronto.
import {markup} from './page.js';
document.getElementById('app').innerHTML=markup;
await import('./client.js');
