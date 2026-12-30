import {offer as o} from './config.js';
import {initTracking,track,consent} from './tracking.js';
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(file,alt,attrs='')=>`<img src="/images/${esc(file)}" alt="${esc(alt)}" loading="lazy" decoding="async" ${attrs}>`;
const check=s=>`<li><span class="check" aria-hidden="true">✓</span>${s}</li>`;
const btn=(s='QUERO APRENDER TRANÇAS NAGÔ')=>`<a class="cta" href="#comprar">${s}<span aria-hidden="true">→</span></a>`;

const base=['Apostilas digitais ilustradas','Mais de 50 modelos de tranças nagô','Guia de materiais básicos','Acesso vitalício','7 dias de garantia'];

const faq=[['Posso continuar estudando depois do Carnaval?','Sim. Os dois planos têm acesso vitalício. Você pode seguir praticando e adaptar as tranças para outras ocasiões.'],['O curso garante que vou conseguir clientes?','Não. O método ensina as técnicas. Os resultados dependem da prática, da divulgação, dos custos e da procura na sua região.'],['Preciso saber fazer tranças?','Não. A proposta do treinamento é começar pelos fundamentos e avançar no seu ritmo.'],['O curso é totalmente online?','Sim. Você pode estudar pelo celular, tablet ou computador.'],['Como recebo meu acesso?','Após a confirmação do pagamento, siga as instruções de acesso enviadas pela plataforma de venda.'],['O acesso é vitalício?','Sim, sem mensalidades, conforme as condições da oferta.'],['Qual é a diferença entre os planos?','O Básico inclui apostilas, modelos e guia de materiais. O Premium inclui também videoaulas, os quatro bônus e certificado.'],['Vou receber certificado?','Sim, no plano Premium, após a conclusão do treinamento. É um certificado de curso livre.'],['Posso rever as aulas?','Sim, no plano Premium, você pode rever as aulas no seu ritmo.'],['Como funciona a garantia?','Você pode solicitar reembolso em até 7 dias, conforme as condições da compra.'],['Existe mensalidade?','Não. Os dois planos têm pagamento único.']];
const sectionHead=(tag,title,sub='')=>`<header class="section-head"><span class="eyebrow">${tag}</span><h2>${title}</h2>${sub?`<p>${sub}</p>`:''}</header>`;
const looks=[
 ['Nagô coração','np-coracao540.webp','Desenho na lateral'],
 ['Nagô lateral','np-lateral540.webp','Cachos soltos'],
 ['Fulani com cachos','np-fulani540.webp','Tranças com acessórios'],
 ['Rabo de cavalo','np-rabo540.webp','Preso no alto']
];
const services=[
  ['Nagô simples','nago-foto-classica.webp',60],
  ['Nagô masculina','np-masculina540.webp',65],
  ['Fulani com cachos','np-fulani540.webp',130]
];
const steps=[
 ['Pratique um modelo','Comece pela divisão das mechas e treine uma nagô simples até conseguir repetir o acabamento.'],
 ['Monte uma vitrine','Fotografe o que você já sabe fazer e escolha os estilos que quer oferecer para os blocos.'],
 ['Defina o preço','Anote quanto tempo levou, some os materiais e inclua os acessórios no orçamento.'],
 ['Abra a agenda','Divulgue os horários no WhatsApp. Combine com cada cliente o modelo, o valor e a hora de terminar.']
];
const plans=`<div class="plan-grid">
 <article class="plan premium">
  <div class="ribbon">✦ &nbsp; O MAIS COMPLETO</div>
  <h3>Nagô Pro <em>Premium</em></h3>
  <img src="${esc(o.heroImage)}" alt="Kit do curso completo" loading="lazy" decoding="async" class="plan-art" width="600" height="400">
  <ul>${['Videoaulas passo a passo','Apostilas ilustradas e mais de 50 modelos','Certificado digital de conclusão','4 bônus, incluindo a calculadora de preços','Acesso vitalício'].map(check).join('')}</ul>
  <div class="price">${money(o.premium)}</div>
  <p class="muted">Pagamento único · Sem mensalidade</p>
  <button class="cta" data-buy="premium">QUERO O PREMIUM <span>→</span></button>
  <p class="micro">Acesso após a confirmação do pagamento</p>
 </article>
 <article class="plan basic">
  <h3>Nagô Pro Básico</h3>
  <p class="muted">Para estudar pelas apostilas</p>
  <ul>${base.map(check).join('')}<li class="excluded">× Sem videoaulas e certificado</li><li class="excluded">× Sem calculadora e pacote completo de bônus</li></ul>
  <div class="price">${money(o.basic)}</div>
  <p class="muted">Pagamento único · Sem mensalidade</p>
  <button class="cta secondary" data-buy="basic">QUERO O BÁSICO <span>→</span></button>
 </article>
</div>`;
document.querySelector('#app').innerHTML=`
<main>
<div class="opening">
<nav class="mast wrap" aria-label="Menu principal">
 <strong><svg width="24" height="32" viewBox="0 0 24 34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 1C29 12 1 17 12 33M12 1C-5 12 23 17 12 33M3 7C-1 19 24 23 12 33M21 7C25 19 0 24 12 33"/></svg>NAGÔ <i>Pro</i></strong>
 <div><a href="#modelos">Modelos</a><a href="#simular">Simulador</a><a href="#biblioteca">Ver por dentro</a><a href="#comprar">Ver planos ↗</a></div>
</nav>
<section class="intro wrap">
 <div class="pitch"><span class="eyebrow">ESPECIAL CARNAVAL 2027</span>
 <h1>Enquanto umas gastam no Carnaval, outras <em>ganham com tranças.</em></h1></div>
 <div class="fest-photo"><img src="/images/carnaval-1000.webp" srcset="/images/carnaval-540.webp 540w, /images/carnaval-1000.webp 1000w" sizes="(max-width: 839px) min(100vw, 540px), min(52vw, 600px)" width="1000" height="1000" fetchpriority="high" alt="Tranças nagô em forma de coração com fios rosa e laranja, argolas douradas e glitter"></div>
 <div class="action"><p>Aprenda tranças nagô do zero e prepare-se para atender em casa antes dos bloquinhos. São <strong>mais de 50 modelos</strong> para praticar no seu ritmo.</p>
 ${btn('QUERO APRENDER PARA O CARNAVAL')}
 <p class="micro">Planos a partir de <b>${money(o.basic)}</b> &nbsp; · &nbsp; 7 dias de garantia <span id="countdown"></span></p>
 <a class="estimate" href="#simular">Simular um dia com 2 clientes ↓</a></div>
</section>
</div>
<div class="valuebar"><div class="wrap"><span>Pagamento único</span><span>Acesso vitalício</span><span>Estude pelo celular</span></div></div>
<section class="section wrap looks" id="modelos" aria-label="Inspirações de Carnaval">
 <div class="look-top"><div><span class="eyebrow">INSPIRAÇÕES DE CARNAVAL</span>
 <h2>Do primeiro bloco <em>à última festa</em></h2></div>
 <div class="arrows"><button type="button" aria-label="Modelos anteriores" aria-controls="galeria" disabled>←</button><button type="button" aria-label="Próximos modelos" aria-controls="galeria">→</button></div></div>
 <div id="galeria" tabindex="0" aria-label="Quatro opções de penteados" role="group">
 ${looks.map(([title,file,detail])=>`<figure>${img(file,title,'width="540" height="675"')}<figcaption><strong>${title}</strong><span>${detail}</span></figcaption></figure>`).join('')}
 </div><p class="caption">Imagens ilustrativas geradas por IA.</p>
</section>
<section class="shade section" id="simular">
 <div class="wrap simulator">
  <div><span class="eyebrow">SIMULADOR DE ATENDIMENTOS</span>
   <h2>Quanto pode render <em>um dia de folia?</em></h2>
   <p>Imagine uma nagô simples de manhã e uma fulani antes do bloco. Ajuste os valores e inclua nos custos os fios, as fitas e os acessórios.</p>
   <p>A calculadora do Premium também ajuda a definir o preço de cada penteado com base no tempo de trabalho e na margem desejada.</p>
  </div>
  <div class="ledger">
   <div class="entry legend"><strong>Penteado</strong><span>Preço (R$)</span><span>Clientes</span></div>
   ${services.map(([name,file,value],i)=>`<div class="entry service">
    <strong>${img(file,'','width="44" height="44"')}${name}</strong>
    <input type="text" inputmode="decimal" maxlength="8" value="${value}" aria-label="Preço em reais de ${name}">
    <input type="number" inputmode="numeric" min="0" max="99" step="1" value="${i===1?0:1}" aria-label="Clientes para ${name}">
   </div>`).join('')}
   <label>Custos do dia (R$)<input id="costs" type="text" inputmode="decimal" maxlength="9" value="30"></label>
   <div class="totals" aria-live="polite"><p>Faturamento <b id="gross"></b></p><p>Após os custos <b id="balance"></b></p><small id="warning"></small></div>
   <small>Valores ilustrativos. A procura e os preços variam. A simulação não garante renda.</small>
  </div>
  <div class="simcta">${btn('VER OS PLANOS')}</div>
 </div>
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
<section class="section wrap approach">
 <div><span class="eyebrow">PLANO DE CARNAVAL</span>
 <h2>Do primeiro treino <em>à agenda aberta</em></h2>
 <ol>${steps.map(([title,body],i)=>`<li><span>0${i+1}</span><div><h3>${title}</h3><p>${body}</p></div></li>`).join('')}</ol><details class="kit-free">
<summary>Kit grátis de Carnaval <span>+</span></summary>
<p>Planeje o atendimento e baixe uma arte para divulgar seus horários.</p>
<details name="extras"><summary>30 ideias de penteados <span>+</span></summary>
<p>Escolha uma das cinco bases. Cada uma tem seis sugestões de acabamento para mostrar à cliente.</p>
<label>Modelo <select id="base-style"><option>Nagô coração</option><option>Nagô lateral</option><option>Fulani com cachos</option><option>Rabo de cavalo</option><option>Nagô reta</option></select></label>
<ul id="ideas" aria-live="polite"></ul>
</details>
<details name="extras"><summary>Fitas, argolas e glitter <span>+</span></summary>
<p><b>Fitas.</b> Escolha uma fita estreita da cor do abadá. Dobre ao meio, acompanhe duas mechas durante a trança e arremate junto ao elástico, sem apertar a raiz.</p>
<p><b>Argolas.</b> Distribua os enfeites pelo comprimento da trança pronta. Feche cada peça sem prender fios soltos e confira se as pontas ficaram alinhadas.</p>
<p><b>Glitter.</b> Para um efeito pontual, escolha gel com brilho indicado para cabelo. Siga o rótulo e aplique com pincel fino sobre uma trança já pronta.</p>
</details>
<details name="extras"><summary>Agenda de atendimentos <span>+</span></summary>
<label>Dia <input id="day" type="date" value="2027-02-06"></label>
${['09:00','13:00','16:00'].map((time,i)=>`<div class="slot"><input type="time" aria-label="Hora do atendimento ${i+1}" value="${time}"><input maxlength="65" aria-label="Dados do atendimento ${i+1}" placeholder="Nome e penteado"></div>`).join('')}
<button type="button" id="export-day">Baixar agenda do dia ↓</button><p>Preencha e baixe antes de sair. Os dados ficam só nesta tela.</p>
</details>
<details name="extras"><summary>Artes para o WhatsApp <span>+</span></summary>
<label>Chamada <select id="art-text"><option>Agenda aberta</option><option>Tranças para o bloco</option><option>Escolha sua nagô</option></select></label>
<label>Seu nome ou perfil <input id="art-name" placeholder="@seuperfil" maxlength="30"></label>
<button id="export-art" type="button">Baixar arte para o status ↓</button>
<p id="art-feedback" role="status">Imagem vertical com a modelo ilustrativa da capa.</p>
</details>
<details name="extras"><summary>Como divulgar os horários <span>+</span></summary>
<p>Escolha dois penteados que já domina. Publique uma foto do seu trabalho com autorização e informe bairro, horários livres e o que está incluído no preço.</p>
<p>Experimente esta mensagem no status do WhatsApp</p>
<blockquote>Vai pro bloco? Abri horários para tranças em [bairro] no dia [data]. Tenho [horários] livres. Me chama com a foto do penteado que você quer e o horário em que precisa estar pronta!</blockquote>
<p>Antes de confirmar, combine o preço total, a duração e quem leva os acessórios. Reserve um intervalo entre clientes.</p>
</details>
</details>
</div>
 ${img('np-renda900.webp','Ilustração de uma trancista atendendo em casa','width="900" height="1125"')}
</section>
<section class="section shade"><div class="wrap">
${sectionHead('INCLUÍDOS NO PREMIUM','4 bônus para <em>preparar seus atendimentos</em>')}
<div class="bonus-grid">${o.bonuses.map(([title,desc],i)=>`<article class="bonus"><div class="bonus-art">${img(i<3?'nago-capa-bonus'+(i+1)+'.webp':'bonus4.svg','','width="360" height="300"')}</div><div><span class="tiny">BÔNUS 0${i+1}</span><h3>${esc(title)}</h3><p>${esc(desc)}</p></div></article>`).join('')}</div>
<p class="micro">Capas e imagens ilustrativas. O certificado do Premium é de curso livre.</p></div></section>
<section class="section offers" id="comprar"><div id="planos" class="wrap">${sectionHead('PAGAMENTO ÚNICO','Escolha <em>seu acesso</em>','Estude no seu ritmo, com acesso vitalício e 7 dias de garantia.')}${plans}</div></section>
<a class="dock" href="#comprar" hidden><span>A partir de <b>${money(o.basic)}</b></span><strong>Ver planos →</strong></a>

<section class="section wrap guarantee"><div class="seal"><span>GARANTIA</span><strong>7</strong><span>DIAS</span></div><div>${sectionHead('COMPRE COM TRANQUILIDADE','Você tem <em>7 dias de garantia</em>','Conheça o conteúdo. Se não for para você, solicite o reembolso dentro do prazo de 7 dias, conforme as condições da compra.')}${btn('QUERO COMEÇAR AGORA')}</div></section>
<section class="section shade"><div class="wrap faq">${sectionHead('TIRE SUAS DÚVIDAS','Perguntas <em>frequentes</em>')}${faq.map(([q,a])=>`<details><summary>${q}<span>+</span></summary><p>${a}</p></details>`).join('')}</div></section>
<section class="section wrap final-cta">${sectionHead('SEU PRÓXIMO PASSO','O Carnaval passa. <em>A técnica fica.</em>','Comece com um penteado para o bloco e continue atendendo em casa o ano inteiro.')}${btn('QUERO GARANTIR MEU ACESSO')}<p class="micro">Planos a partir de ${money(o.basic)} · 7 dias de garantia</p></section></main>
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
  prev.disabled=gallery.scrollLeft<=2;
  next.disabled=gallery.scrollLeft>=gallery.scrollWidth-gallery.clientWidth-2;
}
function slide(direction){
  const distance=gallery.children[1].offsetLeft-gallery.children[0].offsetLeft;
  gallery.scrollBy({left:direction*distance,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
prev.onclick=()=>slide(-1);
next.onclick=()=>slide(1);
gallery.addEventListener('scroll',updateGallery,{passive:true});
window.addEventListener('resize',updateGallery);
updateGallery();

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
    const pic=document.querySelector('.fest-photo img');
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
  positionDock();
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
