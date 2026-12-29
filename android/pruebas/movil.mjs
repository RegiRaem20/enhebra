// Prueba la APK depurable en un Android conectado por adb, manejando el WebView con el protocolo de Chrome.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const [apk, nueva] = process.argv.slice(2), PK = 'io.github.regiraem20.enhebra';
const adb = (...a) => execFileSync('adb', a, { encoding: 'utf8', maxBuffer: 1 << 26 });
const sh = c => adb('shell', c), espera = ms => new Promise(r => setTimeout(r, ms));
let fallos = 0;
const di = (ok, que, x = '') => { if (!ok) fallos++; console.log(`::${ok ? 'notice' : 'error'} title=${ok ? 'bien' : 'FALLO'}::${que}${x === '' ? '' : ' | ' + String(x).replace(/\s+/g, ' ').slice(0, 600)}`); };
const hasta = async (f, s = 20) => { for (let i = 0; i < s * 2; i++) { try { const r = await f(); if (r) return r; } catch {} await espera(500); } return null; };
const prueba = async (que, f) => { try { const r = await f(); di(!!(r?.ok ?? r), que, r?.x ?? ''); } catch (e) { di(false, que, e.message); } };
const arriba = () => (sh('dumpsys activity activities').match(/(?:topResumedActivity|mResumedActivity)[^\n]*/) || [''])[0];
const foto = n => { try { writeFileSync(`fotos/${n}.png`, execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 1 << 26 })); } catch {} };
const foco = () => (sh('dumpsys window').match(/mCurrentFocus=.*/g) || []).join(' ');
const focos = [];
const atras = () => { focos.push(foco()); sh('input keyevent 4'); };

// Los dibujos vienen en paquetes: cuenta los que se ven y los que han caído en la figura de reserva
const dibujos = nombre => prueba(nombre, async () => { await js(`document.querySelector('[data-v=posturas]').click()`); await espera(500);
  // Los dibujos se cargan al acercarse: se baja por la lista y se mira que todo lo que hay en pantalla se vea
  const x = JSON.parse(await js(`(async()=>{const z=ms=>new Promise(r=>setTimeout(r,ms)),todos=()=>[...document.querySelectorAll('#main svg image[data-h]')],r={total:todos().length,vistos:0,mal:[]};
    for(let k=0;k<6;k++){scrollTo(0,k*2500);let v,m;for(let i=0;i<30;i++){await z(500);v=todos().filter(e=>{const b=e.closest('svg').getBoundingClientRect();const q=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2);return b.width>0&&!!q&&(e.closest('svg').contains(q)||q.contains(e))});m=v.filter(e=>e.getAttribute('opacity')!=='1'&&e.getAttribute('opacity')!==null||!(e.getAttribute('href')||'').startsWith('blob:'));if(v.length&&!m.length)break}
      r.vistos+=v.length;r.mal.push(...m.map(e=>e.dataset.h))}
    r.reserva=r.total-todos().length;scrollTo(0,0);return JSON.stringify(r)})()`)); return { ok: x.vistos >= 12 && !x.mal.length && !x.reserva, x: JSON.stringify(x) }; });
let ws, n = 0;
async function abre() {
  sh(`am start -W -n ${PK}/.MainActivity`);
  const pid = await hasta(() => sh(`pidof ${PK}`).trim());
  await hasta(() => sh('cat /proc/net/unix').includes(`webview_devtools_remote_${pid}`));
  adb('forward', 'tcp:9222', `localabstract:webview_devtools_remote_${pid}`);
  const p = await hasta(async () => (await (await fetch('http://127.0.0.1:9222/json')).json()).find(x => x.type === 'page' && x.url.includes('enhebra')));
  if (!p) throw new Error('No aparece la página de la app');
  ws?.close(); ws = new WebSocket(p.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  await hasta(() => js(`document.readyState==='complete'&&!!document.querySelector('#main')?.children.length`));
}
const js = (expression) => new Promise((r, j) => {
  const id = ++n, t = setTimeout(() => j(new Error('sin respuesta: ' + expression.slice(0, 80))), 40000);
  const f = m => { const d = JSON.parse(m.data); if (d.id !== id) return; clearTimeout(t); ws.removeEventListener('message', f);
    const e = d.result?.exceptionDetails; e ? j(new Error(e.exception?.description || e.text)) : r(d.result.result.value); };
  ws.addEventListener('message', f);
  ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true, userGesture: true } }));
});
const nodo = async re => hasta(() => { sh('uiautomator dump /sdcard/v.xml'); const x = sh('cat /sdcard/v.xml');
  for (const m of x.matchAll(/<node [^>]*>/g)) if (re.test(m[0])) { const b = m[0].match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/).slice(1).map(Number); return [(b[0] + b[2]) >> 1, (b[1] + b[3]) >> 1]; } }, 15);

