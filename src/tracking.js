import { offer } from './config.js';

let started = false;
let blocked = false;
const once = new Set();
const pixel = String(offer.pixelId || '').trim();

function optedOut() {
  if (navigator.globalPrivacyControl === true) return true;
  try { return localStorage.getItem('nago-consent') === 'no'; }
  catch { return false; }
}

function cookie(name) {
  try {
    return document.cookie.split(/;\s*/).find(c => c.startsWith(name+'='))?.slice(name.length+1) || '';
  } catch { return ''; }
}

function initPixel() {
  if (!window.fbq) {
    const f = window.fbq = function () {
      if (f.callMethod) f.callMethod.apply(f, arguments);
      else f.queue.push(arguments);
    };
    window._fbq = f;
    f.push = f;
    f.loaded = true;
    f.version = '2.0';
    f.queue = [];
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.append(script);
  }
  window.fbq('set', 'autoConfig', false, pixel);
  window.fbq('init', pixel);
}

export function track(event, custom = {}) {
  if (!started || blocked || optedOut()) return;
  if (event !== 'PageView' && event !== 'ViewContent') return;
  if (once.has(event)) return;
  once.add(event);
  const event_id = globalThis.crypto?.randomUUID?.() ||
    Date.now() + '-' + Math.random().toString(36).slice(2);
  try {
    window.fbq?.('track', event, custom, { eventID: event_id });
  } catch { console.warn('Pixel indisponível:', event); }
  const payload = {
    event_name: event, event_id,
    event_source_url: location.origin + location.pathname,
    custom_data: custom, fbp: cookie('_fbp'), fbc: cookie('_fbc')
  };
  try {
    fetch('/api/meta', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify(payload), keepalive:true
    }).then(r => {
      if (!r.ok) console.warn('API Meta:', event, r.status);
    }).catch(() => console.warn('Falha na conexão com /api/meta:', event));
  } catch { console.warn('API de eventos indisponível:', event); }
}

export function initTracking() {
  // main.js insere o rodapé e a faixa antes de chamar esta função.
  document.querySelectorAll('button[data-consent-settings], #cookie').forEach(el => el.remove());
  if (started || blocked || optedOut()) return;
  if (document.prerendering) {
    document.addEventListener('prerenderingchange', initTracking, {once:true});
    return;
  }
  if (!/^\d{5,20}$/.test(pixel)) {
    console.warn('Verifique pixelId em src/config.js');
    return;
  }
  started = true;
  try { initPixel(); } catch { console.warn('Pixel não carregado. Tentando API.'); }
  track('PageView');
  track('ViewContent', {
    content_name:offer.name, content_type:'product',
    content_ids:['nago'], currency:'BRL', value:offer.premium
  });
}

// Mantém o contrato de importação de main.js e respeita recusas anteriores.
export function consent(choice) {
  blocked = choice !== 'yes';
  try { localStorage.setItem('nago-consent', blocked ? 'no' : 'yes'); } catch {}
  if (started) window.fbq?.('consent', blocked || optedOut() ? 'revoke' : 'grant');
  else if (!blocked) initTracking();
}
