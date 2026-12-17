import {offer as o} from './config.js';
import {initTracking,track,consent} from './tracking.js';
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(file,alt,attrs='')=>`<img src="/images/${esc(file)}" alt="${esc(alt)}" loading="lazy" decoding="async" ${attrs}>`;
const check=s=>`<li><span class="check" aria-hidden="true">✓</span>${s}</li>`;
const btn=(s='QUERO APRENDER TRANÇAS NAGÔ')=>`<a class="cta" href="#comprar">${s}<span aria-hidden="true">→</span></a>`;
const caption=o.illustrativeAssets?'<p class="visual-note">Imagens de referência geradas por IA. Mockups ilustrativos.</p>':'';
const base=['Apostilas digitais ilustradas','Mais de 50 modelos de tranças nagô','Guia de materiais básicos','Acesso vitalício','7 dias de garantia'];
const premium=['Videoaulas práticas passo a passo','Apostilas digitais ilustradas','Mais de 50 modelos de tranças nagô',...o.bonuses.map(x=>esc(x[0])),'Certificado de conclusão','Acesso vitalício','7 dias de garantia'];
const faq=[['Preciso saber fazer tranças?','Não. A proposta do treinamento é começar pelos fundamentos e avançar no seu ritmo.'],['O curso é totalmente online?','Sim. Você pode estudar pelo celular, tablet ou computador.'],['Como recebo meu acesso?','Após a confirmação do pagamento, siga as instruções de acesso enviadas pela plataforma de venda.'],['O acesso é vitalício?','Sim, sem mensalidades, conforme as condições da oferta.'],['Qual é a diferença entre os planos?','O Básico inclui apostilas, modelos e guia de materiais. O Premium inclui também videoaulas, os quatro bônus e certificado.'],['Vou receber certificado?','Sim, no plano Premium, após a conclusão do treinamento. É um certificado de curso livre.'],['Posso rever as aulas?','Sim, no plano Premium, você pode rever as aulas no seu ritmo.'],['Como funciona a garantia?','Você pode solicitar reembolso em até 7 dias, conforme as condições da compra.'],['Existe mensalidade?','Não. Os dois planos têm pagamento único.']];
const sectionHead=(tag,title,sub='')=>`<header class="section-head"><span class="eyebrow">${tag}</span><h2>${title}</h2>${sub?`<p>${sub}</p>`:''}</header>`;
const modelCard=([name,file])=>`<article class="model-card">${img(file,`Referência de trança: ${name}`,'width="360" height="360"')}<div><span class="tiny">MODELO</span><h3>${esc(name)}</h3></div></article>`;
const carousel=(items,cls='')=>`<div class="carousel ${cls}" data-carousel tabindex="0" aria-label="Carrossel de modelos"><div class="track">${items}<div class="copy-track" aria-hidden="true" inert>${items}</div></div></div>`;
const cert=`<div class="certificate"><div class="cert-inner"><span class="tiny">CURSO TRANÇAS NAGÔ</span><div class="cert-emblem">✦</div><strong>Certificado</strong><span>DE CONCLUSÃO</span><p>Modelo ilustrativo</p><div class="cert-line"></div><small>Curso livre · Treinamento online</small></div></div>`;
const plans=`<div class="plan-grid"><article class="plan premium"><div class="ribbon">✦ MAIS COMPLETO</div><span class="eyebrow">ACESSO PREMIUM</span><h3>Curso completo</h3>${`<img src="${esc(o.heroImage)}" alt="Representação ilustrativa do curso" loading="lazy" decoding="async" class="plan-art" width="600" height="400">`}<div class="price">${money(o.premium)}</div><p class="muted">Pagamento único · Sem mensalidade</p><ul>${premium.map(check).join('')}</ul><button class="cta" data-buy="premium">QUERO O CURSO COMPLETO <span>→</span></button><p class="micro">Compra segura · Acesso após aprovação</p></article><article class="plan basic"><span class="eyebrow">ACESSO BÁSICO</span><h3>Comece pelo essencial</h3>${img('nago-capa-apostila.webp','Mockup das apostilas','class="basic-art" width="360" height="300"')}<div class="price">${money(o.basic)}</div><p class="muted">Pagamento único · Sem mensalidade</p><ul>${base.map(check).join('')}<li class="excluded">× Sem videoaulas</li><li class="excluded">× Sem certificado</li><li class="excluded">× Sem pacote completo de bônus</li></ul><button class="cta secondary" data-buy="basic">QUERO O ACESSO BÁSICO <span>→</span></button><p class="micro">Compra segura · Acesso após aprovação</p></article></div>`;
document.querySelector('#app').innerHTML=`
<div class="topbar"><span class="dot"></span> OFERTA ESPECIAL • PLANOS A PARTIR DE ${money(o.basic)} <span id="countdown"></span></div>
<main>
<nav class="mast wrap"><strong>NAGÔ <i>Pro</i></strong><a href="#biblioteca">▷ &nbsp; Ver por dentro</a></nav>
<section class="intro wrap">
<div class="pitch"><span class="eyebrow">TRANÇAS NAGÔ &nbsp; / &nbsp; DO ZERO</span>
<h1>Aprenda a trançar e <em>atenda em casa</em></h1></div>
<div class="kit-art"><img src="/images/kit-premium-1200.webp" srcset="/images/kit-premium-600.webp 600w, /images/kit-premium-1200.webp 1200w" sizes="(max-width:839px) min(94vw,520px), min(54vw,565px)" width="1200" height="800" alt="Método Nagô Pro Premium com videoaulas, apostilas, mais de 50 modelos, guia de materiais, divisão e preparação, catálogo de inspirações, calculadora de preços e certificado" fetchpriority="high"></div>
<div class="action"><p>Comece pela divisão das mechas, pratique o acabamento e monte seu catálogo com <strong>mais de 50 modelos.</strong></p>
${btn('QUERO APRENDER A TRANÇAR')}<p class="micro">Pagamento único · Acesso vitalício · 7 dias de garantia</p></div>
</section>
<section id="biblioteca"><div class="wrap demo">
<header><span class="eyebrow">POR DENTRO DO PREMIUM &nbsp; / &nbsp; 28 S</span><h2>Conheça a <em>biblioteca Nagô Pro</em></h2></header>
<video controls playsinline preload="none" poster="/images/biblioteca.webp" width="720" height="1280" aria-label="Demonstração sem áudio da área de membros" src="/public/biblioteca-nago.mp4"></video>
<div class="guide"><p>Acompanhe o passeio pela área de membros ou toque em uma etapa para ir direto a ela.</p>
<button data-time="3">Videoaulas por módulo <span>00:03 ▷</span></button>
<button data-time="16">Lista de materiais <span>00:16 ▷</span></button>
<button data-time="20">Calculadora de preços <span>00:20 ▷</span></button>
<a href="#comprar">Comparar os planos →</a></div>
</div></section>
<section class="section shade"><div class="wrap">${sectionHead('BIBLIOTECA DE ESTILOS','<em>+50 modelos</em> em um só acesso','Explore estilos clássicos e criativos.')} ${carousel(o.models.map(modelCard).join(''))}${caption}<div class="center">${btn('QUERO ACESSAR OS MODELOS')}</div></div></section>
<section class="section wrap split"><div>${sectionHead('UMA NOVA HABILIDADE','Desenvolva sua técnica e <em>novas oportunidades</em>')}<ul class="benefits">${['Comece mesmo sem experiência','Pratique no conforto de casa','Faça tranças em familiares e amigas','Amplie seu catálogo de serviços','Desenvolva uma habilidade profissional','Atenda clientes quando estiver preparada'].map(check).join('')}</ul><p class="muted small">Resultados dependem de estudo, prática e dedicação.</p></div><div class="feature-art">${img('np-fulani540.webp','Referência de estilo de trança nagô','width="360" height="360"')}</div></section>
<section class="section shade"><div class="wrap split"><div>${sectionHead('INCLUSO NO PREMIUM','Seu <em>certificado</em> de conclusão','Ao concluir o treinamento, receba seu certificado digital de curso livre, disponível para impressão.')}<p class="muted small">Não representa habilitação profissional oficial ou reconhecimento pelo MEC.</p></div>${cert}</div></section>
${o.testimonials.length?`<section class="section wrap">${sectionHead('DEPOIMENTOS','O que nossas alunas dizem')}${carousel(o.testimonials.map(t=>`<article class="testimonial"><img loading="lazy" src="${esc(t.image)}" alt="${esc(t.alt)}"></article>`).join(''))}</section>`:''}
<section class="section wrap">${sectionHead('SÓ NO PREMIUM','Ganhe também <em>4 bônus exclusivos</em>','Materiais complementares para organizar seu aprendizado e seus serviços.')}<div class="bonus-grid">${o.bonuses.map(([title,desc],i)=>`<article class="bonus"><div class="bonus-art">${img((i<3?`nago-capa-bonus${i+1}.webp`:`bonus${i+1}.svg`),`Capa ilustrativa do bônus ${i+1}`,'width="360" height="300"')}</div><div><span class="tiny">BÔNUS 0${i+1}</span><h3>${esc(title)}</h3><p>${esc(desc)}</p><span class="pill">INCLUSO NO PREMIUM</span></div></article>`).join('')}</div>${caption}</section>
<section class="section offers" id="comprar"><div class="wrap">${sectionHead('ESCOLHA SEU ACESSO','Comece hoje com o <em>plano ideal</em>','Pagamento único, acesso após a confirmação e 7 dias de garantia.')}${plans}</div></section>
<section class="section wrap guarantee"><div class="seal"><span>GARANTIA</span><strong>7</strong><span>DIAS</span></div><div>${sectionHead('COMPRE COM TRANQUILIDADE','Você tem <em>7 dias de garantia</em>','Conheça o conteúdo. Se não for para você, solicite o reembolso dentro do prazo de 7 dias, conforme as condições da compra.')}${btn('QUERO COMEÇAR AGORA')}</div></section>
<section class="section shade"><div class="wrap faq">${sectionHead('TIRE SUAS DÚVIDAS','Perguntas <em>frequentes</em>')}${faq.map(([q,a])=>`<details><summary>${q}<span>+</span></summary><p>${a}</p></details>`).join('')}</div></section>
<section class="section wrap final-cta">${sectionHead('SEU PRÓXIMO PASSO','Comece hoje a aprender <em>Tranças Nagô</em>','Aprenda no seu ritmo e desenvolva uma nova habilidade.')}${btn('QUERO GARANTIR MEU ACESSO')}<p class="micro">Planos a partir de ${money(o.basic)} · 7 dias de garantia</p></section></main>
<footer><div class="wrap"><div class="brand"><span class="brand-mark">✦</span> NAGÔ <b>PRO</b></div><p>© ${new Date().getFullYear()} ${esc(o.name)}. Todos os direitos reservados.</p>${o.seller?`<p>${esc(o.seller)}</p>`:''}<div class="footer-links"><button data-info="terms">Termos de uso</button><button data-info="privacy">Privacidade</button><button data-info="refund">Reembolso</button><button data-info="support">Suporte</button><button data-consent-settings>Cookies</button></div><p class="micro">Este site não é afiliado à Meta, Facebook ou Instagram. Resultados individuais variam de acordo com estudo e prática.</p></div></footer>
<dialog id="upgrade" aria-labelledby="upgrade-title"><button class="close" data-close aria-label="Fechar">×</button><span class="eyebrow">OFERTA DE UPGRADE</span><h2 id="upgrade-title">Por apenas <em>${money(o.upgrade-o.basic)} a mais</em>, leve o curso completo!</h2><img src="${esc(o.heroImage)}" alt="Mockup conceitual do curso" width="600" height="400"><ul>${['Videoaulas práticas','4 bônus exclusivos','Certificado de conclusão','Tudo do plano básico'].map(check).join('')}</ul><div class="price">${money(o.upgrade)}</div><button class="cta" data-checkout="upgrade">SIM, QUERO O ACESSO COMPLETO →</button><button class="decline" data-checkout="basic">Não, continuar com o básico por ${money(o.basic)}</button></dialog>
<dialog id="gift" aria-labelledby="gift-title">
<button type="button" class="close" data-close aria-label="Fechar presente">×</button>
<div class="gift-intro">
<span class="gift-tag">✦ &nbsp; Antes de você ir</span>
<h2 id="gift-title" tabindex="-1">Ei, espera! <em>Abra seu presente.</em></h2>
<p>Tem uma oferta especial do <strong>Método Nagô Pro</strong> aqui dentro.</p>
<button type="button" class="gift-open" aria-describedby="gift-step" aria-label="Abrir o presente">
<span class="gift-stage" aria-hidden="true">
<span class="rays"></span>
<span class="parcel"><span class="lid"><i></i></span></span>
<b>✦</b><b>✦</b><b>✦</b><b>✦</b></span>
<span class="gift-dots" aria-hidden="true"><i></i><i></i><i></i></span>
<span id="gift-step" aria-live="polite">Toque 3 vezes no presente</span>
</button>
</div>
<div class="gift-result" hidden>
<span class="gift-tag">✦ &nbsp; Presente liberado</span>
<h2 id="gift-win" tabindex="-1">Nagô Pro <em>Premium</em></h2>
<img loading="lazy" src="/images/kit-premium-600.webp" width="600" height="400" alt="Kit Premium do Método Nagô Pro">
<p>Videoaulas, apostilas, mais de 50 modelos, 4 bônus e certificado.</p>
<div class="gift-price"><s>${money(o.premium)}</s> <strong>${money(o.upgrade)}</strong></div>
<button type="button" class="cta" data-redeem>QUERO O PREMIUM POR ${money(o.upgrade)} →</button>
<p class="micro">Pagamento único · Acesso vitalício · 7 dias de garantia</p>
</div>
</dialog>

<dialog id="info" aria-labelledby="info-title"><button class="close" data-close aria-label="Fechar">×</button><h2 id="info-title"></h2><div id="info-body"></div></dialog>
<div class="cookie" id="cookie" hidden><div><strong>Suas escolhas de privacidade</strong><p>Utilizamos armazenamento essencial e, com sua autorização, medição de anúncios da Meta.</p></div><div><button class="cookie-btn" data-consent="no">Recusar opcionais</button><button class="cookie-btn accept" data-consent="yes">Aceitar opcionais</button></div></div>`;
const info=document.querySelector('#info'), upgrade=document.querySelector('#upgrade');
const showInfo=(title,body)=>{if(upgrade.open)upgrade.close(); document.querySelector('#info-title').textContent=title;document.querySelector('#info-body').textContent=body;info.showModal()};
function safeUrl(s){try{const u=new URL(s);return u.protocol==='https:'?u:null}catch{return null}}
function checkout(plan){const url=safeUrl(({premium:o.checkoutPremium,basic:o.checkoutBasic,upgrade:o.checkoutUpgrade})[plan]);if(!url){showInfo('Checkout ainda não configurado','A compra será disponibilizada assim que o responsável configurar o link de pagamento. Nenhum valor foi cobrado.');return} const current=new URLSearchParams(location.search);for(const [k,v] of current)if((k.startsWith('utm_')||['fbclid','src','sck'].includes(k))&&!url.searchParams.has(k))url.searchParams.set(k,v);location.assign(url.href)}
document.addEventListener('click',e=>{const el=e.target.closest('button');if(!el)return;if(el.hasAttribute('data-close'))el.closest('dialog').close();if(el.dataset.buy){if(el.dataset.buy==='basic'&&o.enableUpgrade)upgrade.showModal();else checkout(el.dataset.buy)}if(el.dataset.checkout)checkout(el.dataset.checkout);if(el.dataset.info){const k=el.dataset.info;const url=safeUrl(({terms:o.termsUrl,privacy:o.privacyUrl,refund:o.refundUrl})[k]);if(url){location.assign(url.href);return}if(k==='support'){const w=o.supportWhatsApp.replace(/\D/g,'');if(w){location.assign('https://wa.me/'+w);return}if(o.supportEmail){location.assign('mailto:'+o.supportEmail);return}}showInfo(({terms:'Termos de uso',privacy:'Privacidade',refund:'Reembolso',support:'Suporte'})[k],k==='refund'?'A oferta prevê 7 dias de garantia. O canal de solicitação deve ser configurado pelo responsável pela venda.': 'Informações oficiais ainda não configuradas pelo responsável pela venda.')}if(el.dataset.consent){consent(el.dataset.consent);document.querySelector('#cookie').hidden=true}if(el.hasAttribute('data-consent-settings'))document.querySelector('#cookie').hidden=false;});
for(const d of [info,upgrade,document.querySelector('#gift')])d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
if(o.promotionEndsAt){const end=Date.parse(o.promotionEndsAt);if(Number.isFinite(end)&&end>Date.now()){const tick=()=>{const t=Math.max(0,Math.floor((end-Date.now())/1000));document.querySelector('#countdown').textContent=t?`· ${Math.floor(t/3600)}h ${Math.floor(t%3600/60)}m ${t%60}s`:''};tick();setInterval(tick,1000)}}
// Auto-scroll contínuo: pausa com interação e respeita movimento reduzido.
for(const car of document.querySelectorAll('[data-carousel]')){let paused=false, until=0, prev=0;const track=car.querySelector('.track'), duplicate=car.querySelector('.copy-track');const step=t=>{if(prev&&t-prev<100&&!paused&&t>until&&!matchMedia('(prefers-reduced-motion: reduce)').matches){car.scrollLeft+=Math.max(1,Math.round((t-prev)*.035));const limit=duplicate.offsetLeft-track.offsetLeft;if(limit>0&&car.scrollLeft>=limit)car.scrollLeft-=limit}prev=t;requestAnimationFrame(step)};car.addEventListener('mouseenter',()=>paused=true);car.addEventListener('mouseleave',()=>paused=false);car.addEventListener('focusin',()=>paused=true);car.addEventListener('focusout',()=>paused=false);car.addEventListener('touchstart',()=>paused=true,{passive:true});car.addEventListener('touchend',()=>{paused=false;until=performance.now()+2500},{passive:true});car.addEventListener('wheel',()=>until=performance.now()+2500,{passive:true});requestAnimationFrame(step)}
// Não abrir a faixa de privacidade automaticamente; disponível pelo link Cookies no rodapé.
const demo=document.querySelector('#biblioteca video');
for(const b of document.querySelectorAll('[data-time]'))b.onclick=()=>{
  demo.currentTime=Number(b.dataset.time);
  demo.play().catch(()=>demo.focus());
  demo.scrollIntoView({block:'center'});
};
initTracking();

// Presente de saída compartilhado pelas duas variantes da LP.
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
