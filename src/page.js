import {offer as o} from './config.js';

const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Mantém a proporção de cada foto antes do download. Sem JS o navegador usa o HTML alternativo.
function img(file,alt,attrs=''){
 const src='/images/'+esc(file);
 const props='alt="'+esc(alt)+'" loading="lazy" decoding="async" '+attrs;
 const width=attrs.match(/width="(\d+)"/)[1],height=attrs.match(/height="(\d+)"/)[1];
 const blank="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 "+width+" "+height+"'%3E%3C/svg%3E";
 return '<img src="'+blank+'" data-photo="'+src+'" '+props+'><noscript><img src="'+src+'" '+props+'></noscript>';
}
const check=s=>`<li><span class="check" aria-hidden="true">✓</span>${s}</li>`;
const btn=(s='QUERO APRENDER TRANÇAS NAGÔ')=>`<a class="cta" href="#comprar">${s}<span aria-hidden="true">→</span></a>`;

const base=['Apostilas digitais ilustradas','Mais de 50 modelos de tranças nagô','Guia de materiais básicos','Acesso vitalício','7 dias de garantia'];

const faq=[['Posso continuar estudando depois do Carnaval?','Sim. Os dois planos têm acesso vitalício. Você pode seguir praticando e adaptar as tranças para outras ocasiões.'],['O curso garante que vou conseguir clientes?','Não. O método ensina as técnicas. Os resultados dependem da prática, da divulgação, dos custos e da procura na sua região.'],['Preciso saber fazer tranças?','Não. A proposta do treinamento é começar pelos fundamentos e avançar no seu ritmo.'],['O curso é totalmente online?','Sim. Você pode estudar pelo celular, tablet ou computador.'],['Como recebo meu acesso?','Após a confirmação do pagamento, siga as instruções de acesso enviadas pela plataforma de venda.'],['O acesso é vitalício?','Sim, sem mensalidades, conforme as condições da oferta.'],['Qual é a diferença entre os planos?','O Básico inclui apostilas, modelos e guia de materiais. O Premium inclui também videoaulas, os quatro bônus e certificado.'],['Vou receber certificado?','Sim, no plano Premium, após a conclusão do treinamento. É um certificado de curso livre.'],['Posso rever as aulas?','Sim, no plano Premium, você pode rever as aulas no seu ritmo.'],['Como funciona a garantia?','Você pode solicitar reembolso em até 7 dias, conforme as condições da compra.'],['Existe mensalidade?','Não. Os dois planos têm pagamento único.']];
const sectionHead=(tag,title,sub='')=>`<header class="section-head"><span class="eyebrow">${tag}</span><h2>${title}</h2>${sub?`<p>${sub}</p>`:''}</header>`;
const looks=[
 ['Nagô coração','gal-coracao.webp','Desenho na lateral'],
 ['Nagô lateral','gal-lateral.webp','Cachos soltos'],
 ['Fulani com cachos','gal-fulani.webp','Tranças com acessórios'],
 ['Rabo de cavalo','gal-rabo.webp','Preso no alto']
];
const services=[
  ['Nagô simples','mini-simples.webp',60],
  ['Nagô masculina','mini-masculina.webp',65],
  ['Fulani com cachos','mini-fulani.webp',130]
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
  <img src="${esc(o.heroImage)}" alt="Kit do curso completo" loading="lazy" decoding="async" class="plan-art" width="500" height="333">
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
export const markup=`
<main>
<div class="opening">
<nav class="mast wrap" aria-label="Menu principal">
 <strong><svg width="24" height="32" viewBox="0 0 24 34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 1C29 12 1 17 12 33M12 1C-5 12 23 17 12 33M3 7C-1 19 24 23 12 33M21 7C25 19 0 24 12 33"/></svg>NAGÔ <i>Pro</i></strong>
 <div><a href="#modelos">Modelos</a><a href="#simular">Simulador</a><a href="#biblioteca">Ver por dentro</a><a href="#comprar">Ver planos <svg aria-hidden="true" width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1.5 10.5l9-9M2 1.5h8.5V10"/></svg></a></div>
</nav>
<section class="intro wrap">
 <div class="pitch"><span class="eyebrow">ESPECIAL CARNAVAL 2027</span>
 <h1>Enquanto umas gastam no Carnaval, outras <em>ganham com tranças.</em></h1></div>
 <picture class="fest-photo">
  <source type="image/avif" media="(max-width: 839px)" srcset="/images/capa-m.avif">
  <source type="image/avif" srcset="/images/capa-g.avif">
  <img src="/images/carnaval-1000.webp" srcset="/images/carnaval-540.webp 540w, /images/carnaval-1000.webp 1000w" sizes="(max-width: 839px) min(100vw, 540px), min(54.28vw, 661px)" width="1000" height="1000" fetchpriority="high" alt="Tranças nagô em forma de coração com fios rosa e laranja, argolas douradas e glitter"></picture>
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
 ${looks.map(([title,file,detail])=>`<figure>${img(file,title,'width="400" height="500"')}<figcaption><strong>${title}</strong><span>${detail}</span></figcaption></figure>`).join('')}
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
<video controls playsinline preload="none" data-poster="/images/poster.webp" width="720" height="1280" aria-label="Demonstração sem áudio da área de membros" src="/public/biblioteca-nago.mp4"></video>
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
 ${img('amigas.webp','Amigas se arrumando para o Carnaval com tranças nagô e acessórios dourados','width="720" height="720"')}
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
<dialog id="upgrade" aria-labelledby="upgrade-title"><button class="close" data-close aria-label="Fechar">×</button><span class="eyebrow">OFERTA DE UPGRADE</span><h2 id="upgrade-title">Por apenas <em>${money(o.upgrade-o.basic)} a mais</em>, leve o curso completo!</h2><img src="${esc(o.heroImage)}" alt="Mockup conceitual do curso" loading="lazy" decoding="async" width="500" height="333"><ul>${['Videoaulas práticas','4 bônus exclusivos','Certificado de conclusão','Tudo do plano básico'].map(check).join('')}</ul><div class="price">${money(o.upgrade)}</div><button class="cta" data-checkout="upgrade">SIM, QUERO O ACESSO COMPLETO →</button><button class="decline" data-checkout="basic">Não, continuar com o básico por ${money(o.basic)}</button></dialog>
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
<img loading="lazy" src="${esc(o.heroImage)}" width="500" height="333" alt="Kit Premium do Método Nagô Pro">
<p>Videoaulas, apostilas, mais de 50 modelos, 4 bônus e certificado.</p>
<div class="gift-price"><s>${money(o.premium)}</s> <strong>${money(o.upgrade)}</strong></div>
<button type="button" class="cta" data-redeem>QUERO O PREMIUM POR ${money(o.upgrade)} →</button>
<p class="micro">Pagamento único · Acesso vitalício · 7 dias de garantia</p>
</div>
</dialog>

<dialog id="info" aria-labelledby="info-title"><button class="close" data-close aria-label="Fechar">×</button><h2 id="info-title"></h2><div id="info-body"></div></dialog>
<div class="cookie" id="cookie" hidden><div><strong>Suas escolhas de privacidade</strong><p>Utilizamos armazenamento essencial e, com sua autorização, medição de anúncios da Meta.</p></div><div><button class="cookie-btn" data-consent="no">Recusar opcionais</button><button class="cookie-btn accept" data-consent="yes">Aceitar opcionais</button></div></div>`;
