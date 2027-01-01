var C="fr-app-e996106a0bf7",W="fr-web-9ad03657d132",F=["/app/", "/app/manifest.webmanifest", "/app/icon-192.png", "/app/icon-512.png", "/app/lib/firebase-app-compat.js?v=803ea567", "/app/lib/firebase-auth-compat.js?v=803ea567", "/app/lib/firebase-firestore-compat.js?v=803ea567", "/app/lib/jspdf.umd.min.js?v=803ea567", "/app/lib/heic.js?v=4216445a"];
function get(u){return new Request(u,{cache:"reload"})}
self.addEventListener("install",function(e){e.waitUntil(Promise.all([caches.open(C).then(function(c){return c.addAll(F.map(get))}),caches.open(W).then(function(c){return c.add(get("/"))})]).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf("fr-web-")===0&&n!==W}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
/* Only a real page of ours is kept, never a wifi login page. */
function page(e,u,n,re){e.respondWith(caches.match(u,{cacheName:n}).then(function(old){if(!old)return fetch(e.request,{cache:"no-cache"});
  e.waitUntil(fetch(u,{cache:"no-cache"}).then(function(r){if(!r.ok||r.redirected)return;return r.clone().text().then(function(t){if(re.test(t)&&/<\/html>\s*$/.test(t))return caches.open(n).then(function(x){return x.put(u,r)})})}).catch(function(){}));return old}))}
self.addEventListener("fetch",function(e){var u=new URL(e.request.url),p=u.pathname;if(e.request.method!=="GET"||u.origin!==location.origin)return;
  if(e.request.mode==="navigate"){if(p==="/"||p==="/index.html")page(e,"/",W,/<link rel="canonical" href="https:\/\/foneregister\.in\/">/);else if(p==="/app/"||p==="/app/index.html")page(e,"/app/",C,/<meta name="ver" content="[0-9a-f]{12}">/);return}
  if(p.indexOf("/app/")===0)e.respondWith(caches.match(e.request,{cacheName:C,ignoreSearch:p.indexOf("/lib/")<0}).then(function(m){return m||fetch(e.request)}))});
