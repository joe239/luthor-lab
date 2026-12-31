// Static Folio assets only. No document store access and no runtime URL cache.
// The build inserts the exact version and SHA-256 of every application resource.
const build="be1aef6b0510a0913f54290d"
const digests={
  "privacy/index.html": "b3240821a4805a1f26deac5c6552b71f7fb4281c8fc2be4822b1e25f828bc592",
  "index.html": "76e134df2bbb0485403e5837fed3740153d13b6f2af90c952b75c3808c749d2f",
  "it/privacy/index.html": "6d6db228021f7baa97631d77e171bf07378f961f57999a1fbe6961dd625d5ce3",
  "it/index.html": "63b965c7e70affcb764c1e4a6ede265030d60a1b37520a58054c5ea932b6d679",
  "fr/privacy/index.html": "6fd896adb8421862f0f6c2c4e6fe3910d5af1f7853a8e341315ad227ab9c8712",
  "fr/index.html": "cce2bad359041d45ca0fe9787f2e313335c0e67fdb45ec958cda5d61b4c79476",
  "de/privacy/index.html": "0ba929ae00091156b37ec146b04340a47fa0f666946eac1b76626874a264978b",
  "de/index.html": "5f67a55c9583b972cd451b9f07b4d9e9c818f458bdf2e1ec1b4348841eee6254",
  "es/privacy/index.html": "23e4b82014fec914308b82474a86e73e0be152227a43ec3b5e05aca9fbe36181",
  "es/index.html": "480403eac95858b91617c5b4e68b0dd8a7c7d4c21ad96c23c5fb6bc8ba12f90c",
  "manifest.webmanifest": "ae67462331e0afe1bd547d6dbb203291902d5ba23171d0fd436097a06428caa0",
  "apple-touch-icon.png": "0554762750e83ee96536a29dc124b4b5214fcf1d3d10153015785d1a1dc4c743",
  "icon-192.png": "17fbf6e5768055574003d2b19e7a2dd66f27ae946b9772cdd3a322b2e52e0bbd",
  "icon-512.png": "5dd787538d194457cd4af52e90bff0f0f22cc170a131e08c39dbaf47f31e5376",
  "maskable-192.png": "b0b05c6d0ff99915d9e09e012e6ec08e8f4478984f17e02e51f9d53de47b6880",
  "maskable-512.png": "002999421ae8ba7089ecc53a3e2268929e9b9f6980b7fafe093dbd7c10b0e2f1",
  "print-118dc7e6118d4f7c.js": "118dc7e6118d4f7c1048451b91e83fcabe91d8c3b9cb530ba385d7a4c3cb3d57",
  "read-2d9b9870ca6ee0fe.js": "2d9b9870ca6ee0fe574a51f48efda33668f80fbb7d7811dccaa94845e82181cd",
  "ocr-56bfc00ab632317c.js": "56bfc00ab632317c01a079988e65f3b4ec60d6cbe2c37ba79c6649d774d74c23",
  "places-cb0d9ba689de9482.js": "cb0d9ba689de9482d57028207129167e44659733d49ac07ecd20421ef1f19225",
  "fonts-8c326ff072edf694.js": "8c326ff072edf69479fff334e9a45e870569fac43f9ab9abe74ba09c3495d66b",
  "welcome-f07a45624b59db34.js": "f07a45624b59db3498b222beb8a0c9aaa1336e47e390cfce1bd0fa9e6edeee14",
  "editor-33b26cf7f36ae8f9.js": "33b26cf7f36ae8f9e1d87f5714935a5ff6229e71fa6056a772f411e04547e303"
}
// Cloudflare consumes the two email-protection directives. Pin that exact
// HTML response as well, without modifying or normalizing fetched content.
const edgeDigests={
  "privacy/index.html": "fe00d418a6ab93ab4aae172a3da736292b67b117222b3171855a52f1324f9856",
  "index.html": "c537be8de6270ec35aa151a34e2514d1e2c6dbbf78b9488e89ae9ec384dc9ff7",
  "it/privacy/index.html": "99ba97a45f3e697bc9bd68340e28d8d63544de377898aed3843b0b2cdafec5dc",
  "it/index.html": "b38d9c50bc3ac36bda456fb8b8064d448df147fbdf85ef31176fd0557c0549d3",
  "fr/privacy/index.html": "83741c332d343ffa92bfa87288ef65dd27fbc66cc38bfe15380d51057fa3a0c4",
  "fr/index.html": "9415ae6ea3a562f4dc325661301cc07cfce2f67ec259aa79d38aff1ddef3a695",
  "de/privacy/index.html": "6db954575919942672d9e03cc6924b91d6918596bd3f1e75ec34abb0db8520a2",
  "de/index.html": "bc3a6144a4ba58aa2f0cd9e90aa6d5fb2901f972f9e08ff7a244e4f32eaaf2d1",
  "es/privacy/index.html": "d944af7b1d8e839476f48a62e1e07da644a594d783a71a643a410bc1b91d4037",
  "es/index.html": "f60ddd92ab83f87406244f0ca36c9e9a60e95bed962fc1b8ad780949e2f8cfe0"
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
// Kept outside the verified core. The gallery must never block activation.
const images={"showcase/hero-1440-13af94464f49.avif":"13af94464f498ffd026824a00890048cbb6654deeab2a53637357beae8d61107","showcase/hero-1440-209e14235e2a.webp":"209e14235e2aeba7a71eb08312fe2a477c5d1dda8bfb8dc576c47d474ae99934","showcase/hero-640-2508b17f1696.avif":"2508b17f169603ed2ae8affe23fab1811e9a95d8d684fe8b84803510e4ca7f7d","showcase/hero-640-6138c518e32e.webp":"6138c518e32e15ca8e69a64377bb8f76cd7516c79b3be09c9940d2d613819c52","showcase/hero-960-e9fa44fb55a0.avif":"e9fa44fb55a089747ff62003bce477e3ed026417560761c51cf45fed8379c0e6","showcase/hero-960-8f0854b903ba.webp":"8f0854b903baa8008acfae25e7aa9b4b1a37d60a9b26bef77aef533aaa1e267a","showcase/mobile-1192-a6ad9c9162c6.avif":"a6ad9c9162c6cd15730c8d2ab13374e83209d209cfbb3c47cbf8bbb01fb094a4","showcase/mobile-1192-f6162454ef36.webp":"f6162454ef36d40737730a9dde6fdacd125472921df806bdba666ea8fee04497","showcase/mobile-640-d20688792403.avif":"d20688792403e7fa57a68e5f51553e2f68570f7556742a6876352b53957d4118","showcase/mobile-640-13ed9f6a47a4.webp":"13ed9f6a47a4457951a4bdc7ae7db80e77751ffd16757d0ca65c4846b1ef0486","showcase/mobile-960-533763ca4b9d.avif":"533763ca4b9d9a28c70749735c95faab0d4a5f14354f8e7b0f4541f3d092b339","showcase/mobile-960-28ae8e083480.webp":"28ae8e083480120fe928ac19a48130197a4cb7c53b974a9afbd1904370dabb38","showcase/privacy-1344-5adf6af0df87.avif":"5adf6af0df87a81a42164db9ab207d272224fc81aaa9d998db2f4d5edf468783","showcase/privacy-1344-a859de791187.webp":"a859de7911873c31439e79ab2a1b1b2903b1dcd22aaa27ed7dacd0e6e86f9dbc","showcase/privacy-640-41f21896b0f5.avif":"41f21896b0f57e086e3e08b5c248f43a22d042e43aade18126897d70f7277a18","showcase/privacy-640-7f79bebca699.webp":"7f79bebca6996260c5ea600f0755305e3c7be367f5d263dc8230d89546229138","showcase/privacy-960-ccddf12a4bfd.avif":"ccddf12a4bfd01a5959686969f4945f0aed17c49f1f4de9420be89c7dd007c6e","showcase/privacy-960-74831d875491.webp":"74831d8754911e83894ef4b2561a13caac556a8ac5bd6c99146dcda094a2d625","showcase/amsterdam-1aa695588f43.avif":"1aa695588f43e03491be365e7a28c2645618a261045055b9e5220bc415bac110","showcase/amsterdam-17cd6d1eec53.webp":"17cd6d1eec53b73509fcd8fea20bfba5fb641b61dfc5059172eb735dd81f53e8","showcase/arcade-c103a8634e3f.avif":"c103a8634e3f7739b4aba103105ce0401a0cd75bcb6bae73bef78629b4a429b0","showcase/arcade-cb326f1a4c26.webp":"cb326f1a4c269e4f7a91f81858ef0b4f05725a06c46eb8fa15a22c763c07cb4e","showcase/atelier-ee15a5b01cae.avif":"ee15a5b01cae566766996c222985fd17ab9bdcff17ff40a484c1923cce5046d4","showcase/atelier-de45a995f174.webp":"de45a995f174589c026d4f4147b8b8951ede1f67b32d95c0e40ecb0381f461aa","showcase/copenhagen-322d5ec21edb.avif":"322d5ec21edbffa1daf39926e8110b25f5e6836be8cd6e45717f4145c5832c55","showcase/copenhagen-f8436d51cd89.webp":"f8436d51cd89bc1216446817c899a389ac26ce06d1a28fe879dfeded7de200e6","showcase/couture-9109c326c171.avif":"9109c326c171c37567633dc05cd6b0866187880f1388b9ada8fc3e745c21eaa0","showcase/couture-c770c3681ec5.webp":"c770c3681ec534a519dce35a0ae21e2bd13d3f5a37f4910d569f6584afabfed3","showcase/industrial-a5740b25bb51.avif":"a5740b25bb5179f287f06e1704277d86ef76cbe645a65c8f4a082c255e738ea9","showcase/industrial-5aa2c0e4341a.webp":"5aa2c0e4341ae3c3f8a233dcba0cf4343c01ec71d4f8d11d0d8366fb88e4d195","showcase/liberty-94eed8dad7e7.avif":"94eed8dad7e7629ba9d7e6f3b462cd70a337e0924ab021b58812af5ae172bea6","showcase/liberty-3d45dac2293f.webp":"3d45dac2293fee3fca8c78c30756f5713d319dd703028b86534207022fe31aad","showcase/londra-64b6be0770d7.avif":"64b6be0770d794777f21577dab703db81140ca8579d19a1f8a0fff0b2750b771","showcase/londra-4e90c43690f7.webp":"4e90c43690f7c8673789b86834566c2d75c7f7fa75680a8c74c2b407e1e3f641","showcase/milano-c08204a8f0c7.avif":"c08204a8f0c798cabc9197815330e27f2a10e8e128d33a168f7b4f7995944ca8","showcase/milano-04cbdd602e5f.webp":"04cbdd602e5fb7290fe6d9b991ebea961b85093612a6783341416d06355fc90c","showcase/nordic-b879e8a76e2e.avif":"b879e8a76e2e610c1466c4b1f71a073007392d1216c64169c583a7ba9e444bd7","showcase/nordic-e75a63316e92.webp":"e75a63316e9202effeaffb7c1c88d977e7012f8895bd44c3c77088325925e03c","showcase/pride-875c90df9cb0.avif":"875c90df9cb0817db341946baa7acea0bbccaa04d7983672ae124ee3bc8bca0d","showcase/pride-3b895118d506.webp":"3b895118d50694ff3b3d8985703386418b5c57ef430e65aaf60a832a86c9ad8b","showcase/punk-cc2bba9b235e.avif":"cc2bba9b235ea08e75dd1b2ecfeb1822334781897009c3d0663ad151d890a521","showcase/punk-04c466912fcd.webp":"04c466912fcdbed135e6c24756054de346ca9900199d59ccd124ed3654d1b0d7","showcase/roma-dda319a89fa3.avif":"dda319a89fa31eb6d877e329f2fad7f0ee19c1e117f11ccb737fcd6daf500c3f","showcase/roma-350d2ddabc29.webp":"350d2ddabc295b6c94d9a794ce69b8dbfbcb5ea5ce3310bc27fb611febc45873","showcase/scholar-0055670cb837.avif":"0055670cb837a4ddc50f522ec03c3f9899e8957f5c39cce5a840e580d1d10954","showcase/scholar-ac91125068e5.webp":"ac91125068e5fe0e758df046258ee5ffcd1634ea4a8bcb2c2925960b0c4d9803","showcase/zen-18b4b8e7762e.avif":"18b4b8e7762e72b5d9c39c824b70237984e2321a0af125586d48f328793f2cc7","showcase/zen-9d04f6bb878a.webp":"9d04f6bb878a6ff01a5baadc8b2bcea6c88792d7e15dba4b4301476ce00c9ec6","showcase/zurich-8fe67ee5ea19.avif":"8fe67ee5ea190eb4148d95f0fe8b0bfb624c9a66a77e62bc48859d51209a5f1c","showcase/zurich-7a9e1c018aaa.webp":"7a9e1c018aaa31444b2dcd1e9fb8a36a2e20cf486af26836c8c4e809dc5d72b2","showcase/inter-a2e46a1e7f98.woff2":"a2e46a1e7f9840d0f73f82010cb9acc0dd4e625de19e29b5b0ecf7ad14d27750","showcase/signature-dfd81cd47c5f.png":"dfd81cd47c5f05f04b0776cee9e3007e0370ec43c789aa180fbb40eea2d0d8d7"}
const gallery=new Map(Object.keys(images).map(name=>[url(name),images[name]]))
const artPrefix='folio-art:'+base+':',artName=artPrefix+build
const inFlight=new Map()
async function picture(address,seen=false){
  if(inFlight.has(address))return (await inFlight.get(address)).clone()
  const pending=(async()=>{
    const cache=await caches.open(artName)
    const old=await cache.match(address)
    if(old)return old
    const response=await fetch(address,{cache:seen?'force-cache':'default',credentials:'omit',mode:'same-origin',redirect:'error',referrerPolicy:'no-referrer'})
    if(!response.ok)return response
    const data=await response.clone().arrayBuffer()
    const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',data))
    if(Array.from(digest,x=>x.toString(16).padStart(2,'0')).join('')!==gallery.get(address))return Response.error()
    try{await cache.put(address,response.clone())}catch{}
    return response
  })()
  inFlight.set(address,pending)
  try{return (await pending).clone()}finally{inFlight.delete(address)}
}

async function populate(){
  if(!build||!digests['index.html'])throw Error('Unbuilt worker')
  const cache=await caches.open(cacheName)
  // Verify each asset before committing it. A partial rollout, connection failure
  // or substituted server error page must never replace a working installation.
  for(const file of files){
    const address=url(file)
    const fingerprinted=/^[a-z]+-[a-f0-9]{16}\.js$/.test(file)
    const response=await fetch(address,{cache:fingerprinted?'force-cache':'reload',credentials:'omit',mode:'same-origin',redirect:'error',referrerPolicy:'no-referrer'})
    if(response.status!==200)throw Error('Unavailable resource')
    const bytes=await response.arrayBuffer()
    const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))
    const digest=Array.from(hash,n=>n.toString(16).padStart(2,'0')).join('')
    if(digest!==digests[file]&&digest!==edgeDigests[file])throw Error('Incomplete release')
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
      if(name.startsWith(artPrefix)&&name!==artName&&/^[a-f0-9]{24}$/.test(name.slice(artPrefix.length)))await caches.delete(name)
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
  if(gallery.has(key)&&['image','font'].includes(request.destination)){
    event.respondWith(picture(key).catch(()=>Response.error()))
    return
  }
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
  if(action==='FOLIO_ART'&&Array.isArray(event.data.paths)){
    const seen=new Set(event.data.paths.slice(0,gallery.size).filter(p=>gallery.has(p)))
    event.waitUntil((async()=>{for(const p of seen)try{await picture(p,true)}catch{}})())
    return
  }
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
