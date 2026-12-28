// Se carga antes que la web, solo dentro de la app de Android. Completa lo que el WebView no trae.
(() => {
  const A = window.EnhebraAndroid;
  if (!A) return;
  window.ENHEBRA_APP = 'android';
  const pon = (o, k, value) => Object.defineProperty(o, k, { value, configurable: true, writable: true });

  /* Descargas: los enlaces con "download" a un Blob se guardan desde Android */
  const blobs = new Map(), crea = URL.createObjectURL.bind(URL), quita = URL.revokeObjectURL.bind(URL);
  URL.createObjectURL = b => { const u = crea(b); if (b instanceof Blob) blobs.set(u, b); return u; };
  URL.revokeObjectURL = u => { blobs.delete(u); quita(u); };
  const baja = async a => {
    const b = blobs.get(a.href) || await (await fetch(a.href)).blob();
    const r = new FileReader();
    r.onload = () => A.guardar(a.download || 'enhebra', b.type || '', String(r.result).split(',')[1] || '');
    r.readAsDataURL(b);
  };
  addEventListener('click', e => {
    const a = e.target.closest?.('a[download]');
    if (a && /^(blob|data):/.test(a.href)) { e.preventDefault(); baja(a); }
  }, true);
  const clic = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (!this.isConnected && this.hasAttribute('download') && /^(blob|data):/.test(this.href)) baja(this); else clic.call(this);
  };

  window.print = () => A.imprimir(document.title);
  pon(navigator, 'clipboard', { writeText: async t => A.copiar(String(t)) });

  /* Pantalla encendida mientras se da una clase */
  pon(navigator, 'wakeLock', { request: async () => {
    A.pantalla(true);
    const l = new EventTarget();
    l.type = 'screen'; l.released = false;
    l.release = async () => { if (!l.released) { l.released = true; A.pantalla(false); l.dispatchEvent(new Event('release')); } };
    return l;
  } });

  /* Voz */
  const cola = new Map();
  let n = 0, lista = [];
  class Frase extends EventTarget {
    constructor(text = '') { super(); Object.assign(this, { text, lang: '', rate: 1, pitch: 1, volume: 1, voice: null }); }
  }
  const emite = (u, tipo, error) => { const e = new Event(tipo); e.utterance = u; if (error) e.error = error; u.dispatchEvent(e); u['on' + tipo]?.(e); };
  const voz = new EventTarget();
  Object.assign(voz, {
    paused: false,
    getVoices: () => lista,
    speak(u) { const id = 'f' + ++n; cola.set(id, u); A.hablar(id, String(u.text), u.lang || '', +u.rate || 1, +u.pitch || 1, u.voice?.name || ''); },
    cancel() { const l = [...cola.values()]; cola.clear(); A.callar(); l.forEach(u => setTimeout(() => emite(u, 'error', 'canceled'))); },
    pause() {}, resume() {}
  });
  Object.defineProperty(voz, 'speaking', { get: () => cola.size > 0 });
  Object.defineProperty(voz, 'pending', { get: () => cola.size > 1 });
  pon(window, 'speechSynthesis', voz);
  pon(window, 'SpeechSynthesisUtterance', Frase);

  window.EnhebraApp = {
    voz(id, tipo) { const u = cola.get(id); if (!u) return; if (tipo !== 'start') cola.delete(id); emite(u, tipo, tipo === 'error' ? 'synthesis-failed' : ''); },
    voces(l) { lista = l.map(v => ({ ...v, voiceURI: v.name, default: false })); const e = new Event('voiceschanged'); voz.dispatchEvent(e); voz.onvoiceschanged?.(e); },
    libre: () => !document.querySelector('dialog[open], #play:not([hidden]), #hoja:not([hidden])'),
    /* Botón Atrás: cierra la ventana abierta o sale del modo clase. Devuelve false si no hay nada que cerrar.
       La web puede definir window.ENHEBRA_ATRAS para decidirlo ella sin cambiar la APK */
    atras() {
      if (window.ENHEBRA_ATRAS) return !!window.ENHEBRA_ATRAS();
      const d = [...document.querySelectorAll('dialog[open]')].pop();
      if (d) { if (d.dispatchEvent(new Event('cancel', { cancelable: true }))) d.close(); return true; }
      const s = document.querySelector('#hoja:not([hidden]) [data-a="hsal"]') || document.querySelector('#play:not([hidden]) [data-a="sal"]');
      if (s) { s.click(); return true; }
      return false;
    }
  };
  addEventListener('load', () => A.pideVoces());
})();
