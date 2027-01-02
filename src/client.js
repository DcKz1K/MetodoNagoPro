import {offer as o} from './config.js';
import {initTracking,track,consent} from './tracking.js';
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
// A galeria entra em rede ao se aproximar da tela, inclusive na navegação por âncoras.
function prepareMedia(){
 const targets=document.querySelectorAll('[data-photo],video[data-poster]');
 function load(el){
   if(el.dataset.photo){
     el.src=el.dataset.photo;
     el.removeAttribute('data-photo');
   }else if(el.dataset.poster){
     el.poster=el.dataset.poster;
     el.removeAttribute('data-poster');
   }
 }
 if(!('IntersectionObserver' in window)){targets.forEach(load);return}
 const near=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries)if(isIntersecting){
     near.unobserve(target);
     if(target.id==='galeria')target.querySelectorAll('[data-photo]').forEach(load);
     else load(target);
   }
 },{rootMargin:'72px 0px'});
 near.observe(document.getElementById('galeria'));
 targets.forEach(el=>{if(!el.closest('#galeria'))near.observe(el)});
}
prepareMedia();
const info=document.querySelector('#info'), upgrade=document.querySelector('#upgrade');
const showInfo=(title,body)=>{if(upgrade.open)upgrade.close(); document.querySelector('#info-title').textContent=title;document.querySelector('#info-body').textContent=body;info.showModal()};
function safeUrl(s){try{const u=new URL(s);return u.protocol==='https:'?u:null}catch{return null}}
function checkout(plan){const url=safeUrl(({premium:o.checkoutPremium,basic:o.checkoutBasic,upgrade:o.checkoutUpgrade})[plan]);if(!url){showInfo('Checkout ainda não configurado','A compra será disponibilizada assim que o responsável configurar o link de pagamento. Nenhum valor foi cobrado.');return} const current=new URLSearchParams(location.search);for(const [k,v] of current)if((k.startsWith('utm_')||['fbclid','src','sck'].includes(k))&&!url.searchParams.has(k))url.searchParams.set(k,v);location.assign(url.href)}
document.addEventListener('click',e=>{const el=e.target.closest('button');if(!el)return;if(el.hasAttribute('data-close'))el.closest('dialog').close();if(el.dataset.buy){if(el.dataset.buy==='basic'&&o.enableUpgrade)upgrade.showModal();else checkout(el.dataset.buy)}if(el.dataset.checkout)checkout(el.dataset.checkout);if(el.dataset.info){const k=el.dataset.info;const url=safeUrl(({terms:o.termsUrl,privacy:o.privacyUrl,refund:o.refundUrl})[k]);if(url){location.assign(url.href);return}if(k==='support'){const w=o.supportWhatsApp.replace(/\D/g,'');if(w){location.assign('https://wa.me/'+w);return}if(o.supportEmail){location.assign('mailto:'+o.supportEmail);return}}showInfo(({terms:'Termos de uso',privacy:'Privacidade',refund:'Reembolso',support:'Suporte'})[k],k==='refund'?'A oferta prevê 7 dias de garantia. O canal de solicitação deve ser configurado pelo responsável pela venda.': 'Informações oficiais ainda não configuradas pelo responsável pela venda.')}if(el.dataset.consent){consent(el.dataset.consent);document.querySelector('#cookie').hidden=true}if(el.hasAttribute('data-consent-settings'))document.querySelector('#cookie').hidden=false;});
for(const d of [info,upgrade,document.querySelector('#gift')])d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
if(o.promotionEndsAt){const end=Date.parse(o.promotionEndsAt);if(Number.isFinite(end)&&end>Date.now()){const tick=()=>{const t=Math.max(0,Math.floor((end-Date.now())/1000));document.querySelector('#countdown').textContent=t?`· ${Math.floor(t/3600)}h ${Math.floor(t%3600/60)}m ${t%60}s`:''};tick();setInterval(tick,1000)}}
// Todos os cálculos usam centavos. Campos vazios contam como zero.
const ledger=document.querySelector('.ledger');
function calculate(){
  const inputs=[...ledger.querySelectorAll('input')];
  const values=inputs.map(el=>{
    const raw=el.value.trim().replace(',','.') || '0';
    const qty=el.type==='number';
    const ok=!el.validity.badInput && (qty ? /^\d{1,2}$/.test(raw) : /^\d{1,6}(\.\d{0,2})?$/.test(raw));
    el.setAttribute('aria-invalid',String(!ok));
    return ok ? Math.round(Number(raw)*(qty?1:100)) : NaN;
  });
  const costs=values.pop();
  let gross=0;
  for(let i=0;i<values.length;i+=2)gross+=values[i]*values[i+1];
  const valid=Number.isFinite(gross-costs);
  document.getElementById('gross').textContent=valid?money(gross/100):'—';
  document.getElementById('balance').textContent=valid?money((gross-costs)/100):'—';
  document.getElementById('warning').textContent=valid?'':'Use preços e custos positivos ou zero, sem pontos de milhar. Informe de 0 a 99 clientes por estilo.';
}
ledger.addEventListener('input',calculate);
calculate();

