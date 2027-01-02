/* 离线缓存：首次打开时下载核心页面与脚本；词库与精读 MP3 在播放时自动按需缓存，确保安装快速且离线可用。 */
const VERSION='full-unit-study-20270102';
const CACHE='pronto-mobile-'+VERSION;
const AUDIO_CACHE='pronto-audio-v1';
const ASSETS=["app.js", "audio-manifest.js", "curriculum.js", "index.html", "learning-core.js", "lessons.js", "listening-data.js", "listening.js", "manifest.webmanifest", "mnemonics.js", "progress-store.js", "pwa.js", "reading-data.js", "reading-glossary.js", "grammar-deep-data.js", "oral-syntax-data.js", "reading.js", "roots.js", "seed-progress.js", "styles.css", "vocabulary.js", "audio/ferragni.m4a", "audio/joanna.m4a", "audio/martina.m4a", "audio/trentino.m4a", "audio/yukari.m4a", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('pronto-mobile-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();broadcast()})())});
async function broadcast(target){const c=await caches.open(CACHE),n=(await c.keys()).length,msg={type:'cached',count:n,total:ASSETS.length,version:VERSION};if(target)target.postMessage(msg);else for(const cl of await self.clients.matchAll())cl.postMessage(msg)}
self.addEventListener('message',e=>{if(e.data?.type==='status')broadcast(e.source)});
async function rangeResponse(request,response){
  const header=request.headers.get('range'),m=/^bytes=(\d*)-(\d*)$/.exec(header||'');
  if(!m)return response;
  const buf=await response.arrayBuffer(),total=buf.byteLength;
  const start=m[1]?Number(m[1]):Math.max(0,total-Number(m[2]||0)),end=m[2]?Math.min(total-1,Number(m[2])):total-1;
  if(start>end||start>=total)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+total}});
  const headers=new Headers(response.headers);
  headers.set('Content-Range','bytes '+start+'-'+end+'/'+total);
  headers.set('Content-Length',String(end-start+1));
  headers.set('Accept-Ranges','bytes');
  return new Response(buf.slice(start,end+1),{status:206,headers});
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  // iPhone Safari 播放音频时会发 Range 请求；交给浏览器自己处理，避免 Service Worker 拦截后没声音。
  if(url.pathname.includes('/audio/') || e.request.destination==='audio' || e.request.destination==='video') return;
  if(url.origin!==location.origin)return;
  e.respondWith((async()=>{
    const isDynamicAudio=/\/audio\/[vr]\//.test(url.pathname);
    const cacheName=isDynamicAudio?AUDIO_CACHE:CACHE;
    const c=await caches.open(cacheName);
    const hit=await c.match(url.href,{ignoreSearch:true})||await c.match(url.pathname,{ignoreSearch:true});
    if(hit)return e.request.headers.has('range')?rangeResponse(e.request,hit):hit;
    try{
      const net=await fetch(e.request);
      if(net.ok&&(net.status===200)&&isDynamicAudio){try{await c.put(url.href,net.clone())}catch{}}
      return net;
    }catch{
      if(e.request.mode==='navigate')return (await caches.open(CACHE)).match('index.html');
      throw new Error('offline');
    }
  })());
});
