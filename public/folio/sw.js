// Static Folio assets only. No document store access and no runtime URL cache.
// The build inserts the exact version and SHA-256 of every application resource.
const build="4eb07645ee55d92c619a5961"
const digests={
  "index.html": "b83d176cae45081bf3ab743b5bbd5fcb9c23e5199d77ecef9ee17161aa9dc45f",
  "it/index.html": "a8484f7e8975e5f7bf39805c8dae74a49325febc9f038581079cb7d99aa8d576",
  "fr/index.html": "3d49be37b5657787e2a4971e913fc8328b2dab4d8f8b63d9c82cd61291b60abe",
  "de/index.html": "f4c4deea9a58024cc392398a9fbb1f7e2946cc2e633fc99793cab083dbf88c8b",
  "es/index.html": "04e93f736c4aadc3dcd26b43f2ff0a79537286e4609af29359ac21fd31ad8908",
  "manifest.webmanifest": "ae67462331e0afe1bd547d6dbb203291902d5ba23171d0fd436097a06428caa0",
  "apple-touch-icon.png": "db0f1f2deda8452967391a3bba35470c4682a3c24530d3e59eed2e7440f10424",
  "icon-192.png": "4eb7d7fa217f442b767785397d72926bc6e2c6391230d6c1d50d0207e6d5ed26",
  "icon-512.png": "f32c5f713c638722b21f71b3d0a7c7f3b65d95402ed4c6c04c2905f1d456ceeb",
  "maskable-192.png": "8bbfafd6dde5fc1e993e258258adfd76b350846a7d9649ead418a254ad04ea9a",
  "maskable-512.png": "bc6bb89d5dbb0e9a82e33e5a8889f2b97733116d4a8302100bc90ff9b93f9172",
  "print-38b0a71a76a84444.js": "38b0a71a76a84444c8c93580a94cfbc10a4a2ac29af224bf7c7cd27e98c7c4fc",
  "read-00a104df58a51e23.js": "00a104df58a51e23feddcdfd16389b0736225b2f87f92a94692726a375f9160b",
  "ocr-56bfc00ab632317c.js": "56bfc00ab632317c01a079988e65f3b4ec60d6cbe2c37ba79c6649d774d74c23",
  "places-cb0d9ba689de9482.js": "cb0d9ba689de9482d57028207129167e44659733d49ac07ecd20421ef1f19225",
  "editor-2492caf81c2dbf16.js": "2492caf81c2dbf16ab09647dffa81521b3f70435c237434e4a1f0670e5fbc900"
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
