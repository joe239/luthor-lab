// Static Folio assets only. No document store access and no runtime URL cache.
// The build inserts the exact version and SHA-256 of every application resource.
const build="9085b09d580e24d98dcb51b8"
const digests={
  "index.html": "51975c9740b33d6bb23b75bd810db90626893fa9d58d0e31ba6c1dd4e855939f",
  "it/index.html": "03a8023499cfa7dc2921f2b8715eb1bd6f5e90e6b477492bf7cfb49b9d2d9c5e",
  "fr/index.html": "3e17b7ebed0f9502d2821f1acb43ee5a6d8f89fac1c4770be66ad43260681c90",
  "de/index.html": "f3364ebfb9bf181c59b56d2bca77fa8ee9eebbfeba4fb2864ccb7ca253c7ab41",
  "es/index.html": "6349a877a0ce9def7b48d57f72741db05c6f2197287527b66ce9cee115f67ca0",
  "manifest.webmanifest": "ae67462331e0afe1bd547d6dbb203291902d5ba23171d0fd436097a06428caa0",
  "apple-touch-icon.png": "db0f1f2deda8452967391a3bba35470c4682a3c24530d3e59eed2e7440f10424",
  "icon-192.png": "4eb7d7fa217f442b767785397d72926bc6e2c6391230d6c1d50d0207e6d5ed26",
  "icon-512.png": "f32c5f713c638722b21f71b3d0a7c7f3b65d95402ed4c6c04c2905f1d456ceeb",
  "maskable-192.png": "8bbfafd6dde5fc1e993e258258adfd76b350846a7d9649ead418a254ad04ea9a",
  "maskable-512.png": "bc6bb89d5dbb0e9a82e33e5a8889f2b97733116d4a8302100bc90ff9b93f9172",
  "print-be141dfeeb428f8e.js": "be141dfeeb428f8e9781b54f6162731fa10e44230834edc35b06c5f7b65487b4",
  "read-64e232523cfd9e6d.js": "64e232523cfd9e6d12878901e16606843de69bf14aa4d3938d37e20cd9e53d06",
  "ocr-e4daf2890875a46b.js": "e4daf2890875a46be4732ec35492830b433c7cfef726e7ce52ee1cf6745eb063",
  "editor-f9ef16f3fce6bbcb.js": "f9ef16f3fce6bbcbe216d3a8a25d8029a6e2ad2ac0d21b170fd2c3722acfc3c9"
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
