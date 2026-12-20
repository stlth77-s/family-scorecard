/* Lets the installed app open without a signal. The newest files are used whenever the network answers
   within a few seconds; the saved copy is only a fallback. Live scores (Firebase) never pass through here. */
const CACHE="game-night-2";
const FILES=["./","config.js","sync.js","rules.js","firebase-app-compat.js","firebase-auth-compat.js","firebase-database-compat.js","manifest.webmanifest","icon.png"];
addEventListener("install",e=>{skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("game-night-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(r.method!=="GET"||(u.origin!==location.origin&&!font))return;
 const page=r.mode==="navigate",key=page?new URL("./",registration.scope).href:r.url;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE),old=await c.match(key,{ignoreSearch:!font});
  if(font&&old)return old;
  const net=(page?fetch(r.url,{cache:"no-cache"}):fetch(r,font?{}:{cache:"no-cache"})).then(async x=>{if(x.ok)await c.put(key,x.clone());return x});
  if(!old)return net;
  net.catch(()=>{});
  return Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))]).then(x=>x.ok?x:old).catch(()=>old)})())});
