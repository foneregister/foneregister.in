var C="fp-d17aa7f35fba",F=["./", "manifest.webmanifest", "icon-192.png", "latin.woff2", "deva.woff2"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F.map(function(u){return new Request(u,{cache:"reload"})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf("fp-")===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
/* The page: from the internet if it answers within 4 seconds, else from this phone. Never a wifi login page. */
self.addEventListener("fetch",function(e){var u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  if(e.request.mode==="navigate"){var mine=function(){return caches.match("./",{cacheName:C})};e.respondWith(new Promise(function(ok){var t=setTimeout(function(){mine().then(function(m){if(m)ok(m)})},4000);
    fetch(e.request).then(function(r){clearTimeout(t);if(r.ok&&!r.redirected)ok(r);else mine().then(function(m){ok(m||r)})},function(){clearTimeout(t);mine().then(function(m){ok(m||Response.error())})})}));return}
  e.respondWith(caches.match(e.request,{cacheName:C}).then(function(m){return m||fetch(e.request)}))});
