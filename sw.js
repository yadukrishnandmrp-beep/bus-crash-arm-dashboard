const scope=self.registration.scope,prefix='bus-arm:'+scope+':',cacheName=prefix+'f84fbb3c62cd'
const files=['index.html','manifest.webmanifest','bus-192.png','bus-512.png'].map(f=>new URL(f,scope).href)
self.addEventListener('install',evt=>evt.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',evt=>evt.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',evt=>{
 if(evt.request.method!=='GET')return
 const url=new URL(evt.request.url);url.search='';url.hash=''
 let key=url.href===scope?files[0]:url.href
 if(!files.includes(key))return
 evt.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  if(key===files[0]){
   try{let res=await fetch(evt.request);if(res.ok)return res}catch{}
  }
  return await cache.match(key)||fetch(evt.request)
 })())
})