const gallery=document.getElementById('galeria');
const [prev,next]=document.querySelectorAll('.arrows button');
function updateGallery(){
  const x=gallery.scrollLeft,limit=gallery.scrollWidth-gallery.clientWidth;
  if(prev.disabled!==(x<=2))prev.disabled=x<=2;
  if(next.disabled!==(x>=limit-2))next.disabled=x>=limit-2;
}
function slide(direction){
  const distance=gallery.children[1].offsetLeft-gallery.children[0].offsetLeft;
  gallery.scrollBy({left:direction*distance,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
prev.onclick=()=>slide(-1);
next.onclick=()=>slide(1);
gallery.addEventListener('scroll',updateGallery,{passive:true});
window.addEventListener('resize',updateGallery);
if('ResizeObserver' in window)new ResizeObserver(updateGallery).observe(gallery);
else updateGallery();

const variations=[
 ['Contorno rosa com fio acetinado','Argola dourada na ponta do coração','Coração duplo com linha natural','Detalhes em lilás e prata','Coração de um lado e cachos soltos do outro','Contorno com gel capilar dourado'],
 ['Três linhas com fio azul','Duas tranças finas e uma larga','Pontas com miçangas peroladas','Lateral em zigue-zague com prata','Fitas nas cores do bloco','Risca curva com argolas pequenas'],
 ['Miçangas transparentes nas pontas','Franja de tranças com dourado','Cachos com fios de cobre','Trança central com pingente leve','Laterais em rosa e roxo','Pontas com contas de madeira'],
 ['Rabo alto com laço de cetim','Rabo baixo com elásticos coloridos','Base enrolada com fio metalizado','Ponta dividida em duas tranças','Rabo alto com cachos nas pontas','Fita neon entrelaçada no comprimento'],
 ['Quatro linhas com fios coloridos','Duas tranças centrais com fitas','Tranças finas com contas verdes','Linhas de larguras alternadas','Mecha frontal com gel capilar prateado','Dupla de linhas com pontas em degradê']
];
const choose=document.getElementById('base-style');
choose.onchange=()=>document.getElementById('ideas').replaceChildren(...variations[choose.selectedIndex].map(t=>{
  const li=document.createElement('li');li.textContent=t;return li;
}));
choose.onchange();
function download(blob,name){
  const a=document.createElement('a');
  const url=URL.createObjectURL(blob);
  a.download=name;a.href=url;
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
document.getElementById('export-day').onclick=()=>{
  const day=document.getElementById('day');
  if(!day.value){day.required=true;day.reportValidity();return}
  const slots=[...document.querySelectorAll('.slot')].map(row=>{
    const [time,notes]=row.querySelectorAll('input');
    return (time.value||'A combinar')+'  •  '+(notes.value.trim()||'Livre');
  }).sort();
  download(new Blob(['\uFEFFAgenda de tranças  |  '+day.value.split('-').reverse().join('/')+'\r\n\r\n'+slots.join('\r\n')],{type:'text/plain;charset=utf-8'}),'Agenda-'+day.value+'.txt');
};
document.getElementById('export-art').onclick=async()=>{
  const status=document.getElementById('art-feedback');
  try{
    const pic=new Image();
    pic.src=document.querySelector('.fest-photo img').src;
    await pic.decode();
    const canvas=document.createElement('canvas');
    canvas.width=1080;canvas.height=1920;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#180d0a';ctx.fillRect(0,0,1080,1920);
    ctx.drawImage(pic,0,0,1080,1080);
    const shade=ctx.createLinearGradient(0,740,0,1080);
    shade.addColorStop(0,'rgba(24,13,10,0)');shade.addColorStop(1,'#180d0a');
    ctx.fillStyle=shade;ctx.fillRect(0,740,1080,340);
    ctx.textAlign='center';
    function line(text,y,font,color){ctx.font=font;ctx.fillStyle=color;ctx.fillText(text,540,y,960)}
    line('C A R N A V A L   2 0 2 7',1040,'bold 38px Arial','#ffb14e');
    line(document.getElementById('art-text').value,1210,'italic 128px Georgia','#ffe2ac');
    line('Tranças nagô',1340,'bold 84px Arial','#fff8f0');
    line('Me chame para combinar seu horário',1480,'48px Arial','#fff4eb');
    line(document.getElementById('art-name').value.trim(),1610,'bold 58px Arial','#ff9caa');
    line('Imagem ilustrativa gerada por IA',1740,'30px Arial','#cfbbae');
    canvas.toBlob(blob=>{
      if(blob){download(blob,'Trancas-Carnaval-2027.jpg');status.textContent='Arte pronta. Confira os downloads do navegador.'}
      else status.textContent='Não foi possível salvar. Tente outro navegador.';
    },'image/jpeg',.92);
  }catch{status.textContent='Não foi possível carregar a imagem. Recarregue a página e tente de novo.'}
};

if('IntersectionObserver' in window){
  const dock=document.querySelector('.dock'),intro=document.querySelector('.opening');
  const blocks=[...document.querySelectorAll('.offers,.simcta,.guarantee,.final-cta,footer')];
  function positionDock(){
    dock.hidden=intro.getBoundingClientRect().bottom>0 || blocks.some(node=>{
      const rect=node.getBoundingClientRect();
      return rect.top<innerHeight && rect.bottom>0;
    });
  }
  const observer=new IntersectionObserver(positionDock);
  observer.observe(intro);
  blocks.forEach(node=>observer.observe(node));
}

const demo=document.querySelector('#biblioteca video');
for(const b of document.querySelectorAll('[data-time]'))b.onclick=()=>{
  demo.currentTime=Number(b.dataset.time);
  demo.play().catch(()=>demo.focus());
  demo.scrollIntoView({block:'center'});
};
initTracking();

// Presente de saída da página de renda extra.
function setupGift(){
  const gift=document.querySelector('#gift');
  if(!gift || !o.enableUpgrade || !o.checkoutUpgrade || typeof gift.showModal!=='function')return;
// Uma exibição por página e por sessão, mesmo com UTMs ou barra final.
  const route=location.pathname.replace(/\/+$/,'')||'/';
  const key='nago-exit-v2:'+route;
  try{if(sessionStorage.getItem(key))return}catch{}
  let seen=false, buying=false, taps=0, hidden=false;
  const trigger=gift.querySelector('.gift-open'), redeem=gift.querySelector('[data-redeem]');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function show(explicit=false){
    if(seen||buying||document.hidden||document.fullscreenElement||document.querySelector('dialog[open]'))return;
    if(demo&&!demo.paused){
      if(!explicit)return;
      demo.pause();
    }
    gift.showModal();
    seen=true;
    try{sessionStorage.setItem(key,'1')}catch{}
    gift.querySelector('#gift-title').focus({preventScroll:true});
  }
  // Uma única etapa após interação. Nunca rearmar no Voltar.
  // Se houver navegação para uma seção, usar a própria etapa dessa seção.
  let armed=false, prevHash=location.hash;
  document.addEventListener('click',e=>{
    const el=e.target;
    if(el.closest('[data-checkout],[data-buy="premium"],[data-redeem]')){buying=true;return}
    if(seen||buying||!e.isTrusted||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    const anchor=el.closest('a[href^="#"]');
    if(anchor&&history.state?.nagoGift===key){
      e.preventDefault();
      location.replace(anchor.href);
      return;
    }
    if(armed||location.hash||el.closest('a,button,dialog,video,input,textarea,select,summary,label'))return;
    try{
      if(history.state?.nagoGift!==key)history.pushState({...history.state,nagoGift:key},'',location.href);
      armed=true;
    }catch{}
  });
  window.addEventListener('popstate',()=>{
    if(!location.hash&&(prevHash||armed)&&history.state?.nagoGift!==key)show(true);
    prevHash=location.hash;
  });
  window.addEventListener('hashchange',()=>{prevHash=location.hash});
  function leave(e){
    if(e.clientY<=5&&!e.relatedTarget&&e.buttons===0)show(true);
  }
  document.documentElement.addEventListener('mouseleave',leave);
  document.addEventListener('mouseout',leave);
  let touch=matchMedia('(pointer:coarse)').matches,high=scrollY,last=scrollY,peak=scrollY,start=0;
  window.addEventListener('touchstart',()=>{touch=true},{passive:true});
  window.addEventListener('scroll',()=>{
    if(!touch||seen)return;
    const y=Math.max(0,scrollY),now=performance.now();
    if(y>=last){peak=y;start=now}
    else if(now-start>550){peak=last;start=now}
    high=Math.max(high,y);
    // Retorno ao início ou gesto rápido para cima, sem exigir chegar ao topo.
    if(y<last&&high>innerHeight*.45&&(y<=70||peak-y>Math.max(290,innerHeight*.4)))show();
    last=y;
  },{passive:true});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)hidden=touch&&(armed||high>innerHeight*.3)&&!document.querySelector('dialog[open]')&&(!demo||demo.paused);
    else if(hidden){hidden=false;show()}
  });

  trigger.addEventListener('click',()=>{
    if(taps>=3)return;
    gift.querySelectorAll('.gift-dots i')[taps++].classList.add('lit');
    const parcel=gift.querySelector('.parcel');
    if(taps<3){
      gift.querySelector('#gift-step').textContent=taps===1?'Mais 2 toques':'Só mais 1 toque!';
      if(!reduced.matches&&parcel.animate)parcel.animate({transform:['rotate(0)','rotate(-12deg) scale(1.12)','rotate(9deg)','rotate(0)']},300);
      return;
    }
    gift.classList.add('opened');
    setTimeout(()=>{
      gift.querySelector('.gift-intro').hidden=true;
      gift.querySelector('.gift-result').hidden=false;
      gift.setAttribute('aria-labelledby','gift-win');
      if(gift.open){gift.querySelector('#gift-win').focus({preventScroll:true});gift.scrollTop=0}
    },reduced.matches?0:370);
  });
  redeem.addEventListener('click',()=>{gift.close();checkout('upgrade')});
}
setupGift();
