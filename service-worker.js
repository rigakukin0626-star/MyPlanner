const CACHE_NAME = "sovereign-v434-cashflow-detail-strip-visible";
const SDK_URL="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
const FILES = ["./","./index.html","./sovereign-core.css?v=79","./script.js?v=277","./finance-v196.js?v=235","./journal-v256.js?v=271","./manifest.json?v=273","./icon.svg?v=245","./sovereign-icon-v253.png?v=273","./sovereign-icon-v253.svg?v=273"];
async function cacheResource(cache,url){
 let last;
 for(let attempt=0;attempt<3;attempt++){
  try{const response=await fetch(url,{cache:"reload",mode:url===SDK_URL?"cors":"same-origin"});if(!response.ok)throw Error("HTTP "+response.status);await cache.put(url,response);return}
  catch(error){last=error;if(attempt<2)await new Promise(resolve=>setTimeout(resolve,350*(attempt+1)))}
 }
 throw last;
}
self.addEventListener("install", event => {
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE_NAME);
    const essential=["./","./index.html","./sovereign-core.css?v=79","./script.js?v=277","./finance-v196.js?v=235","./journal-v256.js?v=271"];
    for(const url of essential) await cacheResource(cache,url);
    const optional=FILES.filter(url=>!essential.includes(url));
    for(let i=0;i<optional.length;i+=8){
      await Promise.allSettled(optional.slice(i,i+8).map(url=>cacheResource(cache,url)));
    }
    await cacheResource(cache,SDK_URL).catch(()=>{});
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE_NAME&&k.startsWith("sovereign-v")).map(k=>caches.delete(k)));await self.clients.claim()})());
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  // Only this public static SDK may be cached cross-origin. Never cache Supabase API or media.
  if(url.href===SDK_URL){
   event.respondWith((async()=>{const cache=await caches.open(CACHE_NAME),cached=await cache.match(SDK_URL);if(cached)return cached;const response=await fetch(event.request);if(response.ok)await cache.put(SDK_URL,response.clone());return response})());
   return;
  }
  if (url.origin !== self.location.origin) return;
  // Charts are rendered natively; no external chart iframe is precached.
  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request,{cache:"no-store"}).then(response => {
      if (response.ok) { const copy=response.clone(); caches.open(CACHE_NAME).then(cache=>cache.put("./index.html",copy)); }
      return response;
    }).catch(()=>caches.match("./index.html")));
    return;
  }
  // Versioned app assets are immutable within a release: serve locally first.
  // New versions have new query strings and are precached during installation.
  if (/\/(script\.js|line-ui\.js|minimal\.css)$/.test(url.pathname)) {
    event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      if(response.ok && response.type === "basic"){
        const copy=response.clone();
        caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy)).catch(()=>{});
      }
      return response;
    })));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok && response.type === "basic") {
      const copy = response.clone(); caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy));
    }
    return response;
  })));
});
/* v100: privacy-aware background push and notification deep links */
self.addEventListener("push", event => {
 let data={};
 try{data=event.data?event.data.json():{}}catch{data={body:event.data?.text()||""}}
 if(!data||typeof data!=="object")data={};
 const kind=data.type==="chat"?"chat":data.type==="group"?"group":"task";
 const title=String(data.title|| (kind==="chat"?"SOVEREIGN · 新消息":kind==="group"?"SOVEREIGN · 群消息":"SOVEREIGN 提醒")).slice(0,90);
 const body=String(data.body|| (kind==="task"?"你设置的任务提醒时间到了。":"收到一条新消息")).slice(0,220);
 const requested=typeof data.url==="string"?data.url:"./";
 const target=new URL(requested,self.registration.scope);
 const safeUrl=target.origin===self.location.origin&&target.pathname.startsWith(new URL(self.registration.scope).pathname)?target.href:self.registration.scope;
 const tag=typeof data.tag==="string"?data.tag.slice(0,100):kind+"-"+(data.group_id||data.sender_id||"general");
 event.waitUntil((async()=>{
  const windows=await self.clients.matchAll({type:"window",includeUncontrolled:true});
  const visible=windows.some(client=>client.visibilityState==="visible"&&client.focused);
  if(kind!=='task'&&visible&&data.silent_when_active!==false){
   for(const client of windows){if(client.visibilityState==="visible")client.postMessage({type:"MYPLANNER_PUSH_RECEIVED",kind})}
   return;
  }
  await self.registration.showNotification(title,{
   body,icon:"./sovereign-icon-v253.png",badge:"./sovereign-icon-v253.png",tag,
   data:{url:safeUrl,kind},renotify:false
  });
 })());
});
self.addEventListener("notificationclick",event=>{
 event.notification.close();
 const url=event.notification.data?.url||self.registration.scope;
 event.waitUntil((async()=>{
  const target=new URL(url,self.registration.scope);
  const windows=await self.clients.matchAll({type:"window",includeUncontrolled:true});
  for(const client of windows){
   const existing=new URL(client.url);
   if(existing.origin!==self.location.origin||!existing.pathname.startsWith(new URL(self.registration.scope).pathname))continue;
   if("navigate" in client){try{await client.navigate(target.href)}catch{}}
   if("focus" in client){await client.focus();return;}
  }
  return self.clients.openWindow(target.href);
 })());
});
