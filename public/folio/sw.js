// Static Folio assets only. No document store access and no runtime URL cache.
// The build inserts the exact version and SHA-256 of every application resource.
const build="b58c61ad18f68de4b05977b0"
const digests={
  "index.html": "5a122ab7d1e88aa2c703b889061f0ac1778fd12ba4e4ed91c9333aea708da06f",
  "it/index.html": "39a55b931a5520b3ddd72af3f7769e7fac7d6fcf0cb95cf1d6961d6e463625f8",
  "fr/index.html": "c978a3c424dcf4cdb6726fd18433be216923d53c77340241f540462a4021acbb",
  "de/index.html": "70d9eb4e6ff159f4a767917e5a7596feba5b00c9f282ff7b04dae1b0786a14ee",
  "es/index.html": "11f0af7443429d347e1de69d40be8cc3afc0a27f45bd18813fdd5226274a4524",
  "manifest.webmanifest": "ae67462331e0afe1bd547d6dbb203291902d5ba23171d0fd436097a06428caa0",
  "apple-touch-icon.png": "db0f1f2deda8452967391a3bba35470c4682a3c24530d3e59eed2e7440f10424",
  "icon-192.png": "4eb7d7fa217f442b767785397d72926bc6e2c6391230d6c1d50d0207e6d5ed26",
  "icon-512.png": "f32c5f713c638722b21f71b3d0a7c7f3b65d95402ed4c6c04c2905f1d456ceeb",
  "maskable-192.png": "8bbfafd6dde5fc1e993e258258adfd76b350846a7d9649ead418a254ad04ea9a",
  "maskable-512.png": "bc6bb89d5dbb0e9a82e33e5a8889f2b97733116d4a8302100bc90ff9b93f9172",
  "print-38b0a71a76a84444.js": "38b0a71a76a84444c8c93580a94cfbc10a4a2ac29af224bf7c7cd27e98c7c4fc",
  "read-d85d5249f07e00fb.js": "d85d5249f07e00fb951560074c447128a1aee3a969cde03ff41de7cae70a9106",
  "ocr-e4daf2890875a46b.js": "e4daf2890875a46be4732ec35492830b433c7cfef726e7ce52ee1cf6745eb063",
  "editor-e88244903ef9ecc4.js": "e88244903ef9ecc4da55007bfb76aa18268a43793b7292ff5ce0c1665c8a84a4"
}
const base=self.registration.scope
if(new URL(base).pathname!=='/folio/')throw Error('Unexpected Folio scope')
const prefix='folio-static:'+base+':'
const cacheName=prefix+build
// Pages redirects index.html to the directory. Fetch the canonical URL
// directly, without accepting redirects to unknown content.
const url=file=>new URL(file.replace(/(^|\/)index\.html$/,'$1'),base).href
const files=Object.keys(digests)
const allowed=new Set(files.map(url))

async function populate(){
  if(!build||!digests['index.html'])throw Error('Unbuilt worker')
  const cache=await caches.open(cacheName)
  // Verify each asset before committing it. A partial rollout, connection failure
  // or substituted server error page must never replace a working installation.
  for(const file of files){
    const address=url(file)
    const fingerprinted=/^[a-z]+-[a-f0-9]{16}\.js$/.test(file)
    const response=await fetch(address,{cache:fingerprinted?'default':'reload',credentials:'omit',mode:'same-origin',redirect:'error',referrerPolicy:'no-referrer'})
    if(response.status!==200)throw Error('Unavailable resource')
    const bytes=await response.arrayBuffer()
    const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))
    if(Array.from(hash,n=>n.toString(16).padStart(2,'0')).join('')!==digests[file])throw Error('Incomplete release')
    // Store the verified response with its original headers (incl. CSP).
    const headers=new Headers(response.headers)
    for(const key of ['content-encoding','content-length','vary'])headers.delete(key)
    await cache.put(address,new Response(bytes,{headers}))
  }
}

async function available(){
  const cache=await caches.open(cacheName)
  const keys=new Set((await cache.keys()).map(request=>request.url))
  return files.every(file=>keys.has(url(file)))
}

self.addEventListener('install',event=>{
  // Leave an update waiting until explicitly accepted or all old clients close.
  event.waitUntil(populate().catch(async error=>{
    await caches.delete(cacheName)
    throw error
  }))
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys()
    for(const name of names){
      if(name.startsWith(prefix)&&name!==cacheName&&/^[a-f0-9]{24}$/.test(name.slice(prefix.length)))await caches.delete(name)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  const request=event.request
  if(request.method!=='GET')return
  const address=new URL(request.url)
  if(request.mode==='navigate')address.search=''
  if(request.mode==='navigate')address.pathname=address.pathname.replace(/\/index\.html$/,'/')
  const key=address.href
  if(!allowed.has(key))return
  event.respondWith((async()=>{
    // If device storage was evicted, allow a normal load to repair the shell.
    // Never use arbitrary request parameters in a network request or cache key.
    const cache=await caches.open(cacheName)
    return await cache.match(key)||fetch(key,{credentials:'omit',mode:'same-origin',redirect:'error',referrerPolicy:'no-referrer'})
  })())
})
self.addEventListener('message',event=>{
  const action=event.data?.type,port=event.ports?.[0]
  if(action==='FOLIO_ACTIVATE'){
    event.waitUntil(self.skipWaiting())
    return
  }
  if(!port||!['FOLIO_STATUS','FOLIO_REPAIR'].includes(action))return
  event.waitUntil((async()=>{
    let ready=false
    try{
      if(action==='FOLIO_REPAIR'&&!await available())await populate()
      ready=await available()
    }catch{}
    port.postMessage({build,ready})
  })())
})