adb('install', '-r', apk);
sh('logcat -c');
await prueba('la app abre y carga la web de dentro', async () => { await abre(); const x = await js(`location.href+' '+ENHEBRA_APP+' '+document.title+' nav:'+document.querySelectorAll('#nav button').length+' '+innerWidth+'x'+innerHeight+' '+navigator.userAgent.match(/Chrome\\S+/)`); return { ok: /enhebra\/ android .*nav:[1-9]/.test(x), x }; });
await espera(1500); foto('1-inicio');
await prueba('la web queda entre las barras del sistema', async () => { const v = await nodo(/class="android.webkit.WebView"/), d = await js('innerHeight*devicePixelRatio'); const x = sh('cat /sdcard/v.xml').match(/<node [^>]*class="android.webkit.WebView"[^>]*>/)[0].match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/).slice(1).map(Number), alto = +sh('wm size').match(/x(\d+)/)[1]; return { ok: !!v && x[1] > 0 && x[3] < alto && Math.abs(x[3] - x[1] - d) < 6, x: x + ' de ' + alto }; });
await prueba('tipografías propias cargadas', () => js(`document.fonts.ready.then(()=>document.fonts.size>0&&[...document.fonts].some(f=>f.status==='loaded'))`));
await prueba('la actualización consulta la web publicada', async () => { const x = await hasta(() => sh('logcat -d -s Enhebra:I').match(/Enhebra *: .*/)?.[0], 120); return { ok: /Versión nueva preparada/.test(x), x }; });
await prueba('las secciones abren sin errores', async () => { const x = await js(`(async()=>{const e=[];addEventListener('error',x=>e.push(x.message));for(const b of document.querySelectorAll('#nav button')){b.click();await new Promise(r=>setTimeout(r,400));if(!document.querySelector('#main').innerText.trim())e.push('vacía '+b.dataset.v)}return e.join(';')||'todas'})()`); return { ok: x === 'todas', x }; });

const ejemplo = a => js(`(async()=>{const z=ms=>new Promise(r=>setTimeout(r,ms));document.querySelector('[data-v=comunidad]').click();await z(500);document.querySelector('#main [data-a=cver]').click();await z(500);document.querySelector('dialog [data-a=${a}]').click();await z(500)})()`);
const copia = () => js(`document.querySelector('[data-v=clases]').click();new Promise(r=>setTimeout(()=>{const b=document.querySelector('[data-a=copiag]');b?.click();r(!!b)},700))`);
await js(`localStorage.setItem('enhebra:prueba-apk','"sigue aquí"')`);
await prueba('Guardar copia deja el archivo en Descargas', async () => { if (!await copia()) return { ok: false, x: 'no hay botón Guardar copia' };
  const f = await hasta(() => sh('ls /sdcard/Download/Enhebra').match(/enhebra-copia\S*json/)?.[0]); const t = sh(`cat /sdcard/Download/Enhebra/${f}`); JSON.parse(t); foto('2-copia'); return { ok: true, x: f + ' ' + t.length + ' caracteres' }; });
await prueba('descargar imagen PNG', async () => { await js(`(async()=>{const c=document.createElement('canvas');c.width=1200;c.height=6000;const g=c.getContext('2d');for(let i=0;i<4000;i++){g.fillStyle='hsl('+i*7+' 60% 60%)';g.fillRect(i*37%1200,i*53%6000,90,90)}const b=await new Promise(r=>c.toBlob(r,'image/png'));await (await claude.use('downloads')).save({filename:'prueba.png',data:b});window.tam=b.size})()`);
  const tam = await js('window.tam'), x = await hasta(() => { const s = +sh('stat -c %s /sdcard/Download/Enhebra/prueba.png'); return s === tam && s; }); return { ok: !!x, x: `${x} de ${tam} bytes` }; });
await prueba('el PDF de una clase se guarda', async () => { const que = await ejemplo('cpdf'); const f = await hasta(() => sh('ls /sdcard/Download/Enhebra').match(/\S+\.pdf/)?.[0]); if (!f) return { ok: false, x: que }; const c = sh(`head -c 8 /sdcard/Download/Enhebra/${f}`); return { ok: c.startsWith('%PDF'), x: f + ' ' + sh(`stat -c %s /sdcard/Download/Enhebra/${f}`) + 'bytes' }; });
await prueba('Recuperar copia lee el archivo elegido', async () => {
  await js(`document.querySelector('[data-v=clases]').click();new Promise(r=>setTimeout(r,600))`);
  const id = await js(`(()=>{const i=document.querySelector('input[type=file]');if(!i)return '';window.leido=null;i.addEventListener('change',()=>i.files[0]?.text().then(t=>window.leido=i.files[0].name+' '+t.length),{capture:true,once:true});i.click();return i.id||'sin id'})()`);
  if (!id) return { ok: false, x: 'no hay campo de archivo' };
  const sel = await hasta(() => /documentsui/i.test(arriba())); foto('3-elegir'); if (!sel) return { ok: false, x: arriba() };
  const p = await nodo(/text="enhebra-copia[^"]*"/); if (!p) return { ok: false, x: 'no se ve la copia en el selector: ' + [...sh('cat /sdcard/v.xml').matchAll(/text="([^"]+)"/g)].map(m => m[1]).join(' / ') };
  sh(`input tap ${p[0]} ${p[1]}`); const x = await hasta(() => js('window.leido')); foto('4-recuperada'); return { ok: !!x, x }; });
