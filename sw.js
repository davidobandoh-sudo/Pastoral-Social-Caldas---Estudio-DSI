/* Cáritas Caldas · service worker
   La página se pide a la red al abrir; si la red falla o tarda, se usa la copia guardada.
   Así la app se actualiza sola y sigue funcionando sin internet. */
const C="caritas-caldas";
const A=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","fonts/dm.woff2","fonts/corm600-i.woff2","fonts/corm600.woff2","fonts/sans400.woff2","fonts/sans600.woff2","fonts/sans700.woff2","fonts/serif400-i.woff2","fonts/serif400.woff2","fonts/serif500-i.woff2","fonts/serif500.woff2","fonts/serif600.woff2","img/escudo.webp","img/f-abuelos.webp","img/f-aguinaldos.webp","img/f-anonuevo.webp","img/f-anunciacion.webp","img/f-asuncion.webp","img/f-biblia.webp","img/f-candelaria.webp","img/f-carmen.webp","img/f-ceniza.webp","img/f-chiquinquira.webp","img/f-corazon.webp","img/f-corpus.webp","img/f-cristorey.webp","img/f-difuntos.webp","img/f-domund.webp","img/f-familia.webp","img/f-finano.webp","img/f-francisco.webp","img/f-guadalupe.webp","img/f-inmaculada.webp","img/f-jueves.webp","img/f-madre.webp","img/f-maestro.webp","img/f-mercedes.webp","img/f-migrante.webp","img/f-misericordia.webp","img/f-mujer.webp","img/f-navidad.webp","img/f-nino.webp","img/f-nochebuena.webp","img/f-padre.webp","img/f-pascua.webp","img/f-patria.webp","img/f-paz.webp","img/f-pentecostes.webp","img/f-pobres.webp","img/f-ramos.webp","img/f-reyes.webp","img/f-rosario.webp","img/f-sanjose.webp","img/f-sanpedro.webp","img/f-santos.webp","img/f-trabajo.webp","img/f-velitas.webp","img/f-viernes.webp","img/pa-alba.webp","img/pa-dia.webp","img/pa-manana.webp","img/pa-noche.webp","img/pa-ocaso.webp","img/pa-tarde.webp","img/st-01.webp","img/st-02.webp","img/st-03.webp","img/st-04.webp","img/st-05.webp","img/st-06.webp","img/st-07.webp","img/st-08.webp","img/st-09.webp","img/st-10.webp","img/st-11.webp","img/st-12.webp","img/st-13.webp","img/st-14.webp","img/st-15.webp","img/st-16.webp","img/st-17.webp","img/st-18.webp","img/st-19.webp","img/st-20.webp","img/st-21.webp","img/st-22.webp","img/st-23.webp","img/st-24.webp","img/st-25.webp","img/st-26.webp","img/st-27.webp","img/st-28.webp","img/st-29.webp","img/st-30.webp","img/st-31.webp","img/st-32.webp","img/st-33.webp","img/st-34.webp","img/st-35.webp","img/st-36.webp","img/st-37.webp","img/st-38.webp","img/st-39.webp","img/st-40.webp","img/st-41.webp","img/st-42.webp","img/st-43.webp","img/st-44.webp","img/st-45.webp","img/st-46.webp","img/st-47.webp","img/st-48.webp","img/st-49.webp","img/st-50.webp","img/st-51.webp","img/st-52.webp","img/t-aguinaldos.webp","img/t-cuaresma.webp","img/t-difuntos.webp","img/t-espiritu.webp","img/t-navidad.webp","img/t-pascua.webp","img/t-santa.webp","img/vc-01.webp","img/vc-02.webp","img/vc-03.webp","img/vc-04.webp","img/vc-05.webp","img/vc-06.webp","img/vc-07.webp","img/vc-08.webp","img/vc-09.webp","img/vc-10.webp","img/vc-11.webp","img/vc-12.webp","img/vc-13.webp","img/vc-14.webp","img/vl-01.webp","img/vl-02.webp","img/vl-03.webp","img/vl-04.webp","img/vl-05.webp","img/vl-06.webp","img/vl-07.webp","img/vl-08.webp","img/vl-09.webp","img/vl-10.webp","img/vl-11.webp","img/vl-12.webp","img/vl-13.webp","img/vl-14.webp"];

self.addEventListener("install",e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys()
    .then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))
    .then(()=>self.clients.claim()));
});

function guardada(){return caches.open(C).then(c=>c.match("index.html").then(r=>r||c.match("./")))}

self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET")return;
  let u;try{u=new URL(req.url)}catch(err){return}
  if(u.origin!==location.origin)return;

  // La página principal: red primero, copia guardada como respaldo.
  if(req.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("/index.html")){
    e.respondWith(
      fetch(req).then(r=>{
        if(r&&r.ok){const copia=r.clone();caches.open(C).then(c=>c.put("index.html",copia)).catch(()=>{})}
        return r;
      }).catch(()=>guardada().then(r=>r||Response.error()))
    );
    return;
  }
  // Fuentes e iconos: copia guardada, refrescada por detrás.
  e.respondWith(caches.open(C).then(c=>c.match(req,{ignoreSearch:true}).then(hit=>{
    if(hit){fetch(req).then(r=>{if(r&&r.ok)c.put(req,r.clone())}).catch(()=>{});return hit}
    return fetch(req).then(r=>{if(r&&r.ok)c.put(req,r.clone());return r}).catch(()=>guardada());
  })));
});

/* Al tocar un aviso del buzón se abre la app en ese mensaje */
self.addEventListener("notificationclick",e=>{e.notification.close();const go=(e.notification.data&&e.notification.data.go)||"buzon";
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(L=>{for(const c of L){if("focus" in c){c.navigate?c.navigate("./#"+go):0;return c.focus()}}return clients.openWindow("./#"+go)}))});