await espera(800); await js(`document.querySelectorAll('dialog[open]').forEach(d=>d.close())`);
await prueba('las clases siguen tras cerrar la app', async () => { await espera(1500); sh(`am force-stop ${PK}`); await abre(); const x = await js(`localStorage.getItem('enhebra:prueba-apk')`); return { ok: x === '"sigue aquí"', x }; });
await prueba('al volver a abrir usa la versión publicada', async () => { const web = JSON.stringify(await (await fetch('https://regiraem20.github.io/enhebra/version.json?t=' + Date.now())).json()); const x = await js(`fetch('version.json').then(r=>r.json()).then(JSON.stringify)`); return { ok: x === web, x: Object.keys(JSON.parse(x).files).length + ' archivos' }; });
await dibujos('los dibujos descargados se ven');
await prueba('las clases siguen tras instalar una APK nueva encima', async () => { adb('install', '-r', nueva); await abre(); const x = await js(`localStorage.getItem('enhebra:prueba-apk')`); return { ok: x === '"sigue aquí"', x }; });
await dibujos('los dibujos que lleva la APK se ven');
await prueba('imprimir abre la ventana de Android con vista previa', async () => { await js('window.print()'); const x = await hasta(() => /printspooler/.test(arriba())); await espera(4000); foto('5-imprimir'); const y = arriba(); atras(); await hasta(() => arriba().includes(PK)); return { ok: !!x, x: y }; });
await prueba('copiar texto', async () => { await js(`navigator.clipboard.writeText('hola')`); return true; });
await prueba('la pantalla no se apaga en clase y después sí', async () => { const f = () => /SCREEN_BRIGHT_WAKE_LOCK\s+'WindowManager/.test(sh('dumpsys power'));
  // Con el depurador conectado, Chrome mantiene la pantalla encendida por su cuenta: se mide desconectado.
  const mide = async quiere => { ws.close(); await espera(800); const r = await hasta(() => f() === quiere, 6); await abre(); return !!r; };
  const antes = await mide(false);
  await js(`navigator.wakeLock.request('screen').then(l=>{window.bloqueo=l})`); const si = await mide(true);
  await js('bloqueo.release()'); const no = await mide(false);
  return { ok: antes && si && no, x: `apagable antes ${antes}, encendida en clase ${si}, apagable después ${no}` }; });
await prueba('voz: la frase termina y avisa', async () => { const x = await js(`new Promise(r=>{const u=new SpeechSynthesisUtterance('Inhala');u.lang='es-ES';u.onend=()=>r('end');u.onerror=e=>r('error '+e.error);speechSynthesis.speak(u);setTimeout(()=>r('nada'),30000)})`); return { ok: x !== 'nada', x: x + ' voces:' + await js('speechSynthesis.getVoices().length') }; });
await prueba('Atrás cierra una ventana abierta', async () => { await js(`document.querySelector('[data-v=posturas]').click();new Promise(r=>setTimeout(()=>{dlg.showModal();r()},500))`); atras(); await espera(1200); const x = await js(`document.querySelectorAll('dialog[open]').length`); return { ok: x === 0 && arriba().includes(PK), x: `${x} ${focos.at(-1)} ${sh('logcat -d -s ActivityManager:E WindowManager:I InputDispatcher:W | grep -iE "ANR|not responding|focus" | tail -4')}` }; });
await prueba('Atrás sale de la hoja dibujada y del modo clase', async () => { const v = q => js(`!!document.querySelector('${q}:not([hidden])')`), r = [];
  for (const [f, q] of [['choja', '#hoja'], ['cplay', '#play']]) { await ejemplo(f); r.push(await v(q)); foto('6-' + q.slice(1)); atras(); await espera(1200); r.push(await v(q)); }
  return { ok: r.join() === 'true,false,true,false', x: r.join() + ' ' + focos.slice(-2).join(' ') }; });
await prueba('Atrás responde siempre', async () => { const r = []; for (let i = 0; i < 6; i++) { await js(`document.querySelector('#dlg').showModal()`); await espera(300); atras(); await espera(1200); r.push(await js(`document.querySelectorAll('dialog[open]').length`)); } return { ok: r.every(x => x === 0), x: r.join() + ' ' + focos.at(-1) }; });
await prueba('Atrás en la pantalla principal no cierra la app', async () => { const pid = sh(`pidof ${PK}`); atras(); const x = await hasta(() => !arriba().includes(PK)); return { ok: x && sh(`pidof ${PK}`) === pid }; });
await prueba('los enlaces externos salen de la app', async () => { sh(`am start -W -n ${PK}/.MainActivity`); await js(`(()=>{const a=document.createElement('a');a.href='https://example.com/';a.target='_blank';document.body.append(a);a.click()})()`); const x = await hasta(() => !arriba().includes(PK), 10), u = await js('location.href'); return { ok: !!x && u.includes('enhebra'), x: arriba() }; });
await prueba('sin cierres inesperados', () => { const x = sh('logcat -d -b crash'); return { ok: !x.includes(PK), x: x.slice(0, 500) }; });
ws?.close();
process.exit(fallos ? 1 : 0);
