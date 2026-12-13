const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const I={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',chat:'<path d="M21 12a8 8 0 0 1-12 7l-5 1 1-4.5A8 8 0 1 1 21 12z"/>',cards:'<rect x="4" y="7" width="13" height="14" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v12"/>',people:'<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M14 14c3-.5 8 1 8 6"/>',dove:'<path d="M3 13c5 0 7-2 9-6 1-2 3-3 5-2l3 1-2 2c0 7-4 11-10 11l-3 3 1-5c-2-1-3-2-3-4z"/>',more:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',back:'<path d="M15 5l-7 7 7 7"/>',find:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',star:'<path d="M12 3l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.3 6.3 20.5l1.2-6.4L2.8 9.7l6.4-.8z"/>',text:'<path d="M4 19L9.5 5 15 19M6 14h7M17 19l2.5-6 2.5 6"/>'};
const src=d=>/^\d/.test(d)?'DOCAT '+d:d;
const trad=t=>{const k=(TRAD&&TRAD[t])||null;return k?`<div class="trad"><em>${esc(t)}</em> significa <b>${esc(k[0])}</b>. ${esc(k[1])}</div>`:''};
// añade la traducción tras la primera mención de un documento dentro de un texto
const tradIn=txt=>{for(const k in TRAD){if(txt.indexOf(k)>=0)return trad(k)}return ''};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const FL=[];CAPS.forEach(c=>c.f.forEach((f,i)=>FL.push({id:`f-${c.n}-${i}`,c:c.n,i,t:f[0],q:f[1],k:f[2],b:f[3],d:f[4],o:f[5]})));
const byId=Object.fromEntries(FL.map(f=>[f.id,f]));
const KEY='estudio-dsi-v1';
let S={read:{},fav:{},notes:{},box:{},best:{},mat:{},fich:{},evid:{},last:null,fs:1};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
let doc_=null,saveT=null;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(saveT);saveT=setTimeout(()=>{if(doc_)doc_.set({json:JSON.stringify(S),at:Date.now()}).catch(()=>{})},900)}
(async()=>{try{if(!window.claude)return;
 const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
 if(!db||!user)return;const id=await user.id();if(!id)return;
 doc_=db.collection('data/users/'+id).doc('estado');
 const snap=await doc_.get();const v=snap&&(snap.data?snap.data():snap);
 if(v&&v.json){const R=JSON.parse(v.json);
  S.read={...R.read,...S.read};S.fav={...R.fav,...S.fav};S.notes={...R.notes,...S.notes};S.box={...R.box,...S.box};S.best={...R.best,...S.best};S.last=S.last||R.last;S.fs=R.fs||S.fs;render()}
 save();
}catch(e){}})();
document.documentElement.style.setProperty('--fs',S.fs);
/* Apariencia: automática (sigue al teléfono), clara u oscura */
function aplicaTema(){const t=S.tema||'auto',H=document.documentElement;if(t==='auto')H.removeAttribute('data-theme');else H.setAttribute('data-theme',t==='oscuro'?'dark':'light');
 const osc=t==='oscuro'||(t==='auto'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);let m=document.querySelector('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m)}m.content=osc?'#0a1a16':'#12382e';
 let c=document.querySelector('meta[name=color-scheme]');if(!c){c=document.createElement('meta');c.name='color-scheme';document.head.appendChild(c)}c.content=t==='auto'?'light dark':osc?'dark':'light'}
aplicaTema();try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',aplicaTema)}catch(e){}
const view=()=>location.hash.slice(1)||'inicio';
const go=h=>{if(location.hash==='#'+h){render();foco()}else location.hash=h};
// FOCO: id de un bloque al que hay que llegar dentro de la pantalla siguiente (lo usan el buscador y los índices).
let FOCO='';
function foco(){if(!FOCO)return;const el=document.getElementById(FOCO);FOCO='';if(!el)return;if(el.tagName==='DETAILS')el.open=true;
 el.classList.remove('foco');void el.offsetWidth;el.classList.add('foco');const top=$('.top'),y=el.getBoundingClientRect().top+scrollY-((top?top.offsetHeight:54)+14);scrollTo(0,Math.max(0,y))}
window.addEventListener('hashchange',()=>{render();scrollTo(0,0);foco()});
setTimeout(()=>traerMensajes(n=>{if(n)render()}),2500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)traerMensajes(n=>{if(n)render()})});
// botón físico de Android: volver dentro de la app antes de salir

// Quien usa la app instalada desde el archivo no recibe actualizaciones solas:
// se le avisa si en la página hay una versión más nueva.
(function(){
 if('serviceWorker' in navigator && navigator.serviceWorker.controller) return; // la web ya se actualiza sola
 const URLV='https://davidobandoh-sudo.github.io/Pastoral-Social-Caldas---Estudio-DSI/version.json';
 const mayor=(a,b)=>{const A=a.split('.').map(Number),B=b.split('.').map(Number);
  for(let i=0;i<Math.max(A.length,B.length);i++){const x=A[i]||0,y=B[i]||0;if(x!==y)return x>y}return false};
 const ver=()=>{
  if(!navigator.onLine)return;
  fetch(URLV,{cache:'no-store'}).then(r=>r.json()).then(j=>{
   if(!j||!j.version||!mayor(j.version,VER))return;
   if(sessionStorage.getItem('avisoVer'))return;
   sessionStorage.setItem('avisoVer','1');
   const d=document.createElement('div');d.id='upd';
   d.innerHTML='<span><b>Hay una versión nueva ('+j.version+').</b> '+(j.notas||'')+'</span>'+
    '<button type="button" id="updgo">Abrir</button><button type="button" class="x" id="updno" aria-label="Ahora no">✕</button>';
   document.body.appendChild(d);
   d.querySelector('#updgo').onclick=()=>{open(j.apk||URLV,'_blank');d.remove()};
   d.querySelector('#updno').onclick=()=>d.remove();
  }).catch(()=>{});
 };
 setTimeout(ver,4000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(ver,1500)});
})();
document.addEventListener('deviceready',()=>{try{window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App&&window.Capacitor.Plugins.App.addListener('backButton',()=>{if(HIST.length>1){irAtras()}else{window.Capacitor.Plugins.App.exitApp()}})}catch(e){}});
const app=$('#app');
const today=()=>Math.floor((Date.now()-18e6)/864e5);
const readN=c=>CAPS[c-1].f.filter((_,i)=>S.read[`f-${c}-${i}`]).length;
const dueCards=()=>FL.filter(f=>{const b=S.box[f.id];if(!b&&!S.read[f.id])return false;return !b||b.d<=today()});
const ROOTS=['inicio','dsi','coppas','orar','mas'];
let HIST=['inicio'],BACK=false;
function trackHist(v){
 if(BACK){BACK=false;if(HIST.length>1)HIST.pop();if(HIST[HIST.length-1]!==v)HIST[HIST.length-1]=v;return}
 if(HIST.length>1&&HIST[HIST.length-2]===v){HIST.pop();return}
 if(HIST[HIST.length-1]!==v)HIST.push(v);
 if(HIST.length>150)HIST.shift();
}
function parentOf(v){let m;
 if(m=v.match(/^f-(\d+)-/))return 'cap-'+m[1];
 if(/^era-/.test(v))return 'historia';
 if(/^ros-/.test(v))return 'rosario';
 if(/^agui-/.test(v))return 'aguinaldos';
 if(/^nov-/.test(v))return 'novena';
 if(/^adv-/.test(v))return 'adviento';
 if(/^msg-/.test(v)||v==='redactar')return 'buzon';
 if(/^fecha-/.test(v))return 'fechas';
 if(/^quiz-/.test(v))return 'repaso';
 if(m=v.match(/^reu-c-(\d+)$/))return 'copf-'+m[1];
 if(m=v.match(/^reu-s-(\d+)$/))return 'sesion-'+m[1];
 if(/^santo-/.test(v))return 'santoral';
 if(/^copf-/.test(v))return 'copruta';
 if(/^copfi-/.test(v))return 'copfichas';
 if(/^cap-/.test(v))return 'temas';
 if(/^sesion-/.test(v))return 'temas';
 if(v==='buscar')return 'inicio';
 return tabOf(v)||'inicio'}
function backHref(v){if(ROOTS.includes(v))return '';
 const p=HIST.length>1?HIST[HIST.length-2]:'';
 return (p&&p!==v)?p:parentOf(v)}
function irAtras(){const v=view();go(backHref(v)||parentOf(v))}
const hdr=(t,back,extra='')=>{const v=view();const b=back!==undefined?back:backHref(v);
 return `<div class="top">${b?`<button class="ic" data-back="1" data-dest="${b}" aria-label="Volver atrás" title="Volver">${ic('back')}</button>`:''}<h2>${esc(t)}</h2>${extra}<button class="ic" data-go="buscar" aria-label="Buscar">${ic('find')}</button></div>`};
const R={};R.avance=vistaAvance;

const EMB={vela:'<path d="M8.5 21h7M10 21V10.5h4V21"/><path d="M12 10.5V8.6"/><path d="M12 3c1.6 1.7 2 3 1.2 4.1-.6.8-1.8.8-2.4 0-.8-1.1 0-2.5 1.2-4.1z"/>',crown:'<path d="M4 17.5 5.6 8l4.1 3.6L12 5.5l2.3 6.1L18.4 8 20 17.5z"/><path d="M4.6 20.5h14.8"/><circle cx="12" cy="3.4" r="1"/>',cross:'<path d="M12 3.5v17M6.5 9h11"/><circle cx="12" cy="9" r="6.4" opacity=".35"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2.6v2.8M12 18.6v2.8M2.6 12h2.8M18.6 12h2.8M5.4 5.4l2 2M16.6 16.6l2 2M18.6 5.4l-2 2M7.4 16.6l-2 2"/>',dawn:'<path d="M2.5 18.5h19"/><path d="M6.5 18.5a5.5 5.5 0 0 1 11 0"/><path d="M12 4.5v3M4.8 7.3l2 2M19.2 7.3l-2 2M2.5 15h3M18.5 15h3"/>',chat:'<path d="M21 11.5a8 8 0 0 1-11.6 7.1L4 20l1.5-4.6A8 8 0 1 1 21 11.5z"/><path d="M12 8.2a1.9 1.9 0 0 1 1.9 1.9c0 1.4-1.9 1.3-1.9 3"/><path d="M12 15.4v.3"/>',cards:'<rect x="3.5" y="7.5" width="12" height="13" rx="2"/><path d="M7.5 4.5h9a2 2 0 0 1 2 2v10"/><path d="M6.5 11.5h6M6.5 15h4"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',church:'<path d="M12 2v5M10 4h4M5 21v-9l7-5 7 5v9zM10 21v-5h4v5"/>',person:'<circle cx="12" cy="7" r="4"/><path d="M4 21c0-5 3.6-8 8-8s8 3 8 8"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',house:'<path d="M3 11l9-7 9 7M5 10v10h14V10M12 20v-6"/><path d="M9.5 12.5a1.6 1.6 0 0 1 2.5-.3 1.6 1.6 0 0 1 2.5.3c.5 1-2.5 3-2.5 3s-3-2-2.5-3z"/>',tools:'<path d="M12 21V8M12 8c-3 0-5-2-5-5 3 0 5 2 5 5zM12 8c3 0 5-2 5-5-3 0-5 2-5 5zM12 15c-3 0-5-2-5-5 3 0 5 2 5 5zM12 15c3 0 5-2 5-5-3 0-5 2-5 5z"/>',scale:'<path d="M12 3v18M7 21h10M4 7h16M4 7l-2.5 7h5zM20 7l-2.5 7h5z"/>',column:'<path d="M3 21h18M5 18h14M4 9h16L12 3zM7 9v9M12 9v9M17 9v9"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',leaf:'<path d="M5 19c0-9 6-14 15-15 0 9-5 15-13 15M5 21c2-5 5-8 10-11"/>',dove:'<path d="M3 13c5 0 7-2 9-6 1-2 3-3 5-2l3 1-2 2c0 7-4 11-10 11l-3 3 1-5c-2-1-3-2-3-4z"/>',boat:'<path d="M3 15h18l-3 5H6zM12 15V3l7 9h-7M2 22c2-1 4-1 5 0s3 1 5 0 4-1 5 0 3 1 5 0"/>',book:'<path d="M12 6c-2-2-5-2-8-2v15c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v15"/>',star:'<path d="M12 3l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.3 6.3 20.5l1.2-6.4L2.8 9.7l6.4-.8z"/>',gear:'<circle cx="12" cy="12" r="3.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/>',alert:'<path d="M12 3l10 18H2zM12 10v5M12 18v.5"/>',map:'<path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',people:'<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M14 14c3-.5 8 1 8 6"/>',time:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',quote:'<path d="M9 7c-3 1-5 3-5 7v3h6v-6H7c0-2 1-3 3-3zM19 7c-3 1-5 3-5 7v3h6v-6h-3c0-2 1-3 3-3z"/>'};
const CEMB=['','heart','church','person','compass','house','tools','scale','column','globe','leaf','dove','boat'];
const EMBX={libro:'<path d="M12 6c-2-2-5-2-8-2v15c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v15"/>',quote:'<path d="M9 7c-3 1-5 3-5 7v3h6v-6H7c0-2 1-3 3-3zM19 7c-3 1-5 3-5 7v3h6v-6h-3c0-2 1-3 3-3z"/>'};
const emb=(n,cls='')=>`<svg class="emb ${cls}" viewBox="0 0 24 24" aria-hidden="true">${EMB[n]||EMBX[n]||''}</svg>`;
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
function ridge(r,y,a,step,W,H){let p=`M0 ${H}L0 ${y}`,x=0,v=y;while(x<W){x+=step*(.6+r());v=y+(r()-.5)*2*a;p+=`L${Math.round(x)} ${Math.round(v)}`}return p+`L${W} ${H}Z`}
function pines(r,y,W,H,sz){let p='';for(let x=-4;x<W+8;x+=sz*(.55+r()*.5)){const h=sz*(1.3+r()*1.4),b=y+r()*7,w=h*.34;p+=`M${x.toFixed(0)} ${(b-h).toFixed(0)}l${(w*.6).toFixed(1)} ${(h*.42).toFixed(0)}l${(-w*.25).toFixed(1)} 0l${(w*.65).toFixed(1)} ${(h*.58).toFixed(0)}l${(-w*2).toFixed(1)} 0l${(w*.65).toFixed(1)} ${(-h*.58).toFixed(0)}l${(-w*.25).toFixed(1)} 0Z`}return p+`M0 ${H}L0 ${y+4}L${W} ${y+4}L${W} ${H}Z`}
let SID=0;
/* Fase lunar real: 0 nueva, .5 llena */
const FASE=d=>{const p=((d.getTime()/864e5+2440587.5-2451550.26)/29.530588853)%1;return p<0?p+1:p};
const banda=h=>h<5?'noche':h<6.75?'alba':h<9?'manana':h<16?'dia':h<18.25?'tarde':h<19.75?'ocaso':'noche';
const _h2=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const mez=(a,b,t)=>'#'+_h2(a).map((v,i)=>Math.round(v+(_h2(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
/* Cada franja del día: cielo, astro, nubes, luz ambiente y tono de la tierra */
const CIELO={
 noche:{s:['#040b18','#0a1d33','#143349','#22495a'],astro:'luna',c:'#eef3ff',hc:'#bcd2ff',ho:.36,ry:0,es:1,sy:.26,
  nc:'#5a6f92',ns:'#1a2740',nu:.16,r:['#31445c','#263a50','#1c3840','#153230'],p:['#0d2529','#07171b'],br:.10,av:0,fug:2,luc:1,nieve:'#c3d3ee',am:.6,som:.3},
 alba:{s:['#1d3358','#5a5580','#c67d93','#f7c88f'],astro:'sol',c:'#ffdfa8',hc:'#ffc27e',ho:.5,ry:.26,es:.34,sy:.555,
  nc:'#ffe2d4',ns:'#9a7898',nu:.5,r:['#8a7079','#8f7268','#6e7b6e','#44625a'],p:['#1b3835','#0e2325'],br:.22,av:1,fug:0,luc:.4,nieve:'#ffe3d2',am:.36,som:.3},
 manana:{s:['#2f6f93','#6aa8bf','#b8d3c9','#f0dca8'],astro:'sol',c:'#ffe6ae',hc:'#ffd98f',ho:.42,ry:.36,es:0,sy:.42,
  nc:'#ffffff',ns:'#b4c8d4',nu:.88,r:['#8fa08a','#7f9a70','#5f8a62','#3d7054'],p:['#1c4a3a','#0f2c23'],br:.16,av:2,fug:0,luc:0,nieve:'#ffffff',am:.12,som:.26},
 dia:{s:['#1b5f86','#4b98b8','#9fcbd0','#e4e6c0'],astro:'sol',c:'#fff3cc',hc:'#ffe9a8',ho:.5,ry:.46,es:0,sy:.24,
  nc:'#ffffff',ns:'#bfd0da',nu:.92,r:['#8aa693','#75986f','#568a5c','#37704f'],p:['#1a4b39','#0e2d23'],br:.12,av:3,fug:0,luc:0,nieve:'#ffffff',am:.06,som:.25},
 tarde:{s:['#27506e','#6c93a0','#d6bd8a','#f3b565'],astro:'sol',c:'#ffd98a',hc:'#ffc46c',ho:.55,ry:.5,es:0,sy:.5,
  nc:'#fff0d0',ns:'#b3946a',nu:.8,r:['#b08c5c','#94885a','#6b8a62','#3f6f55'],p:['#18402f','#0d271e'],br:.16,av:2,fug:0,luc:0,nieve:'#ffedcf',am:.18,som:.3},
 ocaso:{s:['#152338','#3c3f5f','#9a5f6e','#f2a062'],astro:'sol',c:'#ffc07a',hc:'#ff9f63',ho:.5,ry:.28,es:.32,sy:.635,
  nc:'#ffc4a6',ns:'#6a5070',nu:.5,r:['#8a6450','#6f5a4c','#4f6258','#2b4a44'],p:['#12292c','#08181b'],br:.22,av:1,fug:0,luc:.6,nieve:'#ffd0ad',am:.42,som:.32}};
const _f=v=>v.toFixed(1);
/* Cordillera fractal: unas anclas grandes que se subdividen en crestas cada vez más finas */
function fract(r,y,a,W,n=6,k=5,rough=.52){let P=[];for(let i=0;i<=n;i++)P.push([-14+(W+28)*i/n,y+(r()-.5)*2*a]);let A=a*.55;
 for(let s=0;s<k;s++){const Q=[];for(let i=0;i<P.length-1;i++){const p=P[i],q=P[i+1];Q.push(p);Q.push([(p[0]+q[0])/2+(r()-.5)*(q[0]-p[0])*.22,(p[1]+q[1])/2+(r()-.5)*2*A])}Q.push(P[P.length-1]);P=Q;A*=rough}return P}
const linea=P=>P.map((p,i)=>(i?'L':'M')+_f(p[0])+' '+_f(p[1])).join('');
const relleno=(P,H)=>`M${_f(P[0][0])} ${H+2}L`+linea(P).slice(1)+`L${_f(P[P.length-1][0])} ${H+2}Z`;
const mover=(P,dx,dy)=>P.map(p=>[p[0]+dx,p[1]+dy]);
const circ=(x,y,r)=>`M${_f(x-r)} ${_f(y)}a${_f(r)} ${_f(r)} 0 1 0 ${_f(2*r)} 0a${_f(r)} ${_f(r)} 0 1 0 ${_f(-2*r)} 0`;
/* Loma suave que conserva la altura de sus puntos */
function loma(r,y,a,step,W,H){const P=[];for(let x=-step;x<W+step*2;x+=step*(.8+r()*.4))P.push([x,y+(r()-.5)*2*a]);
 let d=`M${_f(P[0][0])} ${H+2}L${_f(P[0][0])} ${_f(P[0][1])}`;for(let i=1;i<P.length-1;i++)d+=`Q${_f(P[i][0])} ${_f(P[i][1])} ${_f((P[i][0]+P[i+1][0])/2)} ${_f((P[i][1]+P[i+1][1])/2)}`;
 return{P,d:d+`L${_f(P[P.length-1][0])} ${H+2}Z`,y:x=>{for(let i=1;i<P.length;i++)if(P[i][0]>=x){const A=P[i-1],B=P[i];return A[1]+(B[1]-A[1])*(x-A[0])/(B[0]-A[0])}return y}}}
/* Nube con volumen: cada lóbulo con su propia luz, la panza en sombra */
function nube4(r,cx,cy,w,C,op,tow){const n=6+Math.round(r()*3);let a='',b='';
 for(let i=0;i<n;i++){const u=(i+.5)/n-.5,rr=Math.max(w*.045,w*(.08+.15*(1-Math.abs(u)*1.8)+r()*.035)),x=cx+u*w*.92+(r()-.5)*w*.05,y=cy-rr*.5+(r()-.5)*w*.03;
  a+=circ(x,y,rr);b+=circ(x+tow*rr*.2,y-rr*.24,rr*.74)}
 return `<g opacity="${op.toFixed(2)}"><ellipse cx="${_f(cx)}" cy="${_f(cy+w*.05)}" rx="${_f(w*.55)}" ry="${_f(w*.07)}" fill="${C.ns}"/><path d="${a}" fill="${mez(C.nc,C.ns,.5)}"/><path d="${b}" fill="${mez(C.nc,'#ffffff',.3)}"/></g>`}
function luna(cx,cy,R,id){const f=FASE(new Date()),k=Math.cos(2*Math.PI*f),rx=Math.abs(k*R),cre=f<.5,
 o=cre?1:0,t=cre?(f<.25?0:1):(f>.75?1:0),
 d=`M${_f(cx)} ${_f(cy-R)}A${_f(R)} ${_f(R)} 0 0 ${o} ${_f(cx)} ${_f(cy+R)}A${rx.toFixed(2)} ${_f(R)} 0 0 ${t} ${_f(cx)} ${_f(cy-R)}Z`;
 return `<circle cx="${_f(cx)}" cy="${_f(cy)}" r="${_f(R)}" fill="#b9c8e6" opacity=".13"/><clipPath id="${id}m"><path d="${d}"/></clipPath><g clip-path="url(#${id}m)"><circle cx="${_f(cx)}" cy="${_f(cy)}" r="${_f(R)}" fill="url(#${id}lu)"/><g fill="#9fb0d2" opacity=".4"><circle cx="${_f(cx-R*.3)}" cy="${_f(cy-R*.25)}" r="${_f(R*.17)}"/><circle cx="${_f(cx+R*.26)}" cy="${_f(cy+R*.12)}" r="${_f(R*.12)}"/><circle cx="${_f(cx-R*.04)}" cy="${_f(cy+R*.4)}" r="${_f(R*.1)}"/><circle cx="${_f(cx+R*.12)}" cy="${_f(cy-R*.46)}" r="${_f(R*.08)}"/><circle cx="${_f(cx-R*.48)}" cy="${_f(cy+R*.22)}" r="${_f(R*.07)}"/></g></g>`}
/* Capilla en volumen: fachada, costado en sombra, tejado y cruz; de noche, puerta y ventana encendidas */
function capilla3(x,y,s,C,dir,id){const amb=(c,t=C.am)=>mez(c,C.p[1],t),luz=amb('#f3e9d2'),som=amb('#b9a98c',C.am+.12),tej=amb('#a4553c'),tej2=amb('#7c3f2e',C.am+.1),
 d=dir>0?1:-1,X=v=>_f(x+d*v*s),Y=v=>_f(y-v*s);
 return `<path d="M${X(0)} ${Y(0)}L${X(0)} ${Y(7)}L${X(4)} ${Y(11)}L${X(8)} ${Y(7)}L${X(8)} ${Y(0)}Z" fill="${luz}"/><path d="M${X(8)} ${Y(0)}L${X(8)} ${Y(7)}L${X(15)} ${Y(8.2)}L${X(15)} ${Y(1.1)}Z" fill="${som}"/><path d="M${X(4)} ${Y(11)}L${X(11)} ${Y(12.2)}L${X(15)} ${Y(8.2)}L${X(8)} ${Y(7)}Z" fill="${tej}"/><path d="M${X(-.7)} ${Y(6.6)}L${X(4)} ${Y(11.4)}L${X(4)} ${Y(11)}L${X(0)} ${Y(7)}Z" fill="${tej2}"/><path d="M${X(2.9)} ${Y(0)}L${X(2.9)} ${Y(3.4)}Q${X(4)} ${Y(4.9)} ${X(5.1)} ${Y(3.4)}L${X(5.1)} ${Y(0)}Z" fill="${C.luc>0?'#ffc766':amb('#4a3323',C.am*.5)}"/><circle cx="${X(4)}" cy="${Y(7.4)}" r="${_f(s*.95)}" fill="${C.luc>0?'#ffd77a':amb('#51606e')}"/>${C.luc>0?`<circle class="tw" style="--o:.55" cx="${X(4)}" cy="${Y(4)}" r="${_f(s*4.5)}" fill="#ffcf70" opacity=".5" filter="url(#${id}b2)"/>`:''}<path d="M${X(4)} ${Y(11)}L${X(4)} ${Y(16)}M${X(2.4)} ${Y(14.3)}L${X(5.6)} ${Y(14.3)}" stroke="${amb('#e8dcc0',C.am*.6)}" stroke-width="${_f(s*.85)}" stroke-linecap="round" fill="none"/>`}
/* Surcos de café que siguen la curva de la loma; granos rojos de día */
function cafe(r,L,y0,rows,gap,sz,W,cb,cl,red){let A='',B='',Rj='';
 for(let j=0;j<rows;j++){const s=sz*(1+j*.18);let x=-8+(j%2)*s*1.1;
  while(x<W+10){const y=L.y(x)+y0+j*gap*(1+j*.12)+(r()-.5)*s*.2,rr=s*(.85+r()*.3);
   A+=`M${_f(x-rr)} ${_f(y)}a${_f(rr)} ${_f(rr*.8)} 0 1 1 ${_f(2*rr)} 0Z`;B+=`M${_f(x-rr*.55)} ${_f(y-rr*.28)}a${_f(rr*.55)} ${_f(rr*.42)} 0 1 1 ${_f(rr*1.1)} 0Z`;
   if(red&&r()<.3)Rj+=`M${_f(x+(r()-.5)*rr)} ${_f(y-r()*rr*.5)}h.01`;x+=s*(2.05+r()*.4)}}
 return `<path d="${A}" fill="${cb}"/><path d="${B}" fill="${cl}" opacity=".6"/>${Rj?`<path d="${Rj}" stroke="#b5342b" stroke-width="${_f(sz*.42)}" stroke-linecap="round" opacity=".75"/>`:''}`}
/* Árbol de sombrío: copa de varios lóbulos, iluminada del lado del astro */
function arbol(x,y,s,c,l,tow){const K=[[0,-1.25,.5],[-.36,-1,.38],[.37,-1.02,.4],[-.13,-1.58,.36],[.2,-1.48,.34],[-.5,-1.3,.26],[.52,-1.32,.25]];let a='',b='';
 for(const[u,v,q] of K){a+=circ(x+u*s,y+v*s,q*s);b+=circ(x+u*s+tow*q*s*.22,y+v*s-q*s*.18,q*s*.66)}
 return `<path d="M${_f(x-s*.07)} ${_f(y+1)}L${_f(x-s*.035)} ${_f(y-s*.95)}L${_f(x+s*.035)} ${_f(y-s*.95)}L${_f(x+s*.07)} ${_f(y+1)}Z" fill="${c}"/><path d="${a}" fill="${c}"/><path d="${b}" fill="${l}" opacity=".5"/>`}
/* Paisaje pintado de la diócesis (seis horas del día) con capas animadas encima */
const PAIS={noche:{br:.06,lz:1,es:1,luna:[.586,.1],lu:[[.15,.48],[.29,.53],[.7,.37],[.75,.35],[.8,.36],[.86,.38]]},alba:{sol:[.51,.355],br:.32},manana:{sol:[.0,.36],br:.2,av:1},dia:{sol:[.305,.147],br:.12,av:1},tarde:{sol:[.79,.33],br:.22,av:1},ocaso:{lz:1,es:.5,br:.25}};
function scene(seed,H=150,e=''){const W=640,id='g'+(++SID),n=new Date(),fr=scene.franja||banda(n.getHours()+n.getMinutes()/60),C=CIELO[fr],P=PAIS[fr],r=rng(seed*7919+13),
 Wi=H>=300?640:H<200?720:800,Hi=Wi*.5625,x0=W-Wi,y0=H>=300?(H-Hi)/2:Math.max(H-Hi,Math.min(0,H*.5-(H<120?.46:H<200?.5:.47)*Hi)),X=u=>_f(x0+u*Wi),Y=v=>_f(y0+v*Hi);
 let o='';
 if(P.sol){const qx=x0+P.sol[0]*Wi,qy=y0+P.sol[1]*Hi,org=`transform-origin:${_f(qx)}px ${_f(qy)}px`;let ry='';for(let i=0;i<14;i++){const a=i/14*Math.PI*2,w=.05+(i%3)*.025,L=Wi*(.2+(i%2)*.08);ry+=`<path d="M${_f(qx)} ${_f(qy)}L${_f(qx+L*Math.cos(a-w))} ${_f(qy+L*Math.sin(a-w))}L${_f(qx+L*Math.cos(a+w))} ${_f(qy+L*Math.sin(a+w))}Z"/>`}
  o+=`<circle class="halo" style="${org}" cx="${_f(qx)}" cy="${_f(qy)}" r="${_f(Wi*.16)}" fill="url(#${id}h)"/><g class="rayos" style="${org}" fill="url(#${id}sr)" filter="url(#${id}b)">${ry}</g><circle class="solp" style="${org}" cx="${_f(qx)}" cy="${_f(qy)}" r="${_f(Wi*.03)}" fill="#fff6d6" opacity=".55" filter="url(#${id}b)"/>`}
 if(P.luna){const mx=x0+P.luna[0]*Wi,my=y0+P.luna[1]*Hi;o+=`<circle cx="${_f(mx)}" cy="${_f(my)}" r="${_f(Wi*.021)}" fill="#163252" filter="url(#${id}b)"/><circle class="halo" style="transform-origin:${_f(mx)}px ${_f(my)}px" cx="${_f(mx)}" cy="${_f(my)}" r="${_f(Wi*.075)}" fill="url(#${id}h)"/><g class="flota">${luna(mx,my,Wi*.0135,id)}</g>`}
 if(P.es){for(let i=0;i<46;i++){const u=r(),v=r()*(fr==='noche'?.3:.16),rr=.4+r()*r()*1.3,op=((.3+r()*.7)*P.es).toFixed(2);o+=`<circle class="tw" style="--o:${op};animation-delay:${(r()*7).toFixed(2)}s;animation-duration:${(3+r()*4).toFixed(1)}s" cx="${X(u)}" cy="${Y(v)}" r="${rr.toFixed(1)}" fill="#f4f7ff" opacity="${op}"/>`}
  for(let i=0;i<2;i++)o+=`<g transform="translate(${X(.15+i*.42+r()*.1)} ${Y(.04+r()*.12)})"><g class="fug" style="animation-delay:${i*6.5+2}s"><path d="M0 0l40 14" stroke="url(#${id}f)" stroke-width="1.6" stroke-linecap="round"/><circle cx="40" cy="14" r="1.4" fill="#fff"/></g></g>`}
 if(P.lu)for(const[u,v] of P.lu)o+=`<circle class="tw" style="--o:.9;animation-delay:${(r()*4).toFixed(1)}s" cx="${X(u)}" cy="${Y(v)}" r="1.1" fill="#ffd98a"/>`;
 /* neblina que corre por el valle */
 const nb=(v,h,op,d)=>`<g class="brz" style="animation-delay:${d}s"><g class="bruma"><ellipse cx="${X(.52)}" cy="${Y(v)}" rx="${_f(Wi*.42)}" ry="${_f(Hi*h)}" fill="${mez(C.hc,'#ffffff',.6)}" opacity="${op}" filter="url(#${id}b2)"/></g></g>`;
 o+=nb(.5,.045,((P.br||.14)*1.4).toFixed(2),0)+nb(.58,.03,((P.br||.14)*1.1).toFixed(2),-14);
 if(P.lz){o+=[[.628,.612,2.4],[.675,.667,2],[.697,.667,2]].map(([u,v,k],i)=>`<circle class="tw" style="--o:.85;animation-duration:${(2.2+i*.6).toFixed(1)}s" cx="${X(u)}" cy="${Y(v)}" r="${_f(k*3.2)}" fill="#ffc35a" opacity=".8" filter="url(#${id}b)"/>`).join('');
  for(let i=0;i<14;i++){const op=(.5+r()*.5).toFixed(2);o+=`<circle class="lc" style="--o:${op};--dx:${_f((r()-.5)*36)}px;--dy:${_f(-4-r()*12)}px;animation-delay:${(-r()*7).toFixed(1)}s;animation-duration:${(5+r()*4).toFixed(1)}s" cx="${X(.2+r()*.65)}" cy="${Y(.72+r()*.22)}" r="${_f(.9+r()*.7)}" fill="#e8ff9a" opacity="${op}"/>`}}
 if(P.av){const bx=W*(.25+r()*.3),by=H*.22;let a='';for(let i=0;i<6;i++){const x=bx+i*15+(r()-.5)*7,y=by+Math.abs(i-2.5)*4.5+(r()-.5)*3,q=Math.max(.6,1-i*.06);
  a+=`<path class="ala" style="animation-delay:${(-r()*.8).toFixed(2)}s" d="M${_f(x-6*q)} ${_f(y)}Q${_f(x-2.8*q)} ${_f(y-3.6*q)} ${_f(x)} ${_f(y)}Q${_f(x+2.8*q)} ${_f(y-3.6*q)} ${_f(x+6*q)} ${_f(y)}" stroke-width="${_f(1.2*q)}"/>`}
  o+=`<g class="vuelo" style="animation-delay:${(-r()*30).toFixed(1)}s"><g fill="none" stroke="#24363a" stroke-linecap="round" opacity=".55">${a}</g></g>`}
 const im=(ex='')=>`<image href="img/pa-${fr}.webp" x="${_f(x0)}" y="${_f(y0)}" width="${Wi}" height="${Hi}" preserveAspectRatio="xMidYMid slice"${ex}/>`,R=(u1,v1,u2,v2)=>`<rect x="${X(u1)}" y="${Y(v1)}" width="${_f((u2-u1)*Wi)}" height="${_f((v2-v1)*Hi)}"/>`;
 const dia=fr==='manana'||fr==='dia'||fr==='tarde';let viento='';
 /* Sombras de nubes que pasan sobre las lomas: lo más natural de un día de montaña */
 if(dia)viento+=`<g class="sombras" filter="url(#${id}b3)">${[[.0,.74,.3,.07,0],[.0,.9,.36,.08,-34],[.0,.62,.22,.05,-60]].map(([u,v,rw,rh,d])=>`<ellipse class="somb" style="animation-delay:${d}s" cx="${X(u)}" cy="${Y(v)}" rx="${_f(Wi*rw)}" ry="${_f(Hi*rh)}" fill="#0b2416" opacity=".24"/>`).join('')}</g>`;
 /* Velos de nube alta que cruzan despacio */
 if(fr!=='noche')viento+=`<g filter="url(#${id}b3)">${[[.1,.08,.2,.018,0],[.5,.15,.26,.02,-40],[.8,.05,.16,.014,-75]].map(([u,v,rw,rh,d])=>`<ellipse class="velo" style="animation-delay:${d}s" cx="${X(u)}" cy="${Y(v)}" rx="${_f(Wi*rw)}" ry="${_f(Hi*rh)}" fill="#ffffff" opacity="${fr==='ocaso'||fr==='alba'?.22:.3}"/>`).join('')}</g>`;
 /* Humo del fogón de la casa */
 if(fr!=='dia')viento+=`<g transform="translate(${X(.86)} ${Y(.585)})" filter="url(#${id}b)">${[0,1,2].map(k=>`<circle class="humo" style="animation-delay:${-k*2.6}s" cx="0" cy="0" r="3.2" fill="${fr==='noche'?'#9fb0c8':'#f2efe8'}" opacity=".55"/>`).join('')}</g>`;
 if(fr==='manana'||fr==='dia'||fr==='tarde')for(const[c,u,v,d] of [['#f4c542',.4,.8,0],['#f08a3c',.62,.86,-7]])viento+=`<g transform="translate(${X(u)} ${Y(v)})"><g class="mari" style="animation-delay:${d}s"><g class="alm" style="animation-delay:${d/9}s"><path transform="scale(1.9)" d="M0 0c-3-4-7-3-6 0s4 2 6 0zM0 0c3-4 7-3 6 0s-4 2-6 0z" fill="${c}" stroke="#4a2a10" stroke-width=".4"/></g></g></g>`;
 return `<svg class="scene" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${C.s.map((c,i)=>`<stop offset="${[0,.42,.78,1][i]}" stop-color="${c}"/>`).join('')}</linearGradient><radialGradient id="${id}h" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${C.hc}" stop-opacity=".55"/><stop offset=".4" stop-color="${C.hc}" stop-opacity=".18"/><stop offset="1" stop-color="${C.hc}" stop-opacity="0"/></radialGradient><linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><radialGradient id="${id}lu" cx=".4" cy=".36" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e8eefb"/><stop offset="1" stop-color="#b9c6e0"/></radialGradient><radialGradient id="${id}sr">${P.sol?`<stop offset="0" stop-color="#fff3c8" stop-opacity=".55"/><stop offset=".35" stop-color="#ffe3a0" stop-opacity=".18"/><stop offset="1" stop-color="#ffe3a0" stop-opacity="0"/>`:''}</radialGradient><filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter><filter id="${id}b3" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="14"/></filter><filter id="${id}b2" x="-10%" y="-200%" width="120%" height="500%"><feGaussianBlur stdDeviation="6"/></filter></defs><rect width="${W}" height="${H}" fill="url(#${id})"/><g><image href="img/pa-${fr}.webp" x="${_f(x0)}" y="${_f(y0)}" width="${Wi}" height="${Hi}" preserveAspectRatio="xMidYMid slice"/>${viento}${o}</g>${e?`<g transform="translate(${W/2+150} ${_f(H*.07)}) scale(${H>=300?3.4:3.1})" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#0d2a22" stroke-width="2.4" opacity=".45">${EMB[e]}</g><g stroke="#f8eed6" stroke-width="1.15" opacity=".95">${EMB[e]}</g></g>`:''}</svg>`}
function sceneDibujo(seed,H=150,e=''){const r=rng(seed*7919+13),W=640,id='g'+(++SID),n=new Date(),
 C=CIELO[scene.franja||banda(n.getHours()+n.getMinutes()/60)],noc=C.astro==='luna',
 sx=Math.max(96,Math.min(W-96,120+r()*400)),sy=H*C.sy,R=H*.15,bl=Math.max(.8,H*.006),tow=sx<W/2?-1:1,hor=C.s[3],
 lit=(c,t)=>mez(c,C.hc,t),dk=(c,t)=>mez(c,'#050a0e',t);
 /* Cielo nocturno: vía láctea con su franja oscura y estrellas que se agrupan en ella */
 let via='';if(noc)via=`<g transform="rotate(-24 ${W/2} ${_f(H*.22)})" filter="url(#${id}b2)"><ellipse cx="${W/2}" cy="${_f(H*.22)}" rx="${W*.62}" ry="${_f(H*.075)}" fill="#c7d6ff" opacity=".15"/><ellipse cx="${W*.46}" cy="${_f(H*.215)}" rx="${W*.34}" ry="${_f(H*.028)}" fill="#e9eeff" opacity=".14"/><ellipse cx="${W*.56}" cy="${_f(H*.228)}" rx="${W*.22}" ry="${_f(H*.011)}" fill="#050b16" opacity=".4"/></g>`;
 let stars='';if(C.es>0){const N=noc?96:30;for(let i=0;i<N;i++){let x=r()*W,y=r()*H*.56;if(noc&&r()<.42)y=H*.22-(x-W/2)*.445+(r()+r()-1)*H*.07;if(y<0||y>H*.58)continue;
  const o=(.18+r()*.8)*C.es,rr=.35+r()*r()*1.6;stars+=`<circle class="tw" style="--o:${o.toFixed(2)};animation-delay:${(r()*7).toFixed(2)}s;animation-duration:${(3.5+r()*4).toFixed(1)}s" cx="${_f(x)}" cy="${_f(y)}" r="${rr.toFixed(1)}" fill="${r()<.15?'#ffe9c4':'#f4f7ff'}" opacity="${o.toFixed(2)}"/>`}}
 let fug='';for(let i=0;i<C.fug;i++){const fx=W*(.18+i*.38+r()*.14),fy=H*(.05+r()*.18);
  fug+=`<g transform="translate(${_f(fx)} ${_f(fy)})"><g class="fug" style="animation-delay:${i*6.5+2}s"><path d="M0 0l40 14" stroke="url(#${id}f)" stroke-width="1.6" stroke-linecap="round"/><circle cx="40" cy="14" r="1.4" fill="#fff"/></g></g>`}
 /* Haces de luz que bajan desde el sol */
 let rays='';if(C.ry>0)for(let i=0;i<8;i++){const a=Math.PI*(.2+i*.085+r()*.03),w=.03+r()*.04,L=H*1.7;
  rays+=`<path class="rayo" style="animation-delay:${(-r()*8).toFixed(1)}s" d="M${_f(sx)} ${_f(sy)}L${_f(sx+L*Math.cos(a-w))} ${_f(sy+L*Math.sin(a-w))}L${_f(sx+L*Math.cos(a+w))} ${_f(sy+L*Math.sin(a+w))}Z"/>`}
 const astro=noc?luna(sx,sy,R*.85,id):`<circle cx="${_f(sx)}" cy="${_f(sy)}" r="${_f(R*1.3)}" fill="${C.c}" opacity=".3" filter="url(#${id}b2)"/><circle cx="${_f(sx)}" cy="${_f(sy)}" r="${_f(R)}" fill="url(#${id}so)"/>`;
 /* Nubes: cirros altos, cúmulos y nubes bajas que se apoyan en la cordillera */
 const lejos=x=>Math.abs(x-sx)<H*.7?(x<sx?sx-H*.7:sx+H*.7):x;
 let cir='';if(C.nu>.3)for(let i=0;i<4;i++){const x=r()*W,y=H*(.05+r()*.15),w=W*(.1+r()*.16);cir+=`<ellipse cx="${_f(x)}" cy="${_f(y)}" rx="${_f(w)}" ry="${_f(H*(.006+r()*.008))}" fill="${C.nc}" opacity="${(C.nu*(.25+r()*.2)).toFixed(2)}" transform="rotate(${_f(-2-r()*4)} ${_f(x)} ${_f(y)})"/>`}
 let cl='';for(let i=0;i<3;i++)cl+=nube4(r,lejos(W*(.08+i*.34+r()*.2)),H*(.13+r()*.15),H*(.42+r()*.38),C,C.nu*(.75+r()*.25),tow);
 let cl2='';for(let i=0;i<3;i++)cl2+=nube4(r,lejos(W*(.1+i*.33+r()*.15)),H*(.37+r()*.07),H*(.22+r()*.2),C,Math.min(1,C.nu*.95),tow);
 /* Cordilleras: el nevado al fondo, dos filas de montaña con caras al sol y en sombra */
 const vx=sx<W/2?W*(.64+r()*.12):W*(.24+r()*.12),vy=H*.235,cw=H*.02,vs=(H*.25)/Math.pow(W*.15,1.12);
 const P0=fract(r,H*.475,H*.09,W,8,6,.56).map(([x,y])=>{const d=Math.abs(x-vx),c=(d<cw?vy+d*.1:vy+cw*.1+Math.pow(d-cw,1.12)*vs)+Math.sin(x*.9)*.45+Math.sin(x*2.3)*.3;return[x,Math.min(y,c)]}),
  P1=fract(r,H*.565,H*.15,W,7,6,.5),P2=fract(r,H*.675,H*.09,W,9,6,.48),Z=fract(r,vy+H*.07,H*.018,W,22,3,.62);
 const cord=(P,k,dS,rim)=>`<path d="${relleno(P,H)}" fill="url(#${id}d${k})"/><g clip-path="url(#${id}k${k})"><path d="${relleno(mover(P,tow*dS,H*.01),H)}" fill="url(#${id}r${k})"/><path d="${relleno(mover(P,tow*dS*.5,H*.05),H)}" fill="url(#${id}r${k})" opacity=".55"/>${k===0?`<path d="M-20 -5L${W+20} -5L${linea(Z.slice().reverse()).slice(1)}Z" fill="url(#${id}nv)"/>`:''}</g><path d="${linea(P)}" fill="none" stroke="${C.hc}" stroke-width=".8" stroke-linejoin="round" opacity="${rim}"/>`;
 const rim=noc?.1:.3,niebla=(y,h,o,d)=>`<g class="brz" style="animation-delay:${d}s"><g class="bruma"><rect x="-40" y="${_f(y)}" width="${W+80}" height="${_f(h)}" fill="${mez(C.hc,'#ffffff',.55)}" opacity="${o.toFixed(2)}" filter="url(#${id}b2)"/></g></g>`;
 /* Lomas cafeteras, capilla, árboles de sombrío y primer plano */
 const L3=loma(r,H*.755,H*.03,70,W,H),L4=loma(r,H*.87,H*.026,95,W,H),L5=loma(r,H*.99,H*.022,120,W,H);
 const b3=dk(mez('#3d6a40',C.r[3],.45),C.am*.75),b4=dk(mez('#2c5a32',C.p[0],.35),C.am*.75),fg=C.p[1],fgl=lit(C.p[0],.1),
  cpx=sx<W/2?W*.6:W*.4,cpy=L4.y(cpx)+H*.012;
 let arb3='';for(let i=0;i<6;i++){const x=W*(.04+i*.17+r()*.09);if(Math.abs(x-cpx)<H*.12||r()<.25)continue;arb3+=arbol(x,L3.y(x)+H*.012,H*(.035+r()*.02),dk(mez(C.r[3],C.p[0],.6),.12),lit(C.r[3],.2),tow)}
 let arb4='';for(let i=0;i<4;i++){const x=W*(.12+i*.24+r()*.08);if(Math.abs(x-cpx)<H*.2)continue;arb4+=arbol(x,L4.y(x)+H*.02,H*(.06+r()*.03),dk(C.p[0],.1),lit(C.p[0],.16),tow)}
 let fr='';const fx=[W*(.2+r()*.08),W*(.74+r()*.08)];fr+=arbol(fx[0],L5.y(fx[0])+2,H*(.1+r()*.03),fg,fgl,tow)+arbol(fx[0]+H*.13,L5.y(fx[0]+H*.13)+2,H*(.065+r()*.02),fg,fgl,tow)+arbol(fx[1],L5.y(fx[1])+2,H*(.14+r()*.04),fg,fgl,tow);
 let pasto='';for(let x=-4;x<W+4;x+=3+r()*5){const y=L5.y(x)+1,h=H*(.012+r()*.02);pasto+=`M${_f(x)} ${_f(y)}q${_f(h*.2)} ${_f(-h*.6)} ${_f(h*.5)} ${_f(-h)}`}
 let luci='';if(C.luc>0)for(let i=0;i<12;i++){const x=r()*W,L=r()<.5?L3:L4;luci+=`<circle class="tw" style="--o:${(.6*C.luc).toFixed(2)};animation-delay:${(r()*4).toFixed(2)}s" cx="${_f(x)}" cy="${_f(L.y(x)+H*(.02+r()*.06))}" r="1.2" fill="#ffe2a0" opacity="${(.6*C.luc).toFixed(2)}"/>`}
 let lc='';if(C.luc>=.6)for(let i=0;i<16;i++){const o=(.5+r()*.5).toFixed(2);lc+=`<circle class="lc" style="--o:${o};--dx:${_f((r()-.5)*36)}px;--dy:${_f(-4-r()*12)}px;animation-delay:${(-r()*7).toFixed(1)}s;animation-duration:${(5+r()*4).toFixed(1)}s" cx="${_f(W*(.15+r()*.7))}" cy="${_f(H*(.82+r()*.14))}" r="${_f(.9+r()*.7)}" fill="#e8ff9a" opacity="${o}"/>`}
 /* Bandada que cruza el cielo batiendo las alas */
 const bx=W*(.3+r()*.3),by=H*(.16+r()*.12),ac=noc||C.am>.3?'#0c1a22':'#1e3338';let aves='';
 for(let i=0;i<C.av*2;i++){const x=bx+i*15+(r()-.5)*7,y=by+Math.abs(i-C.av+.5)*4.5+(r()-.5)*3,s=Math.max(.55,1.05-i*.06);
  aves+=`<path class="ala" style="animation-delay:${(-r()*.8).toFixed(2)}s" d="M${_f(x-6*s)} ${_f(y)}Q${_f(x-2.8*s)} ${_f(y-3.6*s)} ${_f(x)} ${_f(y)}Q${_f(x+2.8*s)} ${_f(y-3.6*s)} ${_f(x+6*s)} ${_f(y)}" stroke-width="${_f(1.25*s)}"/>`}
 const lg=(k,a,b)=>`<linearGradient id="${id}${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`,
  hz=mez(C.s[1],hor,.55),c0=mez(C.r[0],hz,.5),c1=mez(C.r[1],hz,.26),c2=mez(C.r[2],hor,.1),nvl=C.nieve,nvs=mez(C.nieve,'#5d6f99',.45),
  op=(c,o)=>`stop-color="${c}" stop-opacity="${o}"`;
 const defs=`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${C.s.map((c,i)=>`<stop offset="${[0,.42,.78,1][i]}" stop-color="${c}"/>`).join('')}</linearGradient>`+
  `<radialGradient id="${id}h" cx=".5" cy=".5" r=".5"><stop offset="0" ${op(C.hc,C.ho)}/><stop offset=".4" ${op(C.hc,(C.ho*.35).toFixed(2))}/><stop offset="1" ${op(C.hc,0)}/></radialGradient>`+
  `<radialGradient id="${id}hz" cx=".5" cy=".5" r=".5"><stop offset="0" ${op(C.hc,(C.ho*.75).toFixed(2))}/><stop offset="1" ${op(C.hc,0)}/></radialGradient>`+
  `<radialGradient id="${id}ry" gradientUnits="userSpaceOnUse" cx="${_f(sx)}" cy="${_f(sy)}" r="${_f(H*1.6)}"><stop offset="0" ${op(C.c,.5)}/><stop offset=".45" ${op(C.c,.14)}/><stop offset="1" ${op(C.c,0)}/></radialGradient>`+
  `<radialGradient id="${id}so" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="#fffef6"/><stop offset=".5" stop-color="${mez(C.c,'#ffffff',.5)}"/><stop offset="1" stop-color="${C.c}"/></radialGradient>`+
  `<radialGradient id="${id}lu" cx=".4" cy=".36" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e3eaf9"/><stop offset="1" stop-color="#aebcd9"/></radialGradient>`+
  `<linearGradient id="${id}nv" gradientUnits="userSpaceOnUse" x1="${_f(vx-H*.3)}" y1="0" x2="${_f(vx+H*.3)}" y2="0"><stop offset="0" stop-color="${tow<0?nvl:nvs}"/><stop offset=".4" stop-color="${tow<0?nvl:nvs}"/><stop offset=".6" stop-color="${tow<0?nvs:nvl}"/><stop offset="1" stop-color="${tow<0?nvs:nvl}"/></linearGradient>`+
  `<radialGradient id="${id}vg" cx=".5" cy=".42" r=".78"><stop offset=".62" ${op('#000',0)}/><stop offset="1" ${op('#000',.2)}/></radialGradient>`+
  `<linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>`+
  lg('r0',c0,mez(c0,hz,.4))+lg('d0',mez(c0,'#33466a',.22),mez(c0,hz,.3))+
  lg('r1',c1,dk(C.r[1],.14))+lg('d1',mez(c1,'#0a1422',.28),dk(C.r[1],.32))+
  lg('r2',c2,dk(C.r[2],.2))+lg('d2',mez(c2,'#0a1422',.3),dk(C.r[2],.36))+
  lg('r3',mez(C.r[3],hor,.06),dk(C.r[3],.3))+lg('r4',mez(C.r[3],C.p[0],.45),dk(C.p[0],.3))+lg('r5',C.p[0],C.p[1])+
  `<filter id="${id}b" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="${_f(bl)}"/></filter><filter id="${id}b2" x="-10%" y="-200%" width="120%" height="500%"><feGaussianBlur stdDeviation="${_f(bl*3)}"/></filter>`+
  [P0,P1,P2].map((P,k)=>`<clipPath id="${id}k${k}"><path d="${relleno(P,H)}"/></clipPath>`).join('');
 return `<svg class="scene" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${defs}</defs><rect width="${W}" height="${H}" fill="url(#${id})"/>${via}${stars}${fug}`+
  `<ellipse cx="${_f(sx)}" cy="${_f(H*.6)}" rx="${W*.75}" ry="${_f(H*.3)}" fill="url(#${id}hz)"/><circle class="halo" style="transform-origin:${_f(sx)}px ${_f(sy)}px" cx="${_f(sx)}" cy="${_f(sy)}" r="${_f(H*.55)}" fill="url(#${id}h)"/>`+
  `${rays?`<g fill="url(#${id}ry)" opacity="${(C.ry*.7).toFixed(2)}" filter="url(#${id}b2)">${rays}</g>`:''}${astro}`+
  `<g class="cir" filter="url(#${id}b)">${cir}</g><g class="nubes" filter="url(#${id}b)">${cl}</g>`+
  cord(P0,0,H*.03,rim*.6)+`<g class="nubes2" filter="url(#${id}b)">${cl2}</g>`+niebla(H*.53,H*.07,C.br,0)+
  cord(P1,1,H*.085,rim)+niebla(H*.64,H*.07,C.br*1.2,-9)+cord(P2,2,H*.07,rim*.8)+niebla(H*.73,H*.06,C.br*1.35,-17)+
  `<path d="${L3.d}" fill="url(#${id}r3)"/>${cafe(r,L3,H*.03,3,H*.022,H*.009,W,b3,lit(b3,.25),false)}${arb3}`+
  `<path d="${L4.d}" fill="url(#${id}r4)"/>${capilla3(cpx,cpy,H*.0125,C,-tow,id)}${cafe(r,L4,H*.028,4,H*.03,H*.016,W,b4,lit(b4,.28),!noc&&C.am<.3)}${arb4}${luci}`+
  niebla(H*.84,H*.05,C.br*.9,-25)+`<path d="${L5.d}" fill="url(#${id}r5)"/><path d="${pasto}" stroke="${fg}" stroke-width="1.1" fill="none" stroke-linecap="round"/>${fr}${lc}`+
  `<g class="vuelo" style="animation-delay:${(-r()*30).toFixed(1)}s"><g fill="none" stroke="${ac}" stroke-linecap="round" opacity=".6">${aves}</g></g>`+
  `<rect width="${W}" height="${H}" fill="url(#${id}vg)"/>`+
  `${e?`<g transform="translate(${W/2+96} ${H*.08}) scale(3.1)" fill="none" stroke="#f3e3bd" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" opacity=".92">${EMB[e]}</g>`:''}</svg>`}
/* --- Iconografía original de santos --- */
const SIM={cruz:'<path d="M12 3v18M6 9h12"/>',corazon:'<path d="M12 20s-7-4.5-7-10a3.9 3.9 0 0 1 7-2.4A3.9 3.9 0 0 1 19 10c0 5.5-7 10-7 10z"/>',pan:'<ellipse cx="12" cy="13" rx="8" ry="5.5"/><path d="M8 11.5c1-1 2.5-1 3.5 0M14 11.2c.8-.8 2-.8 2.8 0"/>',cadena:'<path d="M8.5 11.5a3 3 0 0 1 0-4.2l1.4-1.4a3 3 0 0 1 4.2 4.2M9 13l-1.6 1.6a3 3 0 0 0 4.2 4.2l1.4-1.4"/><path d="M18 6l3-3M20 11h3"/>',aves:'<path d="M3 11q3-3 6 0M11 8q3-3 6 0M8 16q2.5-2.5 5 0"/>',rosa:'<circle cx="12" cy="9" r="4"/><path d="M12 13v8M12 17c-2.5 0-4-1.5-4-3.5M12 18.5c2.2 0 3.6-1.3 3.6-3"/>',libro:'<path d="M12 6c-2-1.6-4.6-2-8-2v13c3.4 0 6 .4 8 2 2-1.6 4.6-2 8-2V4c-3.4 0-6 .4-8 2zM12 6v13"/>',llama:'<path d="M12 21c3.3 0 5.5-2.2 5.5-5 0-4-4-5.5-3-9.5-3 1-5 4-5 6.5 0-1-1-2-1.5-2.5-.9 1.2-1.5 3-1.5 5.5 0 2.8 2.2 5 5.5 5z"/>',agua:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',manos:'<path d="M7 13V6.5a1.3 1.3 0 0 1 2.6 0V12M9.6 12V5a1.3 1.3 0 0 1 2.6 0v7M12.2 12V6a1.3 1.3 0 0 1 2.6 0v7M14.8 12V8a1.3 1.3 0 0 1 2.6 0v7c0 3.5-2.2 6-5.6 6S7 18.5 7 15"/>',estrella:'<path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6L12 16.8 6.7 19.6l1.1-6L3.4 9.4l6-.8z"/>',herramienta:'<path d="M14 7a3.5 3.5 0 0 1 4.8-3.3l-2.4 2.4 1.5 1.5 2.4-2.4A3.5 3.5 0 0 1 17 10a3.5 3.5 0 0 1-1.3-.2L7 18.5a2 2 0 0 1-2.8-2.8l8.7-8.7A3.5 3.5 0 0 1 14 7z"/>',baculo:'<path d="M11 21V9a4 4 0 1 1 8 0"/>',caliz:'<path d="M7 4h10l-1 5a4 4 0 0 1-8 0zM12 13v6M8 20h8"/>',pluma:'<path d="M20 4C10 5 6 10 5 19l3-3c7-1 10-5 12-12zM5 19l6-6"/>',lirio:'<path d="M12 21V9M12 9c-2-4-5-4-6-6 3 0 5 2 6 4 1-2 3-4 6-4-1 2-4 2-6 6zM8 21h8"/>',llave:'<circle cx="8" cy="9" r="4"/><path d="M11 11l8 8M16 16l2-2M19 19l2-2"/>',montana:'<path d="M3 19l6-10 4 6 2-3 6 7z"/>',casa:'<path d="M3 11l9-7 9 7M5 10v10h14V10"/>',barco:'<path d="M3 16h18l-3 5H6zM12 16V4l7 8h-7"/>',corona:'<path d="M4 18h16l1-9-5 3-4-6-4 6-5-3z"/>',vela:'<path d="M9 21h6V9H9zM12 9V6M12 3c1.5 1.5 1.5 3 0 3s-1.5-1.5 0-3z"/>',nota:'<circle cx="8" cy="18" r="3"/><path d="M11 18V5l9-2v12"/><circle cx="17" cy="15" r="3"/>',concha:'<path d="M12 20C6 20 2 15 2 10a10 10 0 0 1 20 0c0 5-4 10-10 10zM12 20V4M12 20L6 6M12 20l6-14"/>',pantalla:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',escoba:'<path d="M12 3v10M7 21l1-7h8l1 7zM7 17h10"/>',capa:'<path d="M12 3l5 3v15H7V6zM12 3v18"/>',copa:'<path d="M7 4h10l-1 5a4 4 0 0 1-8 0zM12 13v6M8 20h8"/>',aurora:'<circle cx="12" cy="14" r="5"/><path d="M12 3v3M3 14h3M18 14h3M5.6 7.6l2 2M16.4 9.6l2-2"/>'};
const SMAP={fuego:'llama',confesion:'manos',custodia:'aurora',boca:'pluma',tilma:'rosa',noche:'estrella',piedra:'corona',castillo:'casa',rosario:'corona'};
const sim=k=>SIM[SMAP[k]||k]||SIM.cruz;
/* Figura iconográfica: cada tipo de santo con su propia caracterización */
const TOCADO={
 obispo:(id)=>`<path d="M60 30c-7 0-10 5-10 9 0 3 1 5 2 7h16c1-2 2-4 2-7 0-4-3-9-10-9z" fill="url(#${id}g)"/>
  <path d="M50 46h20l-2 4H52z" fill="url(#${id}g)" opacity=".9"/>
  <path d="M60 30v16" stroke="#8a6a2e" stroke-width=".8" opacity=".6"/>`,
 papa:(id)=>`<path d="M52 44c0-9 3-16 8-16s8 7 8 16z" fill="url(#${id}g)"/>
  <path d="M52 44h16M53.5 38h13M55 32h10" stroke="#8a6a2e" stroke-width=".9" fill="none" opacity=".7"/>
  <circle cx="60" cy="27" r="1.8" fill="url(#${id}g)"/>`,
 fraile:(id)=>`<path d="M60 35c-9 0-14 6-14 14 0 4 1 7 3 10l-7 3c-4-6-5-15-3-22 3-9 11-14 21-14s18 5 21 14c2 7 1 16-3 22l-7-3c2-3 3-6 3-10 0-8-5-14-14-14z" fill="#5a4326"/>`,
 monje:(id)=>`<path d="M60 34c-10 0-16 7-16 16 0 4 1 8 3 11l-8 3c-4-7-5-17-2-25 3-9 12-15 23-15s20 6 23 15c3 8 2 18-2 25l-8-3c2-3 3-7 3-11 0-9-6-16-16-16z" fill="#3a3a3a"/>`,
 religiosa:(id)=>`<path d="M60 33c-11 0-18 8-18 18 0 5 1 9 4 13l-9 3c-4-8-5-19-2-28 4-10 13-16 25-16s21 6 25 16c3 9 2 20-2 28l-9-3c3-4 4-8 4-13 0-10-7-18-18-18z" fill="#2c2c33"/>
  <path d="M47 50c0-8 5-13 13-13s13 5 13 13" fill="none" stroke="#f4efe2" stroke-width="3.2"/>`,
 maria:(id)=>`<path d="M60 32c-11 0-18 8-18 18 0 6 2 11 5 15l-10 4c-5-8-6-21-2-30 4-11 14-17 25-17s21 6 25 17c4 9 3 22-2 30l-10-4c3-4 5-9 5-15 0-10-7-18-18-18z" fill="#3f5fa0"/>
  <path d="M46 52c0-9 6-15 14-15s14 6 14 15" fill="none" stroke="#f4efe2" stroke-width="3"/>
  <g stroke="url(#${id}g)" stroke-width="1" fill="none">${[0,1,2,3,4,5,6].map(i=>`<circle cx="${(38+i*7.3).toFixed(1)}" cy="${(30+Math.abs(3-i)*1.6).toFixed(1)}" r="1.5"/>`).join('')}</g>`,
 sacerdote:(id)=>`<path d="M60 36c-9 0-14 6-14 14 0 4 1 7 3 10l-6 2c-3-5-4-13-2-19 3-8 10-13 19-13s16 5 19 13c2 6 1 14-2 19l-6-2c2-3 3-6 3-10 0-8-5-14-14-14z" fill="#1c1c1f"/>`,
 obrero:(id)=>`<path d="M60 36c-8 0-13 5-13 12 0 3 .5 6 2 9l-6 2c-3-5-4-12-2-18 3-7 10-12 19-12s16 5 19 12c2 6 1 13-2 18l-6-2c1.5-3 2-6 2-9 0-7-5-12-13-12z" fill="#6b5436"/>
  <path d="M43 50h34" stroke="#8a6a3e" stroke-width="2.6" stroke-linecap="round"/>`,
 campesino:(id)=>`<path d="M60 36c-8 0-13 5-13 12 0 3 .5 6 2 9l-6 2c-3-5-4-12-2-18 3-7 10-12 19-12s16 5 19 12c2 6 1 13-2 18l-6-2c1.5-3 2-6 2-9 0-7-5-12-13-12z" fill="#4a3a22"/>
  <path d="M38 52q22 7 44 0" stroke="#b79553" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
 joven:(id)=>`<path d="M60 36c-9 0-14 6-14 13 0 3 .5 6 2 8l-5 2c-3-5-4-11-2-17 3-8 10-12 19-12s16 4 19 12c2 6 1 12-2 17l-5-2c1.5-2 2-5 2-8 0-7-5-13-14-13z" fill="#3a2d22"/>`,
 mujer:(id)=>`<path d="M60 34c-11 0-17 7-17 16 0 4 1 8 3 11l-7 24h8l5-21c3 2 6 3 8 3s5-1 8-3l5 21h8l-7-24c2-3 3-7 3-11 0-9-6-16-17-16z" fill="#6b4a3a"/>`,
 apostol:(id)=>`<path d="M60 35c-10 0-15 7-15 15 0 4 1 8 3 11l-6 3c-4-6-5-15-3-22 3-9 11-14 21-14s18 5 21 14c2 7 1 16-3 22l-6-3c2-3 3-7 3-11 0-8-5-15-15-15z" fill="#4a4037"/>`,
 diacono:(id)=>`<path d="M60 36c-9 0-14 6-14 14 0 4 1 7 3 10l-6 2c-3-5-4-13-2-19 3-8 10-13 19-13s16 5 19 13c2 6 1 14-2 19l-6-2c2-3 3-6 3-10 0-8-5-14-14-14z" fill="#2a2a2e"/>`,
 multitud:(id)=>`<path d="M60 36c-9 0-14 6-14 14 0 4 1 7 3 10l-6 2c-3-5-4-13-2-19 3-8 10-13 19-13s16 5 19 13c2 6 1 14-2 19l-6-2c2-3 3-6 3-10 0-8-5-14-14-14z" fill="#4a4a52"/>`
};
const VEST={obispo:['#2f6f55','#1d4a39'],papa:['#e8dcc0','#c9b78f'],fraile:['#6b5436','#4a3a22'],
 monje:['#3a3a3a','#242424'],religiosa:['#3a3a44','#23232b'],maria:['#3f5fa0','#28406f'],
 sacerdote:['#2a2a2e','#17171a'],obrero:['#7a5c3a','#523d26'],campesino:['#8a6a44','#5c472d'],
 joven:['#3f6ea8','#28496f'],mujer:['#8a4a5e','#5c303d'],apostol:['#9a6b3a','#6b4826'],
 diacono:['#b63a30','#7d2620'],multitud:['#4a6b7d','#2f4552']};

function santoArt(s,cls=''){const id='sa'+(++SID),c=s[6],V=SVIDA[s[2]]||{},t=V.t||'joven';
 const vv=VEST[t]||VEST.joven;
 let ray='';for(let i=0;i<28;i++){const a=i*Math.PI/14,l=i%2?25.5:30;
  ray+=`<line x1="${(60+21.5*Math.cos(a)).toFixed(1)}" y1="${(50+21.5*Math.sin(a)).toFixed(1)}" x2="${(60+l*Math.cos(a)).toFixed(1)}" y2="${(50+l*Math.sin(a)).toFixed(1)}"/>`}
 let est='';for(let i=0;i<9;i++){const x=12+i*12.2,y=17+((i*41)%20);est+=`<circle cx="${x}" cy="${y}" r="${i%3?.8:1.3}"/>`}
 const multi=t==='multitud';
 return `<svg class="santoart ${cls}" viewBox="0 0 120 152" aria-hidden="true"><defs>
 <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#061b16"/><stop offset=".5" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="#05140f"/></linearGradient>
 <linearGradient id="${id}v" x1=".2" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="${vv[0]}"/><stop offset="1" stop-color="${vv[1]}"/></linearGradient>
 <linearGradient id="${id}k" x1=".1" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#0a211b"/></linearGradient>
 <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffeec2"/><stop offset=".5" stop-color="#e7c078"/><stop offset="1" stop-color="#b98f45"/></linearGradient>
 <radialGradient id="${id}h"><stop offset="0" stop-color="#ffeec2" stop-opacity=".9"/><stop offset=".55" stop-color="#f6d690" stop-opacity=".28"/><stop offset="1" stop-color="#f6d690" stop-opacity="0"/></radialGradient>
 <clipPath id="${id}c"><path d="M7 152V57a53 53 0 0 1 106 0v95z"/></clipPath></defs>
 <path d="M7 152V57a53 53 0 0 1 106 0v95z" fill="url(#${id})"/>
 <g clip-path="url(#${id}c)">
  <g fill="#f3e3bd" opacity=".24">${est}</g>
  <circle cx="60" cy="50" r="33" fill="url(#${id}h)"/>
  <g class="rays" style="transform-origin:60px 50px" stroke="url(#${id}g)" stroke-width=".85" stroke-linecap="round" opacity=".45">${ray}</g>
  ${multi?`<g opacity=".5">
   <path d="M30 152V98c0-7 4-11 10-11s10 4 10 11v54z" fill="${vv[1]}"/><circle cx="40" cy="88" r="7" fill="#d9c6a8"/>
   <path d="M70 152V98c0-7 4-11 10-11s10 4 10 11v54z" fill="${vv[1]}"/><circle cx="80" cy="88" r="7" fill="#d9c6a8"/></g>`:''}
  <circle cx="60" cy="50" r="20" fill="none" stroke="url(#${id}g)" stroke-width="3"/>
  <circle cx="60" cy="50" r="23.5" fill="none" stroke="#f3e3bd" stroke-width=".55" opacity=".38"/>
  <path d="M60 66c-12 0-20 6-23 15-4 12-6 44-7 71h60c-1-27-3-59-7-71-3-9-11-15-23-15z" fill="url(#${id}v)"/>
  <path d="M60 66c-12 0-20 6-23 15-4 12-6 44-7 71h60c-1-27-3-59-7-71-3-9-11-15-23-15z" fill="none" stroke="#f3e3bd" stroke-width=".6" opacity=".2"/>
  <path d="M60 66c-6 0-10 4-11 10l-4 76h30l-4-76c-1-6-5-10-11-10z" fill="url(#${id}k)" opacity=".55"/>
  <path d="M48 84c-3 12-4 30-4 48M72 84c3 12 4 30 4 48M60 80v72" stroke="#06201a" stroke-width=".85" fill="none" opacity=".28"/>
  <path d="M39 86c-3 8-4 18-3 26 .3 3 3 4 5 2l5-5c2-2 1-5-1-6-2-2-3-6-2-10z" fill="url(#${id}v)" stroke="#06201a" stroke-width=".5" stroke-opacity=".25"/>
  <path d="M81 86c3 8 4 18 3 26-.3 3-3 4-5 2l-5-5c-2-2-1-5 1-6 2-2 3-6 2-10z" fill="url(#${id}v)" stroke="#06201a" stroke-width=".5" stroke-opacity=".25"/>
  <path d="M60 71q-7 3-7 9l1 6h12l1-6q0-6-7-9z" fill="#f4efe2" opacity=".22"/>
  <ellipse cx="60" cy="51" rx="10.2" ry="12.4" fill="#e3cfb4"/>
  <ellipse cx="60" cy="51" rx="10.2" ry="12.4" fill="none" stroke="#9c7f5e" stroke-width=".5" opacity=".5"/>
  <path d="M55.6 49.5q1.9-1.6 3.8 0M60.6 49.5q1.9-1.6 3.8 0" stroke="#6b513a" stroke-width=".9" fill="none" stroke-linecap="round" opacity=".75"/>
  <path d="M60 52.5v3.5" stroke="#9c7f5e" stroke-width=".7" opacity=".5"/>
  <path d="M57.4 58.6q2.6 1.6 5.2 0" stroke="#8a6a4e" stroke-width=".9" fill="none" stroke-linecap="round" opacity=".65"/>
  ${(TOCADO[t]||TOCADO.joven)(id)}
 </g>
 <path d="M7 152V57a53 53 0 0 1 106 0v95z" fill="none" stroke="url(#${id}g)" stroke-width="1.8" opacity=".8"/>
 <path d="M12 152V58a48 48 0 0 1 96 0v94z" fill="none" stroke="#f3e3bd" stroke-width=".55" opacity=".26"/>
 <circle cx="60" cy="116" r="14.5" fill="#06201a" opacity=".6"/>
 <circle cx="60" cy="116" r="14.5" fill="none" stroke="url(#${id}g)" stroke-width="1.5"/>
 <circle cx="60" cy="116" r="17" fill="none" stroke="#f3e3bd" stroke-width=".5" opacity=".3"/>
 <g transform="translate(48.5 104.5)" fill="none" stroke="#fdf3dc" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity=".97">${sim(s[5])}</g></svg>`}
const diaDelAno=()=>{const d=new Date(),s=new Date(d.getFullYear(),0,0);return Math.floor((d-s)/864e5)};
function santoHoy(){const d=new Date(),m=d.getMonth()+1,dd=d.getDate(),k=m*100+dd;
 const ex=SANTOS.find(s=>s[0]===m&&s[1]===dd);if(ex)return[ex,true];
 let b=null,bd=9999;for(const s of SANTOS){const sk=s[0]*100+s[1];const df=sk>=k?sk-k:sk+1200-k;if(df<bd){bd=df;b=s}}return[b,false]}
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
/* Orden litúrgico por fecha. Se indexa aparte para no mover SANTOS: los
   identificadores santo-N ya están guardados en lo que la gente leyó. */
/* Retratos ilustrados disponibles, por nombre del santo. */
const SANTOIMG={'San Antonio Abad':'01','San Francisco de Sales':'02','Santo Tomás de Aquino':'03','San Juan Bosco':'04','Santa Josefina Bakhita':'05','Nuestra Señora de Lourdes':'06','San Juan de Dios':'07','San José':'08','Santo Toribio de Mogrovejo':'09','San Óscar Romero':'10','Santa Catalina de Siena':'11','San José Obrero':'12','San Felipe Neri':'13','San Antonio de Padua':'14','San Luis Gonzaga':'15','San Pedro y San Pablo':'16','San Pier Giorgio Frassati':'17','San Benito':'18','Nuestra Señora del Carmen':'19','Santa María Magdalena':'20','Santiago Apóstol':'21','San Juan María Vianney':'22','Santa Clara de Asís':'23','San Maximiliano Kolbe':'24','Inmaculada Concepción':'25','San Juan Diego':'26','Nuestra Señora de Guadalupe':'27','Santa Lucía':'28','San Juan de la Cruz':'29','San Esteban':'30','San Juan':'31','Los Santos Inocentes':'32','San Martín de Porres':'33','San Carlos Borromeo':'34','San Francisco Javier':'35','San Ambrosio':'36','San Basilio y San Gregorio Nacianceno':'37','San Andrés':'38','San Blas':'39','San Cirilo y San Metodio':'40','Santas Perpetua y Felicidad':'41','San Marcos':'42','San Matías':'43','San Cristóbal Magallanes y compañeros':'44','Santa Rita de Casia':'45','Santa Mariana de Jesús':'46','Santa Juana de Arco':'47','San Carlos Lwanga y compañeros':'48','San Bernabé':'49','Santo Tomás':'50','Santa Teresa de los Andes':'51','San Joaquín y Santa Ana':'52'};
const SORD=SANTOS.map((s,i)=>i).sort((a,b)=>SANTOS[a][0]-SANTOS[b][0]||SANTOS[a][1]-SANTOS[b][1]||SANTOS[a][2].localeCompare(SANTOS[b][2],'es'));
const SPOS={};SORD.forEach((idx,p)=>{SPOS[idx]=p});
const palabraHoy=()=>{const e=(typeof EVDIA!=='undefined')&&EVDIA.get(ISO(new Date()));return e?[e[0],e[1],'Evangelio de hoy',e[2]]:PALABRA[diaDelAno()%PALABRA.length]};
const reflexHoy=()=>REFLEX[diaDelAno()%REFLEX.length];
function santoCard(full){const[s,hoy]=santoHoy();
 return `<button class="card santo" data-go="santo-${SANTOS.indexOf(s)}"><div class="sa">${santoArt(s)}</div><div class="sb"><span class="tag">${hoy?'Santo de hoy':'Próxima fiesta · '+s[1]+' de '+MES[s[0]-1]}</span><h3>${esc(s[2])}</h3><div class="meta">${esc(s[3])}</div>${full?`<p>${esc(s[4])}</p>`:''}<span class="lnk">Leer su vida</span></div></button>`}
function ring(p,txt,lab){const R=27,C=2*Math.PI*R,f=Math.max(0,Math.min(1,p||0));
 return `<svg class="ring" viewBox="0 0 72 72" role="img" aria-label="${esc(lab||'')}">
 <defs><linearGradient id="rg${++SID}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="var(--pine)"/><stop offset="1" stop-color="var(--gold)"/></linearGradient></defs>
 <circle cx="36" cy="36" r="${R}" fill="none" stroke="var(--sage)" stroke-width="8"/>
 <circle cx="36" cy="36" r="${R}" fill="none" stroke="url(#rg${SID})" stroke-width="8" stroke-linecap="round"
  stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 36 36)"/>
 <text x="36" y="36" text-anchor="middle" dominant-baseline="central" class="rtx">${esc(txt||'')}</text></svg>`}
function qc(q){const ini=q[1].replace(/^(San|Santa|Santo|Beato|Fray|Concilio)\s+/,'')[0];return `<figure class="quote"><span class="qm">${emb('quote')}</span><blockquote>${esc(q[3])}</blockquote><figcaption><span class="med">${esc(ini)}</span><span><b>${esc(q[1])}</b><br>${esc(q[2])}</span><button class="qsh" data-sharet="${esc('«'+q[3]+'»\n'+q[1]+' · '+q[2])}" aria-label="Compartir esta frase como imagen">Compartir</button></figcaption></figure>`}
const frCap=n=>FR.filter(q=>q[0]===n);
function mapaP(){const N=[[210,62,'f-4-1','Bien común','compass'],[92,262,'f-4-4','Subsidiaridad','people'],[328,262,'f-4-6','Solidaridad','heart']];const V=['Verdad','Libertad','Justicia','Caridad'];
 return `<div class="diag"><svg viewBox="0 0 420 340" role="group" aria-label="Mapa de principios: la persona en el centro, unida al bien común, la subsidiaridad y la solidaridad"><circle cx="210" cy="178" r="152" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 6"/>${V.map((v,i)=>{const a=[-.56,.56,2.58,3.7][i]-Math.PI/2+1.57;return ''}).join('')}<path d="M210 178L210 62M210 178L92 262M210 178L328 262M210 62L92 262L328 262Z" stroke="var(--gold)" stroke-width="2" fill="none" opacity=".55"/>${N.map(n=>`<g class="node" data-go="${n[2]}" tabindex="0" role="button" aria-label="${n[3]}"><circle cx="${n[0]}" cy="${n[1]}" r="44" fill="var(--pine)"/><g transform="translate(${n[0]-10} ${n[1]-27}) scale(.84)" fill="none" stroke="#e7c078" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${EMB[n[4]]}</g><text x="${n[0]}" y="${n[1]+17}" text-anchor="middle" font-size="13.5" font-weight="600" fill="#f3efe1" font-family="Source Sans 3,sans-serif">${n[3]}</text></g>`).join('')}<g class="node" data-go="f-3-0" tabindex="0" role="button" aria-label="Dignidad de la persona"><circle cx="210" cy="182" r="53" fill="var(--gold)"/><g transform="translate(198 145) scale(1)" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${EMB.person}</g><text x="210" y="190" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" font-family="Source Sans 3,sans-serif">Dignidad de</text><text x="210" y="206" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" font-family="Source Sans 3,sans-serif">la persona</text></g></svg><div class="vals">${V.map(v=>`<span>${v}</span>`).join('')}</div><p class="meta" style="text-align:center;margin:6px 0 0">La persona va en el centro. Toca un principio para leerlo.</p></div>`}
function cicloM(){const c=[210,178],R=118,M=METODO,K=['find','scale','people','compass','sun'],P={find:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'};const pt=i=>{const a=-Math.PI/2+i*2*Math.PI/5;return [c[0]+R*Math.cos(a),c[1]+R*Math.sin(a)]};
 return `<div class="diag"><svg viewBox="0 0 420 350" role="img" aria-label="Ciclo: Ver, Juzgar, Actuar, Revisar y Celebrar"><defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--gold)"/></marker></defs>${M.map((_,i)=>{const a=-Math.PI/2+(i+.26)*2*Math.PI/5,b=-Math.PI/2+(i+.74)*2*Math.PI/5,x1=c[0]+R*Math.cos(a),y1=c[1]+R*Math.sin(a),x2=c[0]+R*Math.cos(b),y2=c[1]+R*Math.sin(b);return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="var(--gold)" stroke-width="2.5" marker-end="url(#ah)"/>`}).join('')}${M.map((m,i)=>{const[x,y]=pt(i);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="40" fill="var(--pine)"/><g transform="translate(${(x-10).toFixed(1)} ${(y-25).toFixed(1)}) scale(.84)" fill="none" stroke="#e7c078" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[K[i]]||EMB[K[i]]}</g><text x="${x.toFixed(1)}" y="${(y+18).toFixed(1)}" text-anchor="middle" font-size="14" font-weight="600" fill="#f3efe1" font-family="Source Sans 3,sans-serif">${m[0]}</text>`}).join('')}<g transform="translate(192 150) scale(1.5)" fill="none" stroke="var(--gold)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${EMB.heart}</g><text x="210" y="208" text-anchor="middle" font-size="13" fill="var(--soft)" font-family="Source Sans 3,sans-serif">desde el Evangelio</text></svg></div>`}
R.historia=()=>hdr('Historia')+`<div class="banner">${scene(99,320,'time')}<div class="bt"><div class="eyebrow">Línea del tiempo</div><h1>Historia de la Doctrina Social</h1></div></div><div class="pad fade" style="padding-top:16px"><p class="reader">Desde el clamor de los esclavos en Egipto hasta la inteligencia artificial. Diez etapas para entender de dónde viene lo que hoy creemos y hacemos.</p><div class="eras">${ERAS.map((e,i)=>`<button class="card era" data-go="era-${i}"><span class="eb">${emb(e[2])}</span><span style="flex:1;min-width:0"><span class="tag">${esc(e[1])}</span><h4>${esc(e[0])}</h4><span class="meta">${esc(e[3])}</span></span></button>${i<ERAS.length-1?'<i class="link"></i>':''}`).join('')}</div><button class="btn" style="width:100%;margin-top:16px" data-go="quiz-13">Evaluar lo aprendido</button><div class="sec"><button class="card hb" data-go="diocesis">${scene(88,104,'church')}<span class="hbt"><span class="eyebrow">Capítulo propio</span><h3>Nuestra Diócesis de Caldas</h3><span class="s2">1988 · «Para que tengan vida»</span></span></button></div></div>`;
R.diocesis=()=>hdr('Nuestra Diócesis')+`<div class="banner">${scene(1988,320,'church')}<div class="bt"><div class="eyebrow">Diócesis de Caldas · Antioquia</div><h1>Para que tengan vida</h1></div></div><div class="pad fade" style="padding-top:14px">
 <p class="reader">${esc(DIO.res)}</p>
 <div class="grid2" style="margin:4px 0 2px">${DIO.stats.map(x=>`<div class="stat"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>
 <div class="sec"><h3>Nuestros municipios</h3><div class="vals" style="justify-content:flex-start">${DIO.mun.map(m=>`<span>${m}</span>`).join('')}</div><p class="meta" style="margin-top:8px">${esc(DIO.munx)}</p></div>
 <div class="sec"><h3>Línea del tiempo</h3><div class="rail">${DIO.tl.map(x=>`<div class="ev"><i class="d ${x[2]}"></i><span class="tag">${esc(x[0])}</span><div>${esc(x[1])}</div>${tradIn(x[1])}</div>`).join('')}</div></div>
 <div class="sec"><h3>Nuestros pastores</h3><div class="stack">${DIO.ob.map(o=>`<div class="card"><div class="row" style="align-items:center"><span class="med">${esc(o[1].replace(/^Mons\.\s+/,'')[0])}</span><span class="tag">${esc(o[0])}</span></div><h4 style="margin:6px 0 3px;font:600 17px var(--ui)">${esc(o[1])}</h4><div style="font:calc(16.5px*var(--fs))/1.45 var(--read)">${esc(o[2])}</div></div>`).join('')}</div></div>
 
 <div class="refs" style="margin-top:14px"><b>Fuentes</b>${DIO.fu.map(f=>`<a class="lnk" href="${f[1]}" target="_blank" rel="noopener">${esc(f[0])}</a>`).join('')}</div>${sello()}</div>`;
function eraView(i){const e=ERAS[i],T={i:['Iglesia','i'],m:['Mundo','m'],l:['América Latina y Colombia','l']};return hdr('Historia · '+(i+1)+' de '+ERAS.length,'historia')+`<div class="banner">${scene(i+200,320,e[2])}<div class="bt"><div class="eyebrow">${esc(e[1])}</div><h1>${esc(e[0])}</h1></div></div><div class="pad fade" style="padding-top:14px"><p class="reader">${esc(e[3])}</p><div class="legend"><span><i class="d i"></i>Iglesia</span><span><i class="d m"></i>Mundo</span><span><i class="d l"></i>América Latina</span></div><div class="rail">${e[4].map(x=>`<div class="ev"><i class="d ${x[2]}"></i><span class="tag">${esc(x[0])}</span><div>${esc(x[1])}</div>${tradIn(x[1])}</div>`).join('')}</div><div class="key" style="margin-top:16px">${esc(e[5])}</div><div class="pager">${i>0?`<button class="card" data-go="era-${i-1}"><small>Anterior</small>${esc(ERAS[i-1][0])}</button>`:'<span></span>'}${i<ERAS.length-1?`<button class="card" data-go="era-${i+1}"><small>Siguiente</small>${esc(ERAS[i+1][0])}</button>`:'<button class="card" data-go="quiz-13"><small>Para terminar</small>Evaluar lo aprendido</button>'}</div></div>`}
let frf='';
function aviso(t){const o=document.createElement('div');o.className='toast';o.textContent=t;document.body.appendChild(o);setTimeout(()=>o.remove(),2600)}
function copiar(txt){const done=()=>{const o=document.createElement('div');o.className='toast';o.textContent='Copiado: pégalo en WhatsApp';document.body.appendChild(o);setTimeout(()=>o.remove(),2600)};
 (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt).then(done):Promise.reject()).catch(()=>{const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){}ta.remove()})}
// Compartir de verdad: la hoja de compartir del teléfono si existe; si no, se copia como antes.
const NATIVO=()=>{try{return !!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins&&Capacitor.Plugins.Share)}catch(e){return false}};
const HAY_SHARE=NATIVO()||(typeof navigator!=='undefined'&&typeof navigator.share==='function');
const FIRMA='Cáritas Caldas · Pastoral Social, Diócesis de Caldas';
const compLbl=sin=>HAY_SHARE?'Compartir':(sin||'Copiar');
function compartir(titulo,texto){if(NATIVO()){Capacitor.Plugins.Share.share({title:titulo,text:texto,dialogTitle:'Compartir'}).catch(()=>{});return}if(!HAY_SHARE)return copiar(texto);
 try{navigator.share({title:titulo,text:texto}).catch(e=>{if(!e||e.name!=='AbortError')copiar(texto)})}catch(e){copiar(texto)}}
const fichaComp=f=>`*${f.t}*\n${f.q}\n\n${f.k}\n\n${f.b.join('\n\n')}\n\n${src(f.d)}\n\n${FIRMA}`;
function santoComp(s){const V=SVIDA[s[2]]||{};return `*${s[2]}* · ${s[1]} de ${MES[s[0]-1]}\n${s[3]}\n\n${s[4]}`+(V.f&&V.f[0]?`\n\n«${V.f[0]}»${V.f[1]?' ('+V.f[1]+')':''}`:'')+(V.o?`\n\n${V.o}`:'')+`\n\n${FIRMA}`}
R.frases=()=>{const G=[['','Todas'],['s','Santos y Padres'],['p','Papas']];const isP=q=>/Francisco|Benedicto|Juan Pablo|Pablo VI|León|Juan XXIII/.test(q[1]);const L=FR.filter(q=>!frf||(frf==='p')===isP(q));return hdr('Frases')+`<div class="pad fade" style="padding-top:12px"><div class="chips">${G.map(g=>`<button class="chip ${frf===g[0]?'sel':''}" data-fr="${g[0]}">${g[1]}</button>`).join('')}</div><div class="stack" style="margin-top:6px">${L.map(qc).join('')}</div></div>`};
/* ================= INICIO =================
   Tres cosas, en este orden: por dónde iba la persona, lo de hoy y lo que tiene pendiente.
   La primera vez (sin nada leído ni empezado) el primer bloque es una bienvenida con tres accesos. */
const evHecha=n=>!!S.best&&(S.best[n]!=null||S.best['q'+n]!==undefined);
const liCard=x=>`<button class="card li" data-go="${x[0]}"><span class="cemb">${emb(x[1])}</span><span><h4>${esc(x[2])}</h4><span class="meta">${esc(x[3])}</span></span></button>`;
const ISO=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)};
const RUTA_ORAR=/^(lectio|rosario|viacrucis|vialucis|oraciones|coronilla|examen|novena|adoracion|orsit|esquemas|santoral|ros-\d+|nov-\d+|adv-\d+|santo-\d+)$/;
function marcarDia(){const h=ISO(new Date());S.dias=S.dias||[];
 if(S.dias[S.dias.length-1]!==h){S.dias.push(h);if(S.dias.length>90)S.dias=S.dias.slice(-90);save();setTimeout(verHito,700)}}
let sQT=null;
function recordarQ(q){q=(q||'').trim();if(q.length<3)return;S.sq=(S.sq||[]).filter(x=>x.toLowerCase()!==q.toLowerCase());S.sq.unshift(q);if(S.sq.length>8)S.sq.length=8;save()}
const datoHoyI=()=>Math.floor((Date.now()-18e6)/864e5)%DATOS.length;
function datoCard(){const d=DATOS[datoHoyI()];
 return `<button class="card dato" data-go="dato"><span class="tag">¿Sabías esto?</span><h4>${esc(d[0])}</h4><p>${esc(d[1])}</p><span class="lnk dmas">Leer completo →</span></button>`}
/* El dato curioso completo, con la opción de ver otro y de compartirlo */
let datoI=null;R.dato=()=>{if(datoI===null)datoI=datoHoyI();const d=DATOS[datoI];
 setTimeout(()=>{const o=$('#dotro'),c=$('#dcomp');if(o)o.onclick=()=>{datoI=(datoI+1+Math.floor(Math.random()*(DATOS.length-1)))%DATOS.length;render();scrollTo(0,0)};if(c)c.onclick=()=>compartir(d[0],d[0]+'\n\n'+d[1])},0);
 return hdr('¿Sabías esto?')+`<div class="pad fade" style="padding-top:14px"><div class="card dato dfull"><span class="tag">${datoI===datoHoyI()?'El dato de hoy':'Otro dato'}</span><h3>${esc(d[0])}</h3><p>${esc(d[1])}</p></div>
 <div class="btns" style="margin-top:14px"><button class="btn" id="dcomp">Compartir</button><button class="btn alt" id="dotro">Ver otro dato</button></div>${sello()}</div>`};
function horaCard(){const h=new Date().getHours();
 const P=h<5?['A esta hora','Coronilla de la Misericordia','Por los enfermos y por quien pasa la noche en vela','coronilla','']
  :h<11?['Buenos días','Lectio divina de hoy','Empezar el día con el Evangelio','lectio','']
  :h<14?['Es mediodía','Ángelus','La oración de las seis, el mediodía y las seis','oraciones','or-6']
  :h<16?['Son las tres','Coronilla de la Misericordia','La hora en que el Señor entregó su vida','coronilla','']
  :h<19?['Cae la tarde','Santo Rosario','Hoy toca: misterios '+ROSDIAS[new Date().getDay()].toLowerCase(),'rosario','']
  :['Antes de dormir','Examen de conciencia','Repasar el día con calma','examen',''];
 return `<button class="card li hora" data-go="${P[3]}"${P[4]?` data-foco="${P[4]}"`:''}><span class="cemb">${emb('dove')}</span><span><span class="tag">${P[0]}</span><h4>${esc(P[1])}</h4><span class="meta">${esc(P[2])}</span></span></button>`}
function cierre(){const h=ISO(new Date()),ya=(S.dias||[]).includes(h);
 return `<div class="card fin${ya?' ya':''}">${ya
  ?`<span class="tag">Hoy</span><div class="fint">Queda marcado en tu semana. Gracias por este rato.</div>`
  :`<div class="fint">Cuando termines, márcalo aquí: así se va guardando tu semana.</div><button class="btn" data-fin="1" style="margin-top:9px">Terminé de orar</button>`}</div>`}
function racha(){const set=new Set(S.dias||[]),d=new Date();d.setHours(12,0,0,0);if(!set.has(ISO(d)))d.setDate(d.getDate()-1);let n=0;while(set.has(ISO(d))){n++;d.setDate(d.getDate()-1)}return n}
const saludo=()=>{const h=new Date().getHours();return h<5?'Buenas noches':h<12?'Buenos días':h<19?'Buenas tardes':'Buenas noches'};
let GESTO_NUEVO=false,RECOR=false;
function ritual(pal){preTarjeta(pal[0],pal[1],pal[3]?'Evangelio de hoy':'Palabra de hoy');const g=gestoHoy(),h=ISO(new Date()),ya=(S.gesto||{})[h],n=racha();
 return `<div class="card ritual"><div class="rt-h"><span class="tag">${saludo()} · tu momento de hoy</span>${n>1?`<span class="racha" title="Días seguidos orando o haciendo el gesto">${n} días seguidos</span>`:''}</div>
  <q>${esc(pal[0])}</q><div class="rt-ref"><span class="meta">${esc(pal[1])}${pal[3]?` · <a class="lnk" href="#lectio">Evangelio de hoy</a>`:''}</span><button class="rshare" data-img="pal" aria-label="Compartir como imagen"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Compartir</button></div>
  ${S.ritMin?(()=>{const dl=(S.diario||{})[h];return `<div class="rtmin"><button class="rmc${ya?' ok':''}" data-ritmin="0"><span class="rmi">${ya?'✓':'○'}</span><span><b>Gesto de hoy</b><i>${ya?'Hecho':'Por hacer'}</i></span></button><button class="rmc${dl?' ok':''}" data-ritmin="0"><span class="rmi">${dl?'✓':'○'}</span><span><b>Tu línea</b><i>${dl?'Escrita':'Por escribir'}</i></span></button><button class="rmx" data-ritmin="0" aria-label="Mostrar el gesto y la línea de hoy" aria-expanded="false"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>`})():`
  <div class="gesto${ya?' ya':''}${ya&&GESTO_NUEVO?' nuevo':''}"><span class="tag">Gesto de hoy · ${g[0]}</span><p>${esc(g[1])}</p>${ya?`<div class="hecho"><i aria-hidden="true">✓</i> Hecho. ${n>1?'Llevas '+n+' días seguidos.':'Mañana te espera otro.'}</div>`:`<button class="btn" data-gesto="1">Lo hice hoy</button>`}</div>${diarioCaja()}<button class="rmtog" data-ritmin="1" aria-expanded="true"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Minimizar</button>`}</div>`}
/* ——— Tarjeta en imagen para compartir (estados de WhatsApp, Instagram) ——— */
/* Motivos pintados para las fechas especiales (fondo de la imagen) */
const TMOT=(()=>{const R=s=>{let a=s;return()=>(a=(a*16807)%2147483647)/2147483647};
 const glow=(x,X,Y,r,c,a)=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r)};
 const estrellas=(x,W,n,y1,s)=>{const r=R(s);for(let i=0;i<n;i++){x.fillStyle=`rgba(255,248,225,${.25+r()*.6})`;x.beginPath();x.arc(r()*W,r()*y1,.8+r()*1.8,0,7);x.fill()}};
 const astro=(x,X,Y,ro,ri,p,rot)=>{x.beginPath();for(let i=0;i<p*2;i++){const r=i%2?ri:ro,a=rot+i*Math.PI/p;x.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r)}x.closePath()};
 const lomas=(x,W,H,y,c,s,amp)=>{const r=R(s);x.fillStyle=c;x.beginPath();x.moveTo(0,H);let px=0,py=y-r()*amp;x.lineTo(0,py);for(let i=1;i<=6;i++){const nx=i*W/6,ny=y-r()*amp;x.bezierCurveTo(px+(nx-px)/2,py,px+(nx-px)/2,ny,nx,ny);px=nx;py=ny}x.lineTo(W,H);x.closePath();x.fill()};
 const vela=(x,X,Y,s,r)=>{glow(x,X,Y-92*s,130*s,'255,190,90',.5);glow(x,X,Y-94*s,40*s,'255,240,200',.7);const g=x.createLinearGradient(X-12*s,0,X+12*s,0);g.addColorStop(0,'#cdbf9e');g.addColorStop(.5,'#fff7e6');g.addColorStop(1,'#bfae8a');x.fillStyle=g;x.fillRect(X-12*s,Y-70*s,24*s,70*s);
  x.fillStyle='#3a2a1a';x.fillRect(X-1.2*s,Y-78*s,2.4*s,9*s);const k=.95+r()*.25,f=x.createRadialGradient(X,Y-88*s,1,X,Y-92*s,26*s);f.addColorStop(0,'#ffffff');f.addColorStop(.35,'#fff0b0');f.addColorStop(.7,'#ffc44a');f.addColorStop(1,'rgba(255,150,40,.2)');x.fillStyle=f;
  x.beginPath();x.moveTo(X,Y-124*s*k);x.bezierCurveTo(X+16*s,Y-98*s,X+12*s,Y-78*s,X,Y-76*s);x.bezierCurveTo(X-12*s,Y-78*s,X-16*s,Y-98*s,X,Y-124*s*k);x.fill()};
 const flor=(x,X,Y,s,c)=>{for(let i=0;i<6;i++){const a=i*Math.PI/3;x.fillStyle=c;x.beginPath();x.ellipse(X+Math.cos(a)*14*s,Y+Math.sin(a)*14*s,13*s,8*s,a,0,7);x.fill()}x.fillStyle='#f2c14e';x.beginPath();x.arc(X,Y,7*s,0,7);x.fill()};
 const corazon=(x,X,Y,s)=>{x.beginPath();x.moveTo(X,Y+70*s);x.bezierCurveTo(X-110*s,Y-5*s,X-60*s,Y-95*s,X,Y-45*s);x.bezierCurveTo(X+60*s,Y-95*s,X+110*s,Y-5*s,X,Y+70*s);x.closePath()};
 const rayos=(x,X,Y,n,r,c,a)=>{for(let i=0;i<n;i++){const t=i*2*Math.PI/n;x.strokeStyle=`rgba(${c},${a})`;x.lineWidth=3;x.beginPath();x.moveTo(X+Math.cos(t)*r*.25,Y+Math.sin(t)*r*.25);x.lineTo(X+Math.cos(t)*r,Y+Math.sin(t)*r);x.stroke()}};
 return {
 velas:{p:['#070d1c','#131c38','#3a2a3a'],o:'6,10,22',d:(x,W,H)=>{estrellas(x,W,90,700,7);glow(x,W/2,1150,700,'255,170,80',.22);const r=R(11);
  [[960,9,.62],[1060,7,.86],[1175,5,1.15]].forEach(([y,n,s])=>{for(let i=0;i<n;i++){const X=(i+.5)*W/n+(r()-.5)*30;vela(x,X,y+(r()-.5)*14,s,r)}})}},
 marian:{p:['#081a33','#163a6b','#4a79b0'],o:'6,16,34',d:(x,W,H)=>{estrellas(x,W,70,760,5);glow(x,W/2,1030,400,'190,215,255',.35);rayos(x,W/2,1030,36,420,'220,235,255',.08);
  for(let i=0;i<12;i++){const a=-Math.PI/2+i*Math.PI/6,X=W/2+Math.cos(a)*150,Y=1030+Math.sin(a)*150;glow(x,X,Y,40,'255,240,200',.5);astro(x,X,Y,19,8,5,-Math.PI/2);x.fillStyle='#fff3cf';x.fill()}
  glow(x,W/2,1030,110,'255,255,255',.35);x.textAlign='center';x.fillStyle='#fffaf0';x.font='400 150px "DM Serif Display",Georgia,serif';x.fillText('M',W/2,1082);x.fillStyle='#fff3cf';x.fillRect(W/2-3,930,6,36);x.fillRect(W/2-12,941,24,5)}},
 fuegos:{p:['#040816','#0c1631','#1e2a52'],o:'4,8,20',d:(x,W,H)=>{estrellas(x,W,80,900,3);const r=R(5);
  [[260,960,140,'255,214,120'],[790,930,160,'255,246,220'],[540,1060,110,'255,170,150'],[930,1090,80,'200,230,255'],[140,1100,70,'255,214,120']].forEach(([X,Y,rr,c])=>{glow(x,X,Y,rr*1.1,c,.22);for(let i=0;i<34;i++){const t=i*2*Math.PI/34+r()*.05,l=rr*(.75+r()*.25);x.strokeStyle=`rgba(${c},.85)`;x.lineWidth=2.5;x.beginPath();x.moveTo(X+Math.cos(t)*rr*.18,Y+Math.sin(t)*rr*.18);x.lineTo(X+Math.cos(t)*l,Y+Math.sin(t)*l);x.stroke();x.fillStyle=`rgba(${c},1)`;x.beginPath();x.arc(X+Math.cos(t)*l,Y+Math.sin(t)*l,3.2,0,7);x.fill()}});
  lomas(x,W,H,1180,'#0a1120',9,60)}},
 estrella:{p:['#060b1e','#141d44','#2d2c66'],o:'6,10,28',d:(x,W,H)=>{estrellas(x,W,110,900,13);const X=W/2,Y=1020;glow(x,X,Y,380,'255,235,180',.3);
  x.fillStyle='rgba(255,250,232,.95)';[[Math.PI/2,190,16],[0,170,13],[Math.PI,170,13],[-Math.PI/2,150,13]].forEach(([a,l,w])=>{x.beginPath();x.moveTo(X+Math.cos(a)*l,Y+Math.sin(a)*l);x.lineTo(X+Math.cos(a+Math.PI/2)*w,Y+Math.sin(a+Math.PI/2)*w);x.lineTo(X,Y);x.lineTo(X+Math.cos(a-Math.PI/2)*w,Y+Math.sin(a-Math.PI/2)*w);x.closePath();x.fill()});
  [1,3,5,7].forEach(k=>{const a=k*Math.PI/4;x.beginPath();x.moveTo(X+Math.cos(a)*90,Y+Math.sin(a)*90);x.lineTo(X+Math.cos(a+1.5)*8,Y+Math.sin(a+1.5)*8);x.lineTo(X+Math.cos(a-1.5)*8,Y+Math.sin(a-1.5)*8);x.closePath();x.fill()});glow(x,X,Y,60,'255,255,255',.9);
  lomas(x,W,H,1170,'#0b1024',17,70)}},
 flores:{p:['#2a1426','#55284a','#9a4f6e'],o:'26,10,24',d:(x,W,H)=>{const r=R(21);for(let i=0;i<26;i++)glow(x,r()*W,700+r()*400,30+r()*60,'255,220,235',.12+r()*.12);
  const C=['#f6b8cb','#fff1e4','#f7d27a','#ee93ad','#d9a3e8'];for(let i=0;i<34;i++){const X=r()*W,Y=1000+r()*230,s=.8+r()*1.1;x.fillStyle='#4f7a4a';x.beginPath();x.ellipse(X+18*s,Y+16*s,20*s,7*s,.6,0,7);x.fill();flor(x,X,Y,s,C[i%5])}}},
 corazon:{p:['#2a0c12','#57182a','#9a3a3e'],o:'26,8,14',d:(x,W,H)=>{const r=R(31);for(let i=0;i<30;i++)glow(x,r()*W,650+r()*550,20+r()*50,'255,200,190',.1+r()*.14);
  glow(x,W/2,1030,340,'255,170,150',.35);corazon(x,W/2,1045,1.45);const g=x.createLinearGradient(0,940,0,1150);g.addColorStop(0,'#ff9a86');g.addColorStop(1,'#c3394a');x.fillStyle=g;x.fill();x.strokeStyle='rgba(255,230,210,.8)';x.lineWidth=3;x.stroke()}},
 sagrado:{p:['#1f0a10','#4a1420','#8a2f2c'],o:'22,8,12',d:(x,W,H)=>{rayos(x,W/2,1040,48,480,'255,215,150',.16);glow(x,W/2,1040,360,'255,190,120',.4);
  corazon(x,W/2,1065,1.3);const g=x.createLinearGradient(0,970,0,1160);g.addColorStop(0,'#ff8a70');g.addColorStop(1,'#b3243a');x.fillStyle=g;x.fill();
  x.strokeStyle='#5a3a1a';x.lineWidth=7;x.beginPath();x.ellipse(W/2,1050,86,28,0,0,7);x.stroke();
  const f=x.createRadialGradient(W/2,985,2,W/2,975,42);f.addColorStop(0,'#fff6d0');f.addColorStop(.5,'#ffc24a');f.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=f;x.beginPath();x.moveTo(W/2,920);x.bezierCurveTo(W/2+30,955,W/2+24,995,W/2,1000);x.bezierCurveTo(W/2-24,995,W/2-30,955,W/2,920);x.fill();
  x.fillStyle='#ffe7a6';x.fillRect(W/2-3,876,6,42);x.fillRect(W/2-14,887,28,6)}},
 paloma:{p:['#0d2a40','#1f5a80','#78b6d6'],o:'8,26,40',d:(x,W,H)=>{rayos(x,W/2,1010,40,520,'255,255,255',.12);glow(x,W/2,1010,340,'255,255,240',.45);
  x.save();x.translate(W/2-10,1030);x.scale(3,3);x.fillStyle='#fffdf6';x.fill(new Path2D('M0 0c-26-6-44-24-50-40c18 8 34 10 44 18c-2-14 4-26 12-30c4 10 4 22 0 32c12-6 30-8 46-2c-14 6-30 14-38 26c4 10 2 20-4 28c-4-10-8-20-10-32z'));x.restore();
  x.strokeStyle='#6f9a5a';x.lineWidth=4;x.beginPath();x.moveTo(W/2+60,1080);x.quadraticCurveTo(W/2+110,1120,W/2+160,1110);x.stroke();x.fillStyle='#7fae66';for(let i=0;i<5;i++){x.beginPath();x.ellipse(W/2+76+i*20,1092+i*5+(i%2?14:-6),12,5,.5+(i%2?.6:-.4),0,7);x.fill()}
  lomas(x,W,H,1190,'rgba(20,60,70,.75)',41,50)}}
 }})();
let PIE='0';
async function pintaTarjeta(texto,autor,etq,tema,fd){
 const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 const largo=String(texto).length>150,SER='"DM Serif Display",Georgia,serif',RD='"Source Serif 4",Georgia,serif',UI='"Source Sans 3",sans-serif';
 try{await Promise.all(['italic 600 80px "Cormorant Garamond"','400 80px "DM Serif Display"','italic 400 54px "Source Serif 4"','600 32px "Source Sans 3"','400 30px "Source Sans 3"'].map(f=>document.fonts.load(f)))}catch(e){}
 const n=new Date(),fr=banda(n.getHours()+n.getMinutes()/60),carga=src=>new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=src;setTimeout(()=>r(null),4000)});
 const PINT=/^pint:/.test(tema||''),FIG=PINT&&/:fig/.test(tema),FR=FIG?(+String(tema).split(':')[3]||0):0,MOT=PINT?null:TMOT[tema],fuente=PINT?'img/f-'+tema.split(':')[1]+'.webp':MOT?null:(tema&&IMGT[tema]?'img/t-'+tema+'.webp':'img/pa-'+fr+'.webp');
 const ST=(typeof window!=='undefined'&&window.PIE)||PIE,[img,logo,escudo,icono]=await Promise.all([fuente?carga(fuente):Promise.resolve(null),ST!=='0'?carga(LOGO_C):null,ST!=='0'?carga('img/escudo.webp'):null,carga('icon-512.png')]);
 const ls=v=>{if('letterSpacing' in x)x.letterSpacing=v};
 /* 1. Fondo: el cielo del paisaje se prolonga hacia arriba y se oscurece para que el texto respire */
 const LH=Math.round(W*768/1366),LY=H-LH;let top='#173d33';
 if(img){const t=document.createElement('canvas');t.width=32;t.height=4;const tx=t.getContext('2d');tx.drawImage(img,0,0,img.width,8,0,0,32,4);const d=tx.getImageData(0,0,32,4).data;let r=0,g2=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];g2+=d[i+1];b+=d[i+2]}const k=d.length/4;top=`rgb(${r/k|0},${g2/k|0},${b/k|0})`}
 let g;if(FIG&&img){const sc=W/img.width,ih0=img.height*sc,sy=Math.max(0,FR-.08)*ih0*.9,ih=ih0-sy;x.drawImage(img,0,-sy,W,ih0);
  if(ih<H){const t=document.createElement('canvas');t.width=32;t.height=4;const tx=t.getContext('2d');tx.drawImage(img,0,img.height-10,img.width,10,0,0,32,4);const d=tx.getImageData(0,0,32,4).data;let r=0,g2=0,b=0;for(let q=0;q<d.length;q+=4){r+=d[q];g2+=d[q+1];b+=d[q+2]}const k=d.length/4,bc=`rgb(${r/k*.55|0},${g2/k*.55|0},${b/k*.55|0})`;x.fillStyle=bc;x.fillRect(0,ih-2,W,H-ih+2);const fd=x.createLinearGradient(0,ih*.62,0,ih);fd.addColorStop(0,bc.replace('rgb(','rgba(').replace(')',',0)'));fd.addColorStop(1,bc);x.fillStyle=fd;x.fillRect(0,ih*.62,W,ih*.38+1)}}
 else if(PINT&&img){const sc=Math.max(W/img.width,H/img.height),iw=img.width*sc,ih=img.height*sc,oy=Math.round(H*.2);x.fillStyle=top;x.fillRect(0,0,W,oy+2);x.drawImage(img,(W-iw)/2,oy,iw,ih);const fd=x.createLinearGradient(0,oy,0,oy+ih*.22);fd.addColorStop(0,top);fd.addColorStop(1,top.replace('rgb(','rgba(').replace(')',',0)'));x.fillStyle=fd;x.fillRect(0,oy,W,ih*.22)}else if(MOT){g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,MOT.p[0]);g.addColorStop(.55,MOT.p[1]);g.addColorStop(1,MOT.p[2]);x.fillStyle=g;x.fillRect(0,0,W,H);MOT.d(x,W,H)}else{g=x.createLinearGradient(0,0,0,LY+4);g.addColorStop(0,'#0a211b');g.addColorStop(.55,'#0f2e26');g.addColorStop(1,top);x.fillStyle=g;x.fillRect(0,0,W,LY+4)}
 if(img&&!PINT){x.drawImage(img,0,LY,W,LH);const fd=x.createLinearGradient(0,LY-1,0,LY+LH*.38);fd.addColorStop(0,top);fd.addColorStop(1,top.replace('rgb(','rgba(').replace(')',',0)'));x.fillStyle=fd;x.fillRect(0,LY-1,W,LH*.38+1)}
 if(FIG){g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(10,8,4,.42)');g.addColorStop(.13,'rgba(10,8,4,0)');g.addColorStop(.44,'rgba(14,10,6,0)');g.addColorStop(.64,'rgba(14,10,6,.78)');g.addColorStop(.8,'rgba(12,9,5,.9)');g.addColorStop(1,'rgba(8,6,3,.96)');x.fillStyle=g;x.fillRect(0,0,W,H)}else{const ov=FIG?'34,22,8':PINT?'6,12,30':MOT?MOT.o:'8,24,19';g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba('+ov+','+(FIG?.62:PINT?.72:.86)+')');g.addColorStop(.5,'rgba('+ov+','+(FIG?.12:PINT?.42:.62)+')');g.addColorStop(.68,'rgba('+ov+',.12)');g.addColorStop(.84,'rgba('+ov+',.1)');g.addColorStop(1,'rgba('+ov+','+(FIG?.8:.92)+')');x.fillStyle=g;x.fillRect(0,0,W,H);}
 if(!FIG){const rg=x.createRadialGradient(W/2,330,20,W/2,330,620);rg.addColorStop(0,'rgba(240,206,130,.16)');rg.addColorStop(1,'rgba(240,206,130,0)');x.fillStyle=rg;x.fillRect(0,0,W,H)}
 /* 2. Marco de estampa: filete dorado doble con esquinas */
 const F=38,R=26;const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
 x.strokeStyle='rgba(233,199,123,.55)';x.lineWidth=2;rr(F,F,W-2*F,H-2*F,R);x.stroke();x.strokeStyle='rgba(233,199,123,.22)';x.lineWidth=1.5;rr(F+12,F+12,W-2*F-24,H-2*F-24,R-8);x.stroke();
 if(FIG){const CG='"Cormorant Garamond",Georgia,serif',TW=W-2*120,parte=(t,f,w)=>{x.font=f;const L=[];let l='';for(const p of String(t).split(/\s+/)){const q=l?l+' '+p:p;if(x.measureText(q).width>w&&l){L.push(l);l=p}else l=q}if(l)L.push(l);return L};
  let fs=70,L,lh,f;for(;fs>=42;fs-=2){f=`italic 600 ${fs}px ${CG}`;L=parte(texto,f,TW);lh=Math.round(fs*1.2);if(L.length*lh<=330)break}
  let w=TW;for(let k=0;k<30;k++){const L2=parte(texto,f,w-12);if(L2.length>L.length||w<TW*.6)break;w-=12;L=L2}
  const yEnd=1128,y0=yEnd-L.length*lh,cx=W/2;x.textAlign='center';x.textBaseline='alphabetic';
  const E=String(etq||'').toUpperCase();let ef=26,esp=6;for(;;){x.font='600 '+ef+'px '+UI;ls(esp+'px');if(x.measureText(E).width<=W-2*F-220||ef<=18)break;ef-=1;esp=Math.max(3,esp-.5)}
  const ey=y0-34;x.fillStyle='#e9c77b';x.fillText(E,cx+esp/2,ey);const ew=x.measureText(E).width;ls('0px');x.strokeStyle='rgba(233,199,123,.6)';x.lineWidth=2;[-1,1].forEach(sg=>{x.beginPath();x.moveTo(cx+sg*(ew/2+22),ey-9);x.lineTo(cx+sg*(ew/2+80),ey-9);x.stroke()});
  x.font=f;x.fillStyle='#fffaf0';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=16;let y=y0+fs*.95;for(const l of L){x.fillText(l,cx,y);y+=lh}x.shadowBlur=0}
 else{
 /* 3. Encabezado: cruz y etiqueta entre filetes */
 const cx=W/2;x.fillStyle='#e9c77b';x.fillRect(cx-3,104,6,40);x.fillRect(cx-14,115,28,6);
 x.textAlign='center';x.textBaseline='alphabetic';const E=String(etq||'').toUpperCase();let ef=27,esp=7;for(;;){x.font='600 '+ef+'px '+UI;ls(esp+'px');if(x.measureText(E).width<=W-2*F-240||ef<=19)break;ef-=1;esp=Math.max(3,esp-.5)}x.fillText(E,cx+esp/2,196);const ew=x.measureText(E).width;ls('0px');
 x.strokeStyle='rgba(233,199,123,.6)';x.lineWidth=2;[[-1],[1]].forEach(([s])=>{x.beginPath();x.moveTo(cx+s*(ew/2+26),187);x.lineTo(cx+s*(ew/2+96),187);x.stroke()});
 /* 4. El texto: centrado, con líneas equilibradas */
 const TW=W-2*130,parte=(t,f,w)=>{x.font=f;const L=[];let l='';for(const p of String(t).split(/\s+/)){const q=l?l+' '+p:p;if(x.measureText(q).width>w&&l){L.push(l);l=p}else l=q}if(l)L.push(l);return L};
 const zonaT=300,zonaB=(FIG?600:PINT?760:MOT?815:LY+90)-(autor?120:40);const CG='"Cormorant Garamond",Georgia,serif';let fs=largo?72:100,L,lh,f;
 for(;fs>=40;fs-=2){f=`italic 600 ${fs}px ${CG}`;L=parte(texto,f,TW);lh=Math.round(fs*(largo?1.3:1.2));if(L.length*lh<=zonaB-zonaT)break}
 let w=TW;for(let k=0;k<30;k++){const L2=parte(texto,f,w-12);if(L2.length>L.length||w<TW*.55)break;w-=12;L=L2}
 const alto=L.length*lh,y0=zonaT+Math.max(0,(zonaB-zonaT-alto)/2)*.8;
 x.font=`italic 600 190px ${CG}`;x.fillStyle='rgba(233,199,123,.5)';x.fillText('“',cx,y0+fs*.2+48);
 x.font=f;x.fillStyle='#fffaf0';x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=18;let y=y0+fs*.95;for(const l of L){x.fillText(l,cx,y);y+=lh}x.shadowBlur=0;
 /* 5. La cita o el autor, en una cinta dorada */
 if(autor){const[a1,a2]=String(autor).split(/\s·\s/);x.font='600 30px '+UI;ls('2px');const t1=a1.toUpperCase(),w1=x.measureText(t1).width;ls('0px');
  const py=y-lh+fs*.55+34;x.fillStyle='rgba(233,199,123,.14)';x.strokeStyle='rgba(233,199,123,.7)';x.lineWidth=2;rr(cx-w1/2-30,py,w1+60,56,28);x.fill();x.stroke();
  x.fillStyle='#f3dca4';ls('2px');x.fillText(t1,cx+1,py+38);ls('0px');
  if(a2){x.font=`italic 400 30px ${RD}`;x.fillStyle='#e8dcc0';x.fillText(a2,cx,py+100)}}
 }
 /* 6. Pie: logo, nombre y la fecha con el color del tiempo litúrgico */
 const LS=84,fy=H-F-40-LS;x.textAlign='left';
 let col='#e9c77b';if(!fd)try{const C={morado:'#9b6fc4',verde:'#6fbf8c',blanco:'#f4ecd6',rojo:'#e0605a',rosado:'#e79ab8'};col=C[LIT.hoy().color]||col}catch(e){}
 const nd=fd||n,fe=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'][nd.getDay()]+' '+nd.getDate()+' de '+MES[nd.getMonth()];
 /* Medallón: círculo crema con aro dorado y el logo dentro */
 const med=(im,cx,cy,r,k)=>{x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=12;x.shadowOffsetY=2;x.fillStyle='#fbf6ea';x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.fill();x.restore();
  if(im){const q=Math.min(2*r*k/im.width,2*r*k/im.height),iw=im.width*q,ih=im.height*q;x.drawImage(im,cx-iw/2,cy-ih/2,iw,ih)}
  x.strokeStyle='rgba(214,178,98,.95)';x.lineWidth=2.5;x.beginPath();x.arc(cx,cy,r-1,0,Math.PI*2);x.stroke();x.strokeStyle='rgba(214,178,98,.45)';x.lineWidth=1.2;x.beginPath();x.arc(cx,cy,r+5,0,Math.PI*2);x.stroke()};
 if(ST==='0'){/* Pie de siempre: el logo de la Pastoral Social, el nombre y la fecha */
  if(icono){x.save();x.beginPath();x.arc(F+52+LS/2,fy+LS/2,LS/2,0,Math.PI*2);x.closePath();x.clip();x.drawImage(icono,F+52-LS*.08,fy-LS*.08,LS*1.16,LS*1.16);x.restore();x.strokeStyle='rgba(243,227,189,.75)';x.lineWidth=2;x.beginPath();x.arc(F+52+LS/2,fy+LS/2,LS/2,0,Math.PI*2);x.stroke()}
  const tx0=F+52+LS+22;x.textAlign='left';x.fillStyle='#fffaf0';x.font='400 40px '+SER;x.fillText('Pastoral Social',tx0,fy+40);x.fillStyle='#e9c77b';x.font='400 26px '+UI;x.fillText('Cáritas Diocesana de Caldas',tx0,fy+74);
  x.textAlign='right';x.font='600 25px '+UI;x.fillStyle='#f3e3bd';const fw=x.measureText(fe).width,rx=W-F-52;x.fillText(fe,rx,fy+50);x.fillStyle=col;x.beginPath();x.arc(rx-fw-16,fy+41,7,0,Math.PI*2);x.fill()}
 else if(ST==='B'){/* Banda crema, como el pie de una carta */
  const bx=F+12,bw=W-2*F-24,bh=150,by=H-F-12-bh;x.save();rr(bx,by,bw,bh,16);x.clip();x.fillStyle='#f8f1e1';x.fillRect(bx,by,bw,bh);x.fillStyle='#c9a24a';x.fillRect(bx,by,bw,3);x.restore();
  const cy=by+bh/2+1,EH=100;if(escudo){const ew=escudo.width*EH/escudo.height;x.drawImage(escudo,bx+34,cy-EH/2,ew,EH);var lx2=bx+34+ew+18}else var lx2=bx+34;
  if(logo){const q=78/Math.max(logo.width,logo.height);x.drawImage(logo,lx2,cy-logo.height*q/2,logo.width*q,logo.height*q);lx2+=logo.width*q}
  x.fillStyle='rgba(18,56,46,.25)';x.fillRect(lx2+22,cy-38,2,76);
  const t0=lx2+46;x.textAlign='left';x.fillStyle='#12382e';x.font='400 38px '+SER;x.fillText('Pastoral Social',t0,cy-4);x.fillStyle='#8a6a22';x.font='400 25px '+UI;x.fillText('Cáritas Diocesana de Caldas',t0,cy+30);
  x.textAlign='right';x.font='600 24px '+UI;x.fillStyle='#12382e';const fw=x.measureText(fe).width,rx=bx+bw-34;x.fillText(fe,rx,cy+9);x.fillStyle=col==='#f4ecd6'?'#c9a24a':col;x.beginPath();x.arc(rx-fw-15,cy+1,7,0,Math.PI*2);x.fill()}
 else if(ST==='C'){/* Pie centrado: los dos sellos sobre una línea dorada, el nombre y la fecha debajo */
  const cy=H-F-134,r=36,g=12;x.strokeStyle='rgba(214,178,98,.6)';x.lineWidth=1.5;x.beginPath();x.moveTo(F+70,cy);x.lineTo(W/2-r*2-g/2-18,cy);x.moveTo(W/2+r*2+g/2+18,cy);x.lineTo(W-F-70,cy);x.stroke();
  med(escudo,W/2-r-g/2,cy,r,.8);med(logo,W/2+r+g/2,cy,r,.66);
  x.textAlign='center';x.fillStyle='#e9c77b';x.font='600 23px '+UI;const tt='PASTORAL SOCIAL  ·  CÁRITAS DIOCESANA DE CALDAS';if('letterSpacing' in x)x.letterSpacing='3px';x.fillText(tt,W/2,cy+r+38);if('letterSpacing' in x)x.letterSpacing='0px';
  x.fillStyle='#f3e3bd';x.font='400 23px '+UI;const fw=x.measureText(fe).width;x.fillText(fe,W/2+9,cy+r+70);x.fillStyle=col;x.beginPath();x.arc(W/2-fw/2-6,cy+r+62,6,0,Math.PI*2);x.fill()}
 else{/* A: dos medallones, cada logo en su propio sello */
  const r=46,cy=fy+LS/2,c1=F+52+r,c2=c1+2*r+14;med(escudo,c1,cy,r,.8);med(logo,c2,cy,r,.66);
  const tx0=c2+r+24;x.textAlign='left';x.fillStyle='#fffaf0';x.font='400 40px '+SER;x.fillText('Pastoral Social',tx0,fy+40);x.fillStyle='#e9c77b';x.font='400 26px '+UI;x.fillText('Cáritas Diocesana de Caldas',tx0,fy+74);
  x.textAlign='right';x.font='600 25px '+UI;x.fillStyle='#f3e3bd';const fw=x.measureText(fe).width,rx=W-F-52;x.fillText(fe,rx,fy+50);x.fillStyle=col;x.beginPath();x.arc(rx-fw-16,fy+41,7,0,Math.PI*2);x.fill()}
 x.textAlign='left';
 const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw 0;
 return new File([blob],'pastoral-social-caldas.png',{type:'image/png'})}
/* Compartir la imagen al instante: se prepara antes y se comparte en el mismo toque */
const TPROM={},TLISTA={},tKey=(t,a,e,m,fd)=>(fd?+fd:'')+'|'+(m||'')+'|'+e+'|'+t+'|'+a;
function tarjetaFile(t,a,e,m,fd){const k=tKey(t,a,e,m,fd);if(!TPROM[k])TPROM[k]=pintaTarjeta(t,a,e,m,fd).then(f=>(TLISTA[k]=f)).catch(x=>{delete TPROM[k];throw x});return TPROM[k]}
function preTarjeta(t,a,e){const go=()=>tarjetaFile(t,a,e).catch(()=>{});window.requestIdleCallback?requestIdleCallback(go,{timeout:2500}):setTimeout(go,900)}
const b64=f=>new Promise((r,j)=>{const fr=new FileReader();fr.onload=()=>r(String(fr.result).split(',')[1]);fr.onerror=j;fr.readAsDataURL(f)});
async function compNativo(f,etq){const P=Capacitor.Plugins,w=await P.Filesystem.writeFile({path:'pastoral-social-caldas.png',data:await b64(f),directory:'CACHE'});await P.Share.share({title:etq||'Pastoral Social',files:[w.uri],dialogTitle:'Compartir'})}
function webShare(f){return navigator.share({files:[f]}).catch(e=>{if(e&&e.name==='NotAllowedError')ofrecer(f);else if(!e||e.name!=='AbortError')bajar(f)})}
function bajar(f){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),800);aviso('Imagen guardada en tus descargas')}
function ofrecer(f){document.querySelectorAll('.toast.tsh').forEach(x=>x.remove());const o=document.createElement('div');o.className='toast tsh';o.innerHTML='La imagen está lista <button type="button">Compartir</button>';o.querySelector('button').onclick=()=>{o.remove();webShare(f)};document.body.appendChild(o);setTimeout(()=>o.remove(),9000)}
function tarjeta(texto,autor,etq,tema,fd){const k=tKey(texto,autor,etq,tema,fd),ya=TLISTA[k],sinFile=f=>!(navigator.canShare&&navigator.canShare({files:[f]}));
 const falla=()=>compartir(etq||'Pastoral Social','«'+texto+'»'+(autor?'\n'+autor:'')+'\n\n'+FIRMA);
 if(ya&&!NATIVO()){if(sinFile(ya))bajar(ya);else webShare(ya);return}
 if(!ya)aviso('Preparando la imagen…');
 tarjetaFile(texto,autor,etq,tema,fd).then(f=>{if(NATIVO())return compNativo(f,etq).catch(falla);if(sinFile(f))return bajar(f);return webShare(f)}).catch(falla)}
const APPURL='https://davidobandoh-sudo.github.io/Pastoral-Social-Caldas---Estudio-DSI/';
/* ——— Diario de una línea ——— */
const DPREG=['¿Por qué das gracias hoy?','¿Dónde viste hoy a Dios?','¿A quién serviste hoy, o quién te sirvió a ti?','¿Qué te dolió hoy de la realidad que te rodea?','¿Qué quieres poner hoy en manos de Dios?','¿Qué palabra o rostro te acompañó hoy?','¿A quién quieres encomendar hoy?'];
const dPreg=()=>DPREG[new Date().getDay()];let DEDIT=false;
function diarioCaja(){const h=ISO(new Date()),d=(S.diario||{})[h];
 if(d&&!DEDIT)return `<div class="diario"><span class="tag">Tu línea de hoy</span><p class="dtxt">${esc(d[1])}</p><div class="drow"><button class="lnk" data-dedit="1">Editar</button><button class="lnk" data-go="diario">Ver mi diario</button></div></div>`;
 return `<div class="diario"><label class="tag" for="dtx">Una línea para hoy</label><textarea id="dtx" rows="2" maxlength="400" placeholder="${esc(dPreg())}">${d?esc(d[1]):''}</textarea><div class="drow"><button class="btn sec" data-dsave="1">Guardar</button><button class="lnk" data-go="diario">Ver mi diario</button></div></div>`}
function diarioGuarda(){const t=(($('#dtx')||{}).value||'').trim();if(!t){aviso('Escribe una línea primero');return}
 const h=ISO(new Date());S.diario=S.diario||{};S.diario[h]=[dPreg(),t];const k=Object.keys(S.diario).sort();while(k.length>400)delete S.diario[k.shift()];DEDIT=false;save();marcarDia();render()}
R.diario=()=>{const k=Object.keys(S.diario||{}).sort().reverse(),fd=i=>{const d=new Date(i+'T12:00:00');return d.toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long',year:d.getFullYear()!==new Date().getFullYear()?'numeric':undefined})};
 return hdr('Mi diario')+`<div class="pad fade" style="padding-top:12px"><p class="meta">Una línea al día, desde el inicio. Solo queda en tu teléfono: nadie más la ve.</p>${k.length?`<div class="stack">${k.map(i=>`<div class="card dent"><span class="tag">${esc(fd(i))}</span><div class="meta">${esc(S.diario[i][0])}</div><p>${esc(S.diario[i][1])}</p></div>`).join('')}</div>`:`<div class="card empty"><p>Todavía no has escrito. En el inicio, debajo del gesto de hoy, hay un espacio para una línea.</p><button class="btn" data-go="inicio">Ir al inicio</button></div>`}</div>`};
/* ——— Celebrar la constancia ——— */
const HITOS={3:'Tres días seguidos. Así empiezan los caminos largos.',7:'Una semana entera. Como el sembrador, has vuelto cada día al surco.',15:'Quince días. La constancia ya es oración.',30:'Un mes de camino. «El que persevere hasta el fin, ese se salvará» (Mt 24,13).',50:'Cincuenta días, como de Pascua a Pentecostés. Que el Espíritu te siga soplando.',100:'Cien días. Gracias por dejar que Dios camine contigo cada día.',200:'Doscientos días. Tu fidelidad pequeña ya es un testimonio grande.',365:'Un año entero. «Hasta aquí nos ha ayudado el Señor» (1 Sam 7,12).'};
/* Celebra el mayor hito alcanzado en esta racha que aún no se haya celebrado, aunque haya empezado otra semana */
function verHito(){const n=racha();if(n<3)return;const ini=new Date();ini.setHours(12,0,0,0);if(!new Set(S.dias||[]).has(ISO(ini)))ini.setDate(ini.getDate()-1);ini.setDate(ini.getDate()-(n-1));
 const m=Object.keys(HITOS).map(Number).filter(k=>k<=n).pop(),key=ISO(ini)+'#'+m;S.hitosV=S.hitosV||[];if(!m||S.hitosV.includes(key)||document.querySelector('.hito'))return;
 S.hitosV.push(key);if(S.hitosV.length>40)S.hitosV.shift();save();
 const fr=banda(new Date().getHours()+new Date().getMinutes()/60),pts=Array.from({length:14},(_,i)=>`<i style="left:${(5+i*6.7).toFixed(1)}%;animation-delay:${(-(i*.53)%3.6).toFixed(2)}s;animation-duration:${(3.4+(i%4)*.5).toFixed(1)}s"></i>`).join('');
 const dots=Array.from({length:Math.min(n,7)},()=>'<span></span>').join('');
 const d=document.createElement('div');d.className='hito';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',n+' días seguidos');
 d.innerHTML=`<div class="hcard"><div class="hpai" style="background-image:url(img/pa-${fr}.webp)"><div class="hluz">${pts}</div><div class="hnum"><span class="hn">${n}</span><span class="hl">días seguidos</span></div></div><div class="hcuerpo"><div class="hdots" aria-hidden="true">${dots}</div><p>${esc(HITOS[m])}</p><button class="btn" data-himg="1">Compartir mi camino</button><button class="lnk" data-hok="1">Seguir caminando</button></div></div>`;
 const cierra=()=>{d.classList.add('sale');setTimeout(()=>d.remove(),250);document.removeEventListener('keydown',esc_)},esc_=e=>{if(e.key==='Escape')cierra()};
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-hok]'))cierra();else if(e.target.closest('[data-himg]')){tarjeta(HITOS[m],n+' días seguidos en oración','Mi camino');cierra()}});
 document.addEventListener('keydown',esc_);document.body.appendChild(d);setTimeout(()=>{const b=d.querySelector('[data-himg]');b&&b.focus()},60)}
/* Recordatorio diario: en la app de Android suena solo; en el navegador lo hace el calendario */
const hhmm=(h,m)=>((h%12)||12)+':'+String(m).padStart(2,'0')+(h<12?' a. m.':' p. m.');
function recordatorio(){const R0=S.recor,ln=LN();
 if(R0&&R0.on&&ln&&!RECOR)return `<div class="recok"><span>${emb('time')}</span><span><b>Te lo recordamos cada día a las ${hhmm(R0.h,R0.m)}</b><button class="lnk" data-recor="1">Cambiar</button> · <button class="lnk" data-recoff="1">Quitar</button></span></div>`;
 if(!RECOR)return `<button class="lnk recor" data-recor="1">Recordármelo cada día</button>`;
 const h=R0?R0.h:(S.rhora||6),m=R0?R0.m:0,v=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
 return `<div class="recp"><label for="rhora">Hora</label><input type="time" id="rhora" value="${v}">${ln?`<button class="btn" data-recon="1">Activar</button></div><div class="meta">El teléfono te avisará con sonido todos los días a esa hora, aunque la app esté cerrada.</div>`
 :`</div><div class="btns" style="margin-top:8px"><button class="btn" data-gcal="1">Crear en Google Calendar</button><button class="btn alt" data-ics="1">Otro calendario (.ics)</button></div><div class="meta">Se crea un evento que se repite cada día; tu calendario te avisa a esa hora. Revisa que el evento tenga una notificación «a la hora del evento». Con la app de Android instalada, el aviso suena solo.</div>`}`}
const recHora=()=>{const v=(($('#rhora')||{}).value||'06:00').split(':').map(Number);return [v[0]||0,v[1]||0]};
async function recActivar(){const[h,m]=recHora(),ln=LN();if(!ln)return;
 if(!await pedirAvisos()){aviso('El teléfono no dejó mostrar avisos. Actívalos en los ajustes de la app.');return}
 try{await ln.cancel({notifications:[{id:7701}]}).catch(()=>{});
  await ln.schedule({notifications:[{id:7701,title:'Tu momento de oración',body:'La Palabra de hoy y el gesto del día te esperan.',smallIcon:'ic_stat_caritas',iconColor:'#12382E',schedule:{on:{hour:h,minute:m},allowWhileIdle:true},extra:{go:'inicio'}}]});
  S.recor={h,m,on:true};S.rhora=h;save();RECOR=false;render();aviso('Listo: cada día a las '+hhmm(h,m))}catch(e){aviso('No se pudo programar el recordatorio')}}
function recQuitar(){const ln=LN();if(ln)ln.cancel({notifications:[{id:7701}]}).catch(()=>{});S.recor=null;save();render();aviso('Recordatorio quitado')}
function recGcal(){const[h,m]=recHora();S.rhora=h;save();const d=new Date();d.setDate(d.getDate()+1);d.setHours(h,m,0,0);const e=new Date(d.getTime()+15*6e4),p=n=>String(n).padStart(2,'0'),f=x=>x.getFullYear()+p(x.getMonth()+1)+p(x.getDate())+'T'+p(x.getHours())+p(x.getMinutes())+'00';
 window.open('https://calendar.google.com/calendar/render?action=TEMPLATE&ctz=America/Bogota&text='+encodeURIComponent('Mi momento de oración')+'&dates='+f(d)+'/'+f(e)+'&recur='+encodeURIComponent('RRULE:FREQ=DAILY')+'&details='+encodeURIComponent('La Palabra, el gesto del día y la oración en Cáritas Caldas: '+APPURL),'_blank');RECOR=false;render()}
function bajarIcs(){const[h,m]=recHora();S.rhora=h;save();const d=new Date();d.setDate(d.getDate()+1);const p=n=>String(n).padStart(2,'0'),f=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${p(h)}${p(m)}00`,st=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Caritas Caldas//ES','BEGIN:VEVENT','UID:momento-'+Date.now()+'@caritascaldas','DTSTAMP:'+st,'DTSTART;TZID=America/Bogota:'+f,'DURATION:PT10M','RRULE:FREQ=DAILY','SUMMARY:Mi momento de oración','DESCRIPTION:La Palabra\\, el gesto del día y la oración en Cáritas Caldas: '+APPURL,'URL:'+APPURL,'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Tu momento de oración de hoy','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='momento-de-oracion.ics';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);RECOR=false;render()}
/* Las oraciones que se mencionan, a un toque y sin salir de la página */
function oraVer(nom,lbl){const L=nom.map(n=>ORAC.find(o=>o[0]===n)).filter(Boolean);if(!L.length)return '';
 return `<details class="orx"><summary>${lbl||'Ver las oraciones: '+L.map(o=>o[0]==='Credo de los Apóstoles'?'Credo':o[0]).join(', ').replace(/, ([^,]*)$/,' y $1')}</summary>${L.map(o=>`<div class="orxt"><b>${esc(o[0])}</b><div>${esc(o[2]).replace(/\n/g,'<br>')}</div></div>`).join('')}</details>`}
const pasoChips=t=>{const n=String(t).match(/\d+/g)||[];return `<span class="pchips">${n.map(k=>`<button class="pchip" data-go="copf-${k}">Paso ${k} →</button>`).join('')}</span>`};
function semana(){const hoy=new Date(),d=[],lun=new Date(hoy);lun.setHours(12,0,0,0);lun.setDate(hoy.getDate()-((hoy.getDay()+6)%7));const th=ISO(hoy);
 for(let i=0;i<7;i++){const x=new Date(lun);x.setDate(lun.getDate()+i);d.push([ISO(x),'LMMJVSD'[i]])}
 const set=new Set(S.dias||[]),c=d.filter(x=>x[0]<=th&&set.has(x[0])).length;
 const rr=racha(),txt=(c===0?'Semana nueva: aquí se marcan los días en que oras o haces el gesto.'
  :c===1?'Un día marcado esta semana.':c+' días marcados esta semana.'+(c===7?' ¡Semana completa!':''))+(rr>c&&rr>1?` Tu racha sigue de la semana pasada: <b>${rr} días seguidos</b>.`:'');
 return `<div class="card sem7"><span class="tag">Esta semana</span>
  <div class="s7" role="img" aria-label="${txt}">${d.map(([iso,l])=>`<i class="${set.has(iso)?'on':''}${iso===th?' hoy':''}${iso>th?' fut':''}"><b>${l}</b></i>`).join('')}</div>
  <div class="meta">${txt}</div>${recordatorio()}</div>`}
function sigueDonde(){const l=S.last;let m;
 if(l&&byId[l]){const f=byId[l],c=CAPS[f.c-1];
  if(S.read[l]){const n=FL.slice(FL.indexOf(f)+1).find(x=>!S.read[x.id]);if(n)return{go:n.id,e:CEMB[n.c],t:n.t,m:'Ya leíste «'+f.t+'». Esta es la que sigue, en el capítulo '+n.c+'.'}}
  return{go:l,e:CEMB[f.c],t:f.t,m:'Capítulo '+f.c+' · ficha '+(f.i+1)+' de '+c.f.length+' · '+c.t}}
 if(l&&(m=/^copf-(\d+)$/.exec(l))){const p=COPPASOS.find(x=>x[0]===+m[1]);
  if(p)return{go:l,e:'people',t:p[2],m:'COPPAS · paso '+p[0]+' de 8 · '+(fichaLlena(p[10])?'la ficha '+p[10]+' ya está empezada':'falta escribir la ficha '+p[10])}}
 return null}
function pendientes(sig){const P=[],nl=msgNoLeidos();
 if(nl)P.push(['buzon','chat',nl===1?'Un mensaje sin leer':nl+' mensajes sin leer','En el buzón de la Pastoral Social']);
 const enCop=COPPASOS.some(x=>fichaLlena(x[10]))||Object.keys(S.evid||{}).some(k=>/^\d/.test(k))||/^copf-/.test(S.last||'');
 if(enCop){const p=COPPASOS.find(x=>!fichaLlena(x[10]));if(p&&!(sig&&sig.go==='copf-'+p[0]))P.push(['copf-'+p[0],'people','COPPAS · paso '+p[0]+' sin terminar',p[2]+'. Falta escribir la ficha '+p[10]+'.'])}
 const ev=CAPS.find(c=>readN(c.n)===c.f.length&&!evHecha(c.n));
 if(ev)P.push(['quiz-'+ev.n,'cards','Evaluarme en el capítulo '+ev.n,'Ya leíste completo «'+ev.t+'».']);
 const cm=CAPS.find(c=>readN(c.n)>0&&readN(c.n)<c.f.length&&!(sig&&sig.go.indexOf('f-'+c.n+'-')===0));
 if(cm){const k=cm.f.length-readN(cm.n);P.push(['cap-'+cm.n,CEMB[cm.n],'Terminar el capítulo '+cm.n,(k===1?'Te falta una ficha':'Te faltan '+k+' fichas')+' de «'+cm.t+'».'])}
 const rep=FL.filter(f=>S.box[f.id]&&S.box[f.id].d<=today()).length;
 if(rep)P.push(['tarjetas','cards',rep===1?'Una tarjeta para repasar hoy':rep+' tarjetas para repasar hoy','De las que ya has visto alguna vez.']);
 return P.slice(0,3)}
R.inicio=()=>{setTimeout(verHito,900);const L=LIT.hoy(),pal=palabraHoy(),lec=lecturasCache()[L.fecha]||null,T=stats();
 if(!S.ini){S.ini=Date.now();save()}
 const nueva=!S.last&&!Object.keys(S.read).length&&!COPPASOS.some(x=>fichaLlena(x[10])),primeros=Date.now()-S.ini<5*864e5;
 const sig=sigueDonde(),P=nueva?[]:pendientes(sig);
 return `<div class="hero"><div class="herot"><div><div class="eyebrow brandline"><img src="${LOGO_C}" alt="">Pastoral Social · Cáritas Diocesana</div><h1>Cuidar, servir y transformar</h1>${nueva?'<p>Doctrina Social, formación de los COPPAS y oración, para toda la comunidad de la Diócesis de Caldas.</p>':''}</div><button class="ic" data-go="buscar" aria-label="Buscar">${ic('find')}</button></div>
 ${scene(7,360)}</div>
 <div class="pad fade">
 ${sig?`<button class="card go sigue" data-go="${sig.go}"><span class="cemb">${emb(sig.e)}</span><span class="sgt"><span class="tag">Sigue donde ibas</span><h4>${esc(sig.t)}</h4><span class="meta">${esc(sig.m)}</span></span><i aria-hidden="true">→</i></button>`
 :!primeros?'':`<div class="card bienv"><span class="tag">${nueva?'Bienvenida':'Por dónde seguir'}</span><h3>${nueva?'Qué bueno que estés aquí':'Elige por dónde seguir'}</h3>${nueva?'<p>Esta aplicación acompaña a quienes sirven en la Pastoral Social: para aprender, para organizar el comité y para orar. No hay un orden obligado: empieza por lo que más te sirva hoy.</p>':''}
  <div class="stack">${[['f-1-0','book','Empezar a leer','La primera ficha: '+FL[0].t],['copquees','people','Armar o animar un comité','Qué es un COPPAS y su ruta en ocho pasos'],['orar','dove','Orar hoy','El santo del día, la Palabra y las oraciones']].map(liCard).join('')}</div></div>`}
 <div class="sec"><div class="row"><h3>Hoy</h3><span class="meta hoyf">${esc(L.dia)} ${L.diaNum} de ${esc(L.mes)}</span></div><div class="stack">
  ${fespCard()}${ritual(pal)}
  ${advCard()}
  ${tiemposCards()}
  ${semana()}
 </div></div>
 <div class="sec"><div class="row"><h3>Para hoy</h3><span class="meta">Desliza</span></div><div class="hrail" role="list">${(()=>{const hc=horaCard(),d=dueCards().length;return [hc,
  d?`<button class="card li" data-go="tarjetas"><span class="cemb">${emb('cards')}</span><span><h4>${d===1?'Una tarjeta para repasar':d+' tarjetas para repasar'}</h4><span class="meta">De lo que ya leíste. Vuelven espaciadas.</span></span></button>`:'',
  santoCard(false),datoCard(),/data-go="lectio"/.test(hc)?'':liCard(['lectio','book','Lectio divina de hoy',L.titulo+(lec&&lec.ev?' · '+lec.ev:'')]),
  !sig&&!primeros?liCard(['f-1-0','book','Leer la Doctrina Social','La primera ficha: '+FL[0].t]):'',
  !sig&&!primeros?liCard(['copquees','people','Armar o animar un comité','Qué es un COPPAS y su ruta en ocho pasos']):''].filter(Boolean).map(h=>`<div class="hcell" role="listitem">${h}</div>`).join('')})()}</div></div>
 ${nueva?'':`<div class="sec"><div class="row"><h3>Pendiente</h3><button class="lnk" data-go="avance">Mi camino · ${T.gen} %</button></div>${P.length?`<div class="stack">${P.map(liCard).join('')}</div>`:'<div class="card sem ok"><div style="font:calc(16.5px*var(--fs))/1.5 var(--read)">No tienes nada a medias. Buen momento para leer algo nuevo o para orar con calma.</div></div>'}</div>`}
 ${sello()}</div>`};
const VER='4.34';const VERV='1.0';
function fichaLlena(n){const f=COPFICHAS[+n-1];if(!f)return false;const v=(S.fich&&S.fich[f[0]])||{};return Object.keys(v).length>0}
function stats(){
 const totF=FL.length, leidas=FL.filter(f=>S.read[`f-${f.c}-${f.i}`]).length;
 const capsOk=CAPS.filter(c=>readN(c.n)===c.f.length).length;
 const ev=CAPS.filter(c=>evHecha(c.n)).length;
 const pasos=COPPASOS.filter(x=>fichaLlena(x[10])).length;
 const fichas=COPFICHAS.filter((f,i)=>fichaLlena(i+1)).length;
 const santos=Object.keys(S.read).filter(k=>/^santo-/.test(k)).length;
 const notas=Object.keys(S.notes||{}).filter(k=>S.notes[k]).length;
 const gen=Math.round((leidas/totF*0.55 + ev/CAPS.length*0.2 + pasos/8*0.25)*100);
 return {totF,leidas,capsOk,ev,pasos,fichas,santos,notas,gen};
}
function avanceDSI(){const T=stats();
 const sig=CAPS.find(c=>readN(c.n)<c.f.length);
 if(!T.leidas&&!T.ev&&!T.pasos)return `<button class="card avance arranque" data-go="f-1-0">
  <span class="cemb">${emb(CEMB[1])}</span>
  <span class="sgt"><span class="tag">Para empezar</span><h4>${esc(FL[0].t)}</h4>
   <span class="meta">Capítulo 1 · la primera de las ${CAPS[0].f.length} fichas. Son cortas: se leen en un par de minutos.</span></span><i aria-hidden="true">→</i></button>`;
 const fil=[['Fichas',T.leidas,T.totF],['Evaluaciones',T.ev,12],['COPPAS',T.pasos,8]];
 return `<button class="card avance" data-go="avance">
  <div class="ahead">
   <span class="aring">${ring(T.gen/100,T.gen+'%','Avance general '+T.gen+' por ciento')}</span>
   <span class="atxt"><span class="tag">Mi avance general</span>
    ${fil.map(f=>`<span class="afila"><b>${esc(f[0])}</b><i><s style="width:${Math.round(f[1]/f[2]*100)}%"></s></i><em>${f[1]}/${f[2]}</em></span>`).join('')}
   </span>
  </div>
  <span class="asig">${sig?'Sigue por el capítulo '+sig.n+': '+esc(sig.t):'Has recorrido los doce capítulos'}<i>→</i></span>
 </button>`}
const sello=()=>`<footer class="sello"><span class="chip-l"><img src="${LOGO_D}" alt="Escudo de la Diócesis de Caldas"><img src="${LOGO_P}" alt="Pastoral Social, Diócesis de Caldas"></span><span>Pastoral Social · Cáritas Diocesana de Caldas</span><span class="ver">Versión ${VERV}<i class="doh" title="DOH" aria-label="Sello del autor">DOH</i></span></footer>`;
const capCard=c=>{const r=readN(c.n);return `<button class="card cap" data-go="cap-${c.n}"><div class="cemb">${emb(CEMB[c.n])}</div><div style="flex:1;min-width:0"><h4>${esc(c.t)}</h4><div class="meta">DOCAT ${c.r} · ${r}/${c.f.length}</div><div class="bar"><i style="width:${r/c.f.length*100}%"></i></div></div></button>`};
R.temas=()=>hdr('Temas')+`<div class="pad fade"><p class="meta" style="margin:12px 0">Doce capítulos, en el orden del DOCAT.</p><div class="stack">${CAPS.map(capCard).join('')}</div></div>`;
function capView(n){const c=CAPS[n-1];return hdr('Capítulo '+n)+`<div class="banner">${scene(n*11+3,320,CEMB[n])}<div class="bt"><div class="eyebrow">Capítulo ${n} · DOCAT ${c.r}</div><h1>${esc(c.t)}</h1></div></div><div class="pad"><p class="ask" style="margin-top:14px">${esc(c.s)}</p><p class="reader" style="margin-top:6px">${esc(c.intro)}</p>${n===4?mapaP():''}${frCap(n)[0]?qc(frCap(n)[0]):''}<div class="btns" style="margin-bottom:16px"><button class="btn" data-go="sesion-${n}">Preparar sesión</button><button class="btn alt" data-go="quiz-${n}">Evaluarme</button></div><div class="stack">${c.f.map((f,i)=>`<button class="card li" data-go="f-${n}-${i}"><span class="dot ${S.read[`f-${n}-${i}`]?'y':''}">${S.read[`f-${n}-${i}`]?'✓':''}</span><span><h4>${esc(f[0])}</h4><span class="meta">${esc(f[1])}</span></span></button>`).join('')}</div></div>`}
function fichaView(id){const f=byId[id];if(S.last!==id){S.last=id;save()}const i=FL.indexOf(f),p=FL[i-1],n=FL[i+1],c=CAPS[f.c-1];
 const fav=S.fav[id];
 return hdr('Cap. '+f.c+' · '+c.t,undefined,`<button class="ic" id="fsz" aria-label="Cambiar tamaño de letra">${ic('text')}</button><button class="ic ${fav?'on':''}" id="fav" aria-label="${fav?'Quitar de guardados':'Guardar'}">${ic('star')}</button>`)+`<article class="pad art fade" style="padding-top:16px"><div class="eyebrow">${esc(src(f.d))}</div><h1>${esc(f.t)}</h1><p class="ask">${esc(f.q)}</p>${oir('ficha',()=>[f.t,f.q,f.k,...f.b])}<div class="key">${esc(f.k)}</div><div class="reader">${f.b.map(x=>`<p>${esc(x)}</p>`).join('')}</div>
 <div class="refs"><div><b>${/^\d/.test(f.d)?'En el DOCAT: preguntas':'Fuente:'}</b> ${esc(f.d)}</div><div><b>Para profundizar:</b> ${esc(f.o)}</div></div>
 <div class="btns" style="margin:16px 0"><button class="btn" id="rd">${S.read[id]?'Leído ✓':'Marcar como leído'}</button><button class="btn alt" data-q="${esc(f.t)}">Dudas sobre esto</button><button class="btn alt" id="shf">${compLbl()}</button></div>
 ${frCap(f.c).length?qc(frCap(f.c)[f.i%frCap(f.c).length]):''}<label class="meta" for="note">Mi nota personal</label><textarea id="note" placeholder="Qué me interpela, cómo lo llevaría a mi grupo...">${esc(S.notes[id]||'')}</textarea>
 <div class="pager" style="margin-top:14px">${p?`<button class="card" data-go="${p.id}"><small>Anterior</small>${esc(p.t)}</button>`:'<span></span>'}${n?`<button class="card" data-go="${n.id}"><small>Siguiente</small>${esc(n.t)}</button>`:'<span></span>'}</div></article>`}
function sesTxt(n){const c=CAPS[n-1],s=SES[n];return `*${c.t.toUpperCase()}*\nSesión del grupo · Capítulo ${n} del DOCAT (${c.r})\n\n*Objetivo:* ${s.obj}\n*Texto bíblico:* ${s.b} — ${s.bl}\n*Duración:* unas 2 horas y media\n\n*Materiales:*\n${s.mat.map(m=>'• '+m).join('\n')}\n\n*Momentos:*\n1. Acogida (10 min)\n2. Oración inicial (15 min): ${c.or}\n3. Tema central (40 min): ${c.intro}\n4. Dinámica (35 min): ${c.din}\n5. Plenaria (20 min): ${s.plen.join(' / ')}\n6. Compromiso (15 min): Cuidar: ${c.cp.c} · Servir: ${c.cp.s} · Transformar: ${c.cp.t}\n7. Revisar y celebrar (10 min)\n\nPastoral Social · Cáritas Diocesana de Caldas`}
// Los siete momentos de una sesión: [título, minutos, texto]. Los usan la guía del animador y el modo reunión.
function sesMom(n){const c=CAPS[n-1],s=SES[n];return [["Acogida y ambientación",10,"Recibe a cada persona por su nombre, con música suave de fondo. Ubica el espacio en círculo, con la Biblia y una vela en el centro. Mientras llegan, conversa informalmente: la sesión empieza desde el saludo."],
 ["Oración inicial",15,c.or+" Después, alguien proclama "+s.b+": "+s.bl+" Se deja un minuto de silencio y cada uno repite en voz alta la palabra o frase que le tocó el corazón."],
 ["Tema central",40,c.intro+" Desarrolla estas ideas, abriendo cada ficha en la app si ayuda:"],
 ["Dinámica",35,c.din],
 ["Plenaria",20,"En círculo, sin corregir las respuestas, se conversa: "+s.plen.join(" Luego: ")],
 ["Compromiso de acción",15,"Cada participante elige y escribe un compromiso en su tarjeta. Propuestas del itinerario:"],
 ["Revisar y celebrar",10,"Dos preguntas rápidas: ¿qué me llevo? y ¿qué mejoraría del encuentro? Se anota lo dicho para la próxima vez. Se termina con un canto o con la oración del líder social, dando gracias."]]}
function sesion(n){const c=CAPS[n-1],s=SES[n];
 const M=sesMom(n);
 return hdr('Sesión · Cap. '+n)+`<div class="banner">${scene(n*31+7,320,CEMB[n])}<div class="bt"><div class="eyebrow">Guía del animador</div><h1>${esc(c.t)}</h1></div></div><div class="pad fade" style="padding-top:14px">
 <div class="meta2"><span>${emb('time')}≈ 2 h 30 min</span><span>${emb('people')}Grupo en círculo</span><span>${emb('book')}DOCAT ${c.r}</span></div>
 <div class="key" style="margin-top:12px"><span class="tag">Objetivo</span><br>${esc(s.obj)}</div>
 <div class="card"><span class="tag">Palabra de Dios · ${esc(s.b)}</span><div style="font:italic 500 calc(18px*var(--fs))/1.4 var(--read);margin-top:4px">${esc(s.bl)}</div></div>
 <div class="sec"><h3>Materiales</h3><div class="card stack" style="gap:6px">${s.mat.map((m,i)=>`<label class="chk"><input type="checkbox" data-mat="${n}-${i}" ${S.mat&&S.mat[n+'-'+i]?'checked':''}><span>${esc(m)}</span></label>`).join('')}</div></div>
 <div class="sec"><h3>Momentos del encuentro</h3><div class="stack">${M.map((m,i)=>`<div class="card moment"><div class="n">${i+1}</div><div style="flex:1;min-width:0"><div class="row"><h4>${m[0]}</h4><span class="tmin">${m[1]} min</span></div><p>${esc(m[2])}</p>${i===2?`<div class="stack" style="margin-top:9px">${c.f.slice(0,4).map((f,j)=>`<button class="card mini" data-go="f-${n}-${j}"><b>${esc(f[0])}</b><span class="meta">${esc(f[2])}</span></button>`).join('')}</div>`:''}${i===5?`<div class="qs" style="margin-top:8px"><div><span class="tag">Cuidar</span> ${esc(c.cp.c)}</div><div><span class="tag">Servir</span> ${esc(c.cp.s)}</div><div><span class="tag">Transformar</span> ${esc(c.cp.t)}</div></div>`:''}</div></div>`).join('')}</div></div>
 <button class="card go reuin" data-go="reu-s-${n}"><span class="cemb">${emb('people')}</span><span><h4>Abrir en modo reunión</h4><span class="meta">Un momento a la vez, con letra grande y reloj. Para proyectar o pasar el teléfono en el círculo.</span></span></button>
 <div class="btns" style="margin-top:14px"><button class="btn" id="shses" data-n="${n}">${compLbl('Copiar para WhatsApp')}</button><button class="btn alt" data-go="quiz-${n}">Evaluar al grupo</button></div>
 <button class="btn alt" style="width:100%;margin-top:8px" data-go="metodo">Ver el método pastoral</button>${sello()}</div>`}
const STOP=new Set('que qué cual cuál como cómo para por con sin una uno unos unas los las del las el la lo de en y o a al es son ser se si sí no mi mis me yo tu tus su sus le les muy mas más pero porque dice iglesia doctrina social dsi hay puedo debo debe puede hacer tiene tengo esto esta este eso esa sobre cuando donde quien quién'.split(' ').map(s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'')));
const SYN={plata:'dinero',sueldo:'salario',patron:'empresa',jefe:'empresa',guerrilla:'violencia',paramilitares:'violencia',ambiente:'ecologia',medioambiente:'ecologia',venezolano:'migrante',venezolanos:'migrantes',extranjero:'migrante',curas:'sacerdote',cura:'sacerdote',ia:'inteligencia',rico:'riqueza',ricos:'riqueza',votar:'voto',politico:'politica',comunista:'comunismo',socialista:'comunismo',pobre:'pobres',subsidiariedad:'subsidiaridad',subsidiaridad:'subsidiariedad',papeleo:'tramites'};
const toks=s=>norm(s).split(/[^a-zñ0-9]+/).filter(w=>w.length>1&&!STOP.has(w));
const same=(a,b)=>{const n=Math.max(4,Math.min(a.length,b.length)-2);return a===b||(a.length>=4&&b.length>=4&&a.slice(0,n)===b.slice(0,n))};
let IDX=null,FIDX=null;
function idxDudas(){if(IDX)return;IDX=DUDAS.map(d=>({d,h:toks(d[0]+' '+(d[4]||'')),b:toks(d[1])}));FIDX=FL.map(f=>({f,h:toks(f.t+' '+f.q+' '+f.k),b:toks(f.b.join(' '))}))}
function matchDudas(q){idxDudas();let T=toks(q);T=[...new Set(T.flatMap(w=>SYN[w]?[w,SYN[w]]:[w]))];if(!T.length)return{d:[],f:[]};
 const N=IDX.length,idf={};T.forEach(w=>{const df=IDX.filter(e=>e.h.some(x=>same(w,x))).length;idf[w]=Math.log(1+N/(1+df))/Math.log(1+N)});
 const sc=e=>{let s=0,hits=0;T.forEach(w=>{const a=e.h.some(x=>same(w,x)),b=e.b.some(x=>same(w,x));if(a){s+=2+4*idf[w];hits++}else if(b){s+=idf[w];hits++}});return s+(hits/T.length)*2};
 const rank=(A,min)=>A.map(e=>[sc(e),e]).filter(x=>x[0]>=min).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
 return{d:rank(IDX,4).slice(0,5).map(e=>e.d),f:rank(FIDX,4).slice(0,3).map(e=>e.f)}}
const CRISIS=/suicid|matarme|quitarme la vida|hacerme da|no quiero vivir|no quiero seguir|ganas de morir|autolesi|cortarme|desaparecer/;
const dudaCard=(d,open)=>`<details ${open?'open':''}><summary>${esc(d[0])}</summary><p>${esc(d[1])}</p><div class="meta">${esc(d[2])}</div></details>`;
let dq='',dcat='';
function dudaRes(){const q=dq.trim();if(q.length<3)return '';
 let h='';if(CRISIS.test(norm(q)))h+=`<div class="card crisis"><span class="tag">No estás solo</span><div style="font:17px/1.45 var(--read);margin-top:3px">Lo que sientes importa. Busca ahora a una persona de confianza y no te quedes a solas con esto. En Colombia puedes llamar a la línea de salud mental 106; en Antioquia, a Salud para el Alma, 604 440 7649. Si hay peligro inmediato, marca 123.</div></div>`;
 const m=matchDudas(q);
 if(!m.d.length&&!m.f.length)return h+`<p class="empty">Aún no tengo una respuesta preparada para esa duda. Prueba con otras palabras, por ejemplo «salario» o «perdón», o busca en las categorías.</p>`;
 return h+`<div class="stack">${m.d.map((d,i)=>dudaCard(d,i===0)).join('')}</div>${m.f.length?`<div class="sec" style="margin-top:14px"><span class="tag">Para leer más</span><div class="stack" style="margin-top:6px">${m.f.map(f=>`<button class="card" data-go="${f.id}"><h4 style="margin:0;font:600 17px var(--ui)">${esc(f.t)}</h4><span class="meta">${esc(f.k)}</span></button>`).join('')}</div></div>`:''}`}
function dudaList(){const cs=dcat?[dcat]:DCATS;return cs.map(c=>`<div class="sec" style="margin-top:18px"><h3 style="font-size:21px">${esc(c)}</h3><div class="stack">${DUDAS.filter(d=>d[3]===c).map(d=>dudaCard(d)).join('')}</div></div>`).join('')}
R.preguntar=()=>hdr('Dudas')+`<div class="pad" style="padding-top:12px"><label class="meta" for="dq">Escribe tu duda con tus palabras</label><input type="search" id="dq" placeholder="Ej.: ¿un cristiano puede ser rico?" value="${esc(dq)}"><div id="dres" style="margin-top:12px">${dudaRes()}</div>
 <div class="sec"><div class="chips" style="margin-top:2px"><button class="chip ${dcat?'':'sel'}" data-cat="">Todas (${DUDAS.length})</button>${DCATS.map(c=>`<button class="chip ${dcat===c?'sel':''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div><div id="dlist">${dudaList()}</div></div></div>`;
R.repaso=()=>{const d=dueCards().length;return hdr('Repasar')+`<div class="pad fade" style="padding-top:14px"><button class="card" data-go="tarjetas" style="background:var(--pine);color:#f3efe1;border:0"><span class="eyebrow" style="color:#e3bc72">Tarjetas</span><h1 style="font-size:27px;margin:4px 0">${d} para hoy</h1><span style="color:#d3dccf;font-size:15px">Las que dominas vuelven cada vez más tarde.</span></button>
 <div class="sec"><h3>Evaluaciones</h3><div class="stack"><button class="card li" data-go="quiz-0"><span class="num" style="font-size:24px">★</span><span><h4>Mezcla general</h4><span class="meta">10 preguntas de todos los capítulos${S.best[0]!=null?` · mejor: ${S.best[0]}/10`:''}</span></span></button><button class="card li" data-go="quiz-13"><span class="cemb">${emb('time')}</span><span><h4>Historia de la Doctrina Social</h4><span class="meta">${HQ.length} preguntas${S.best[13]!=null?` · mejor: ${S.best[13]}/${HQ.length}`:''}</span></span></button>${CAPS.map(c=>`<button class="card li" data-go="quiz-${c.n}"><span class="cemb">${emb(CEMB[c.n])}</span><span><h4>${esc(c.t)}</h4><span class="meta">${c.q.length} preguntas${S.best[c.n]!=null?` · mejor: ${S.best[c.n]}/${c.q.length}`:''}</span></span></button>`).join('')}</div></div></div>`};
let deck=null,side=0;
const IV=[1,3,7,21,60];
R.tarjetas=()=>{if(!deck||!deck.length){deck=shuffle(dueCards()).slice(0,12);side=0}
 if(!deck.length)return hdr('Tarjetas')+`<div class="pad"><div class="card" style="margin-top:14px"><h3>Todo al día</h3><p class="meta">No tienes tarjetas pendientes. Vuelve mañana o haz una evaluación.</p></div></div>`;
 const f=deck[0];return hdr('Tarjetas · faltan '+deck.length)+`<div class="pad fade" style="padding-top:14px"><button class="card flash" id="flip"><small>${side?'Idea clave':'Cap. '+f.c+' · toca para ver'}</small><span>${esc(side?f.k:f.q)}</span>${side?`<small>${esc(src(f.d))}</small>`:''}</button>${side?`<div class="btns" style="margin-top:10px"><button class="btn alt" id="again">Repasar pronto</button><button class="btn" id="know">Lo sé</button></div><button class="lnk" style="margin-top:12px;display:block" data-go="${f.id}">Leer la ficha completa</button>`:''}</div>`};
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let Q=null;
function startQuiz(n){const pool=n===13?HQ:n?CAPS[n-1].q:[...CAPS.flatMap(c=>c.q),...HQ];const qs=shuffle(pool).slice(0,n?pool.length:10).map(q=>{const o=shuffle(q[1].map((t,i)=>({t,ok:i===q[2]})));return{p:q[0],o,e:q[3]}});Q={n,qs,i:0,ok:0,pick:null}}
function quizView(n){if(!Q||Q.n!==n)startQuiz(n);const back=n===13?'historia':n?'cap-'+n:'repaso';
 if(Q.i>=Q.qs.length){const t=Q.qs.length;if(S.best[n]==null||Q.ok>S.best[n]){S.best[n]=Q.ok;save()}return hdr('Resultado',back)+`<div class="pad fade" style="padding-top:18px"><div class="card" style="text-align:center"><div class="num" style="width:auto;font-size:64px">${Q.ok}/${t}</div><p>${Q.ok/t>=.8?'Muy bien: ya puedes explicárselo a tu grupo.':Q.ok/t>=.5?'Vas en camino. Repasa las fichas que dudaste.':'Vale la pena releer este tema con calma.'}</p></div><div class="btns" style="margin-top:12px"><button class="btn" id="redo">Repetir</button><button class="btn alt" data-go="${back}">Volver</button></div></div>`}
 const q=Q.qs[Q.i],done=Q.pick!==null;
 return hdr(`Pregunta ${Q.i+1} de ${Q.qs.length}`,back)+`<div class="pad fade" style="padding-top:14px"><div class="bar" style="margin:0 0 14px"><i style="width:${Q.i/Q.qs.length*100}%"></i></div><h1 style="font-size:24px;margin-bottom:14px">${esc(q.p)}</h1><div class="stack">${q.o.map((o,i)=>`<button class="opt ${done?(o.ok?'ok':i===Q.pick?'no':''):''}" data-o="${i}" ${done?'disabled':''}>${esc(o.t)}</button>`).join('')}</div>${done?`<div class="key" style="margin-top:14px;font-weight:500">${esc(q.e)}</div><button class="btn" style="width:100%" id="nxt">${Q.i+1<Q.qs.length?'Siguiente':'Ver resultado'}</button>`:''}</div>`}
R.dsi=()=>hdr('Doctrina Social')+`<div class="banner">${scene(404,320,'book')}<div class="bt"><div class="eyebrow">Para estudiar y preparar</div><h1>Doctrina Social de la Iglesia</h1></div></div><div class="pad fade" style="padding-top:14px">${avanceDSI()}<div class="stack">${[['temas','Temas','Los 12 capítulos, '+FL.length+' fichas','book'],['preguntar','Dudas','88 preguntas frecuentes por categorías','chat'],['repaso','Repasar','Tarjetas y evaluaciones','cards'],['historia','Historia','Diez etapas, del Éxodo a hoy','time'],['documentos','Documentos','De Rerum novarum a hoy','scale'],['metodo','Método pastoral','Ver, juzgar, actuar, revisar, celebrar','compass'],['frases','Frases','Palabras de santos y papas','quote'],['testigos','Testigos','Quienes la vivieron','people'],['glosario','Glosario','Términos clave','libro'],['novedades','Lo nuevo','Actualizaciones desde 2016','star']].map(x=>`<button class="card li" data-go="${x[0]}"><span class="cemb">${emb(x[3])}</span><span><h4>${esc(x[1])}</h4><span class="meta">${esc(x[2])}</span></span></button>`).join('')}</div>${sello()}</div>`;
R.mas=()=>hdr('Más')+`<div class="pad fade" style="padding-top:12px"><div class="card apar"><span class="tag">Apariencia</span><span class="meta" style="display:block;margin-top:2px">Automática sigue el modo claro u oscuro de tu teléfono.</span><div class="seg" role="radiogroup" aria-label="Apariencia" style="margin-top:8px">${[['auto','Automática'],['claro','Clara'],['oscuro','Oscura']].map(t=>`<button class="${(S.tema||'auto')===t[0]?'sel':''}" data-tema="${t[0]}" role="radio" aria-checked="${(S.tema||'auto')===t[0]}">${t[1]}</button>`).join('')}</div></div><div class="stack" style="margin-top:10px">${[['buzon','Buzón',(msgNoLeidos()?msgNoLeidos()+' mensaje'+(msgNoLeidos()>1?'s':'')+' sin leer':'Avisos de la Pastoral Social'),'chat'],['fechas','Fechas especiales','Saludos para compartir: Navidad, Velitas, Día de la Madre…','star'],['diocesis','Nuestra Diócesis','Caldas: historia, obispos y territorio','church'],['diario','Mi diario',Object.keys(S.diario||{}).length?Object.keys(S.diario).length+' días escritos':'Una línea al día, solo para ti','book'],['guardados','Mis guardados y notas',Object.keys(S.fav).length+' guardados','star'],['siglas','Siglas y fuentes','Cómo leer las citas','libro'],['privacidad','Privacidad','Qué guarda y qué no guarda','heart']].map(x=>`<button class="card li" data-go="${x[0]}"><span class="cemb">${emb(x[3])}</span><span><h4>${esc(x[1])}</h4><span class="meta">${esc(x[2])}</span></span></button>`).join('')}</div>${sello()}</div>`;
R.documentos=()=>hdr('Documentos')+`<div class="pad fade" style="padding-top:12px"><div class="stack">${PERIODOS.map(p=>`<div class="sec" style="margin-top:10px"><h3 style="font-size:21px">${p[2]}</h3><p class="meta" style="margin:2px 0 8px">${p[3]}</p><div class="stack">${DOCS.filter(d=>d[0]>=p[0]&&d[0]<p[1]).map(d=>`<div class="card tl" id="doc-${DOCS.indexOf(d)}"><span class="y">${d[0]}</span><h4>${esc(d[1])}</h4><div class="meta">${esc(d[3])} · ${esc(d[4])} · ${esc(d[2])}</div>${trad(d[1])}<div style="margin-top:4px;font:16px/1.4 var(--read)">${esc(d[5])}</div>${d[6]?`<a class="lnk" href="${d[6]}" target="_blank" rel="noopener">Leer el texto</a>`:''}</div>`).join('')}</div></div>`).join('')}</div></div>`;
R.novedades=()=>hdr('Después del DOCAT')+`<div class="pad fade" style="padding-top:12px"><p class="meta">El DOCAT es de 2016. Esto es lo que debes tener presente hoy.</p><div class="stack">${NUEVO.map(n=>`<div class="card"><span class="tag">${esc(n[0])}</span><div style="font:17px/1.45 var(--read);margin-top:3px">${esc(n[1])}</div></div>`).join('')}</div></div>`;
R.metodo=()=>hdr('Método pastoral')+`<div class="pad fade" style="padding-top:12px">${cicloM()}<div class="stack" style="margin-top:12px">${METODO.map((m,i)=>`<div class="card moment"><div class="n">${i+1}</div><div><h4>${m[0]}</h4><p>${esc(m[1])}</p><div class="meta" style="margin-top:5px">${esc(m[2])}</div></div></div>`).join('')}</div><div class="card" style="margin-top:12px"><span class="tag">Itinerario</span><div style="font:17px/1.45 var(--read);margin-top:3px">Cuidar forma el ser en lo espiritual, humano, doctrinal y comunitario. Servir es acción solidaria gratuita. Transformar es cambiar relaciones y estructuras desde el Evangelio.</div></div></div>`;
R.glosario=()=>hdr('Glosario')+`<div class="pad fade" style="padding-top:12px"><div class="stack">${GLOS.map((g,i)=>`<div class="card" id="glo-${i}"><h4 style="margin:0;font:600 17px var(--ui)">${esc(g[0])}</h4><div style="font:16px/1.4 var(--read)">${esc(g[1])}</div></div>`).join('')}</div></div>`;
R.testigos=()=>hdr('Testigos')+`<div class="pad fade" style="padding-top:12px"><div class="stack">${TESTIGOS.map((g,i)=>`<div class="card" id="tes-${i}"><h3 style="font-size:20px"><span class="med" style="vertical-align:3px;margin-right:8px">${esc(g[0].replace(/^(San|Santa|Beato|Fray)\s+/,'')[0])}</span>${esc(g[0])}</h3><div style="font:16px/1.45 var(--read);margin-top:3px">${esc(g[1])}</div></div>`).join('')}</div></div>`;
R.guardados=()=>{const fs=Object.keys(S.fav).filter(k=>byId[k]),ns=Object.keys(S.notes).filter(k=>S.notes[k]&&byId[k]);return hdr('Mis guardados')+`<div class="pad fade" style="padding-top:12px">${!fs.length&&!ns.length?'<p class="empty">Toca la estrella en una ficha para guardarla, o escribe una nota al final de ella.</p>':''}<div class="stack">${fs.map(k=>`<button class="card" data-go="${k}"><h4 style="margin:0;font:600 17px var(--ui)">${esc(byId[k].t)}</h4><span class="meta">${esc(byId[k].k)}</span></button>`).join('')}</div>${ns.length?`<div class="sec"><h3>Notas</h3><div class="stack">${ns.map(k=>`<button class="card" data-go="${k}"><span class="tag">${esc(byId[k].t)}</span><div style="font:16px/1.4 var(--read);white-space:pre-wrap">${esc(S.notes[k])}</div></button>`).join('')}</div></div>`:''}</div>`};
R.privacidad=()=>hdr('Privacidad')+`<div class="pad fade" style="padding-top:12px"><p class="reader">Esta aplicación no recoge información de nadie. Aquí está el detalle, según la Ley 1581 de 2012.</p><div class="stack">${PRIV.map(p=>`<div class="card"><h4 style="margin:0 0 4px;font:600 17px var(--ui)">${esc(p[0])}</h4><div style="font:calc(16.5px*var(--fs))/1.45 var(--read)">${esc(p[1])}</div></div>`).join('')}</div>${sello()}</div>`;
R.siglas=()=>hdr('Siglas y fuentes')+`<div class="pad fade reader" style="padding-top:12px;font-size:16px"><p>La numeración del DOCAT sigue la edición de Paulus (2016), de 328 preguntas. Algunas ediciones en español numeran de otra manera, sobre todo en los temas de bioética.</p><p>Los textos son una explicación propia, no una traducción literal del libro. Para el texto exacto, acude al DOCAT o a los documentos enlazados.</p><p>Las frases del Evangelio del día vienen de La Biblia en Español Sencillo (AudioBiblia.org), una traducción actual de dominio público, revisada y ajustada al vocabulario de la Biblia católica y del leccionario (por ejemplo «conviértanse», «Evangelio», «publicanos», «llena de gracia», «sábado»); las referencias siguen el leccionario romano.</p><p><b>Se apoya en:</b> DOCAT; Guía de estudio DOCAT (SEPI/CRS); Compilado DOCAT y Resumen DSI (Universidad Católica de Salta); Formación continua para equipos de Cáritas (Cáritas Asturias); y los documentos del Magisterio citados.</p><p>${esc(SIGLAS)}</p>${sello()}</div>`;
let term='',sver='',sT=null;
/* ================= BUSCADOR GLOBAL =================
   Un solo índice sobre todo el contenido. Se arma la primera vez que alguien busca (no en el arranque)
   y reutiliza el emparejamiento de Dudas: STOP, SYN, same() y pesos IDF. */
const STOPG=new Set([...STOP].filter(w=>!['iglesia','doctrina','social','dsi'].includes(w)));
const toksG=s=>norm(s).split(/[^a-zñ0-9]+/).filter(w=>w.length>1&&!STOPG.has(w));
const TIPOS={adv:'Día del Adviento',sec:'Sección de la app',cap:'Capítulo',ficha:'Ficha',duda:'Duda',santo:'Santo',paso:'Paso del COPPAS',cficha:'Ficha del COPPAS',caso:'Caso para practicar',oracion:'Oración',rosario:'Rosario',novena:'Día de la novena',crucis:'Estación del Vía Crucis',lucis:'Estación del Vía Lucis',sesion:'Sesión para el grupo',doc:'Documento',era:'Historia',glos:'Glosario',testigo:'Testigo',frase:'Frase'};
const SECC=[['temas','Temas de la Doctrina Social','Los doce capítulos, en el orden del DOCAT',[]],['preguntar','Dudas','Preguntas frecuentes por categorías',DCATS],['repaso','Repasar','Tarjetas y evaluaciones',['quiz examen evaluarme evaluación']],['historia','Historia de la Doctrina Social','Diez etapas, del Éxodo a hoy',[]],['documentos','Documentos','De Rerum novarum a hoy',['encíclicas magisterio']],['metodo','Método pastoral','Ver, juzgar, actuar, revisar, celebrar',METODO.map(m=>m.join(' '))],['frases','Frases','Palabras de santos y papas',[]],['testigos','Testigos','Quienes la vivieron',[]],['glosario','Glosario','Términos clave',[]],['novedades','Lo nuevo','Actualizaciones desde 2016',NUEVO.map(n=>n.join(': '))],['avance','Mi camino','Lo que llevo leído, evaluado y trabajado',['avance progreso']],
 ['coppas','COPPAS','Comité Parroquial de Pastoral Social',[COPID.que]],['copquees','¿Qué es un COPPAS?','Qué es, qué no es y cómo usar la ruta',[COPID.por,...COPID.es,...COPID.noes]],['copruta','La ruta del COPPAS, paso a paso','Ocho pasos, uno por reunión',[]],['copfichas','Nuestras cinco fichas','Lo que el comité va escribiendo',[]],['copcasos','Casos para practicar','Cuatro situaciones para conversar en grupo',[]],['copcuidado','Cuidado y límites','El semáforo y los acuerdos del equipo',[...COPCUID.sem.map(s=>s[0]+': '+s[1]),...COPCUID.ac,...COPCUID.ro]],
 ['aguinaldos','Novena de Aguinaldos','Del 16 al 24 de diciembre',['novena navidad gozos villancicos pesebre niño dios',...AGUI.dias.map(d=>d[1])]],['tiempos','Devociones del año','Devociones de cada tiempo y fechas de los próximos años',['cuaresma semana santa pascua pentecostés espíritu santo difuntos navidad ceniza ascensión corpus cristo rey fechas calendario próximos años ciclo']],['lectio','Lectio divina de hoy','Cinco pasos sobre el Evangelio del día',['evangelio lecturas biblia',...LECTIO5.map(l=>l[0]+'. '+l[3])]],['rosario','Santo Rosario','Los veinte misterios y cómo se reza',['rezar rosario',...ROSCOMO]],['viacrucis','Vía Crucis','Catorce estaciones con mirada social',['cuaresma viernes santo']],['vialucis','Vía Lucis','El camino de la luz, para la Pascua',[VIALUCIS.intro]],['oraciones','Oraciones','Las de siempre, a la mano',[]],['orsit','Oraciones para cada situación','Visita, duelo, emergencia, reunión',[]],['novena','Novena del Buen Samaritano','Nueve días, uno por cada principio',[NOVENA.intro,NOVENA.oracion]],['esquemas','Oración para reuniones','Ocho esquemas breves',[]],['adoracion','Media hora de adoración','Guía paso a paso ante el Santísimo',[ADORACION.intro,...ADORACION.pasos.map(x=>x[1]+'. '+x[2])]],['examen','Examen de conciencia','Para revisar el día o antes de confesarse',['confesión',EXAMEN.intro,...EXAMEN.bloques.flatMap(b=>[b[0],...b[1]])]],['coronilla','Coronilla de la Misericordia','Por los enfermos y los que agonizan',[CORONILLA.intro,...CORONILLA.pasos]],['anolit','El año litúrgico','Qué se celebra y cuándo',['adviento navidad cuaresma semana santa pascua pentecostés tiempo ordinario']],['santoral','Santoral','Santos y fiestas, con su vida',[]],
 ['buzon','Buzón','Avisos de la Pastoral Social',['mensajes avisos']],['fechas','Fechas especiales','Saludos para compartir',['saludo felicitación imagen velitas inmaculada navidad año nuevo madre padre reyes pascua '+FESP.map(e=>e[1]).join(' ')]],['diocesis','Nuestra Diócesis','Caldas: historia, obispos y territorio',[DIO.res,DIO.mun.join(', '),DIO.munx,...DIO.ob.map(o=>o.join(' ')),...DIO.tl.map(x=>x[0]+': '+x[1])]],['guardados','Mis guardados y notas','Lo que marqué con la estrella y lo que escribí',[]],['siglas','Siglas y fuentes','Cómo leer las citas',[]],['privacidad','Privacidad','Qué guarda y qué no guarda',PRIV.map(p=>p.join(': '))]];
let GI=null;
function gidx(){if(GI)return GI;const E=[],V=new Set();
 // tp tipo · t título · sub renglón de apoyo · go ruta · foco id del bloque dentro de la pantalla · h palabras de cabecera · x textos del cuerpo
 const add=(tp,t,sub,go,h,x,foco,d)=>{x=x.filter(Boolean);const e={tp,t,sub,go,foco:foco||'',x,d,n:toksG(t).length||1,tt:new Set(toksG(t)),h:new Set(toksG(t+' '+h)),b:new Set(toksG(x.join(' ')))};e.h.forEach(w=>V.add(w));e.b.forEach(w=>V.add(w));E.push(e)};
 SECC.forEach(s=>add('sec',s[1],s[2],s[0],s[2],s[3]));
 CAPS.forEach(c=>add('cap',c.t,'Capítulo '+c.n+' · DOCAT '+c.r,'cap-'+c.n,c.s,[c.intro]));
 FL.forEach(f=>add('ficha',f.t,f.k,f.id,f.q+' '+f.k,[...f.b,f.o]));
 DUDAS.forEach(d=>add('duda',d[0],d[3],'preguntar',d[4]||'',[d[1],d[2]],'',d));
 SANTOS.forEach((s,i)=>{const v=SVIDA[s[2]]||{};add('santo',s[2],s[3]+' · '+s[1]+' de '+MES[s[0]-1],'santo-'+i,s[3],[s[4],...(v.v||[]),(v.f||[])[0],v.s,v.o,v.d])});
 COPPASOS.forEach(p=>add('paso',p[2],'Paso '+p[0]+' de 8 · '+p[3],'copf-'+p[0],p[3],[...p[4],p[5],p[6].join('. '),...p[7].map(x=>x[1]),p[8],p[9],...(p[0]===3?COPPRIN.map(x=>x.join('. ')):[]),...(p[0]===5?COPMOD.map(x=>x.join('. ')):[]),...(p[0]===2?[...COPESC.p,COPESC.n,...COPESC.o]:[]),...(p[0]===6?[...COPPLAN.d.map(x=>x.join(': ')),COPPLAN.ej]:[])]));
 COPFICHAS.forEach((f,i)=>add('cficha',f[1],'Ficha '+(i+1)+' de 5 · '+f[2],'copfi-'+(i+1),'',f[3]));
 COPCASOS.forEach((c,i)=>add('caso',c[1],'Caso '+c[0]+' · ficticio, para conversar','copcasos','',[c[2],...c[3],c[4]],'caso-'+i));
 ORAC.forEach((o,i)=>add('oracion',o[0],o[1],'oraciones',o[1],[o[2]],'or-'+i));
 ORSIT.forEach((o,i)=>add('oracion',o[0],'Para cada situación','orsit',o[1],[o[2]],'os-'+i));
 ESQ.forEach((e,i)=>add('oracion',e[0],'Oración para reuniones · '+e[2],'esquemas','',e[3],'esq-'+i));
 ROSARIO.forEach((g,i)=>add('rosario','Misterios '+g[0].toLowerCase(),g[1]+' · '+g[2],'ros-'+i,'rosario '+g[2],g[4].map(m=>m.join('. '))));
 ADVIENTO.dias.forEach((d,j)=>add('adv','Día '+(j+1)+': '+d.t,'Adviento · '+d.lit+' · '+d.cita,'adv-'+(j+1),'adviento corona velas',[d.lee,d.medita,d.sirve,d.ora,d.ant||'']));
 NOVENA.dias.forEach(d=>add('novena','Día '+d[0]+': '+d[1],'Novena del Buen Samaritano · '+d[2],'nov-'+d[0],'novena samaritano',[d[3],d[4],d[5]]));
 VIACRUCIS.forEach((e,i)=>add('crucis',e[0],'Estación '+(i+1)+' de 14','viacrucis','via crucis',[e[1],e[2]],'b-'+i));
 VIALUCIS.e.forEach((e,i)=>add('lucis',e[0],'Estación '+(i+1)+' de 14','vialucis','via lucis',[e[1],e[2],e[3]],'b-'+i));
 CAPS.forEach(c=>{const s=SES[c.n];if(s)add('sesion','Sesión: '+c.t,'Guía del animador · capítulo '+c.n,'sesion-'+c.n,'reunion encuentro grupo',[s.obj,s.b+' '+s.bl,...s.mat,...s.plen,c.din,c.or])});
 DOCS.forEach((d,i)=>add('doc',d[1],d[0]+' · '+d[3]+' · '+d[4],'documentos',d[2]+' '+d[3]+' '+((TRAD[d[1]]||[])[0]||''),[d[5]],'doc-'+i));
 ERAS.forEach((e,i)=>add('era',e[0],'Historia · '+e[1],'era-'+i,e[1]+' '+e[3],[e[3],...e[4].map(x=>x[0]+': '+x[1]),e[5]]));
 GLOS.forEach((g,i)=>add('glos',g[0],g[1],'glosario','',[g[1]],'glo-'+i));
 TESTIGOS.forEach((g,i)=>add('testigo',g[0],'Testigo de la Doctrina Social','testigos','',[g[1]],'tes-'+i));
 FR.forEach(q=>add('frase',q[1],q[2],'frases',q[2],[q[3]],'',q));
 return GI={E,V:[...V]}}
function buscarG(q){const G=gidx();let T=toksG(q);T=[...new Set(T.flatMap(w=>SYN[w]?[w,SYN[w]]:[w]))];if(!T.length)return [];
 const base=toksG(q),need=base.length<=2?base.length:Math.ceil(base.length*.6),N=G.E.length,qn=norm(q).trim();
 // por cada palabra buscada, qué palabras del vocabulario se le parecen (se calcula una vez, no por entrada)
 const M=T.map(w=>G.V.filter(x=>same(w,x)&&Math.abs(w.length-x.length)<=5));
 const inS=(S,m)=>{for(let i=0;i<m.length;i++)if(S.has(m[i]))return true;return false};
 const idf=M.map(m=>{let df=0;for(const e of G.E)if(inS(e.h,m))df++;return Math.log(1+N/(1+df))/Math.log(1+N)});
 // un sinónimo cuenta para la misma palabra que escribió la persona
 const grp=T.map(w=>{const i=base.indexOf(w);return i>=0?i:base.findIndex(b=>SYN[b]===w)});
 const out=[];
 for(const e of G.E){let s=0,cab=0;const ok=new Set();
  const pt={};   // la palabra y su sinónimo no suman dos veces: cuenta la que mejor empareja
  T.forEach((w,i)=>{let v=0;if(inS(e.h,M[i])){v=2+4*idf[i]+(e.h.has(w)?2:0);cab++}else if(inS(e.b,M[i]))v=idf[i];
   if(v){ok.add(grp[i]);pt[grp[i]]=Math.max(pt[grp[i]]||0,v)}});
  if(ok.size<need)continue;for(const k in pt)s+=pt[k];
  let enT=0;T.forEach((w,i)=>{if(inS(e.tt,M[i]))enT++});s+=3*Math.min(1,enT/e.n);   // premia el título que es justo lo buscado
  s+=ok.size/base.length*2;if(qn.length>3&&norm(e.t).includes(qn))s+=4;
  out.push({e,s,cab,m:M.flat()})}
 return out.sort((a,b)=>b.s-a.s)}
// Si la palabra solo aparece en el cuerpo, se muestra el trozo donde está en vez del renglón de apoyo.
function recorte(r){if(r.cab||!r.e.x.length)return r.e.sub;
 for(const x of r.e.x){const n=norm(x);for(const w of r.m){const i=n.indexOf(w);if(i>=0&&(i===0||/[^a-zñ0-9]/.test(n[i-1]))){
  if(x.length<=150)return x;let a=Math.max(0,i-60);if(a>0){const sp=x.indexOf(' ',a);a=sp>=0&&sp<i?sp+1:a}
  let b=Math.min(x.length,a+150);if(b<x.length){const sp=x.lastIndexOf(' ',b);if(sp>i)b=sp}
  return (a>0?'…':'')+x.slice(a,b).trim()+(b<x.length?'…':'')}}}
 return r.e.sub}
const resCard=r=>{const e=r.e;if(e.tp==='duda')return dudaCard(e.d);if(e.tp==='frase')return qc(e.d);
 return `<button class="card res" data-go="${e.go}"${e.foco?` data-foco="${e.foco}"`:''}><h4>${esc(e.t)}</h4><span class="meta">${esc(recorte(r))}</span></button>`};
R.buscar=()=>hdr('Buscar')+`<div class="pad" style="padding-top:12px"><input type="search" id="s" aria-label="Buscar en todo el contenido" placeholder="Un tema, un santo, una oración, DOCAT 95…" value="${esc(term)}"><div id="res" style="margin-top:12px" aria-live="polite">${results()}</div></div>`;
function results(){const t=norm(term).trim();if(t.length<2){const rec=(S.sq||[]).slice(0,6);
  return `<p class="meta" style="margin:0 0 10px">Busca en todo: fichas, dudas, santos, oraciones, el COPPAS, documentos e historia.</p>
  ${rec.length?`<div class="sec" style="margin-top:0"><div class="row"><h3>Lo que buscaste antes</h3><button class="lnk" data-sqx="1">Borrar</button></div><div class="chips" style="flex-wrap:wrap;overflow:visible">${rec.map(q=>`<button class="chip" data-t="${esc(q)}">${esc(q)}</button>`).join('')}</div></div>`:''}
  <div class="sec"><h3>Temas frecuentes</h3><div class="chips" style="flex-wrap:wrap;overflow:visible">${['bien común','subsidiariedad','samaritano','rosario','trabajo','trámites','familia','paz','Bakhita'].map(q=>`<button class="chip" data-t="${q}">${q}</button>`).join('')}</div></div>
  <div class="sec"><h3>Ir directo</h3><div class="stack">${[['dudas','chat','Dudas','88 preguntas frecuentes'],['glosario','book','Glosario','Las palabras de la Doctrina Social'],['santoral','crown','Santoral','Santos y fiestas, con su vida'],['oraciones','dove','Oraciones','Las de siempre, a la mano']].map(liCard).join('')}</div></div>`}
 const vacio=`<p class="empty">Sin resultados para «${esc(term)}». Prueba con otra palabra o con menos palabras; también puedes mirar las categorías en Dudas.</p>`;
 const num=/^(docat\s*)?(\d{1,3})$/.exec(t);
 if(num){const inRange=(d,n)=>d.split(',').some(p=>{const m=p.trim().match(/^(\d+)(?:[–-](\d+))?/);return m&&n>=+m[1]&&n<=+(m[2]||m[1])});
  const a=FL.filter(f=>/^\d/.test(f.d)&&inRange(f.d,+num[2]));if(!a.length)return vacio;
  return `<div class="rgrp"><div class="rhead"><span class="tag">Ficha · DOCAT ${+num[2]}</span><span class="meta">${a.length}</span></div><div class="stack">${a.map(f=>`<button class="card res" data-go="${f.id}"><h4>${esc(f.t)}</h4><span class="meta">${esc(f.k)}</span></button>`).join('')}</div></div>`}
 const Rr=buscarG(term);if(!Rr.length)return vacio;
 const G={},ord=[];Rr.forEach(r=>{if(!G[r.e.tp]){G[r.e.tp]=[];ord.push(r.e.tp)}G[r.e.tp].push(r)});
 return `<p class="meta" style="margin:0 0 4px">${Rr.length===1?'Un resultado':Rr.length+' resultados'}, agrupados por tipo.</p>`+ord.map(tp=>{const L=G[tp],todo=sver===tp||L.length<=4,vis=todo?L.slice(0,40):L.slice(0,3);
  return `<div class="rgrp"><div class="rhead"><span class="tag">${TIPOS[tp]}</span><span class="meta">${L.length}</span></div><div class="stack">${vis.map(resCard).join('')}</div>${todo?'':`<button class="lnk rmas" data-sver="${tp}">Ver los ${L.length}</button>`}</div>`}).join('')}

/* ================= MODO REUNIÓN =================
   Pantalla completa, un bloque a la vez, letra grande y un reloj por bloque con los minutos que ya traen los datos.
   Rutas: reu-c-N (paso N del COPPAS) y reu-s-N (sesión del capítulo N). Se sale con la flecha de volver. */
let RU=null,RUT=null,RUWL=null;
function reuBloques(tp,n){
 if(tp==='c'){const p=COPPASOS.find(x=>x[0]===n);if(!p)return null;const A=p[7];
  return {nom:'Paso '+p[0]+' · '+p[2],B:[{tag:'COPPAS · paso '+p[0]+' de 8',t:p[2],x:p[3],ex:[p[11]],min:0},
   ...A.map((x,j)=>({tag:'Bloque '+(j+1)+' de '+A.length,t:'',x:x[1],ex:j===0?[p[6][0]+'. '+p[6][1]]:[],min:x[0]})),
   {tag:'Antes de irnos',t:'Al terminar debe quedar',x:p[5],ex:['Lo escribimos en la Ficha '+p[10]+'.'],min:0}]}}
 const c=CAPS[n-1],s=SES[n];if(!c||!s)return null;const M=sesMom(n);
 return {nom:'Sesión · '+c.t,B:[{tag:'Sesión del grupo · capítulo '+n,t:c.t,x:s.obj,ex:[s.b+'. '+s.bl],min:0},
  ...M.map((m,i)=>({tag:'Momento '+(i+1)+' de '+M.length,t:m[0],x:m[2],min:m[1],ex:i===2?c.f.slice(0,4).map(f=>f[0]+': '+f[2]):i===5?['Cuidar: '+c.cp.c,'Servir: '+c.cp.s,'Transformar: '+c.cp.t]:[]}))]}}
const reuClk=s=>{const a=Math.abs(s);return (s<0?'+':'')+Math.floor(a/60)+':'+String(a%60).padStart(2,'0')};
function reuSeg(){return RU.run?Math.round((RU.fin-Date.now())/1000):RU.left}
function reuTick(){const c=$('#reuclk');if(!RU||!c)return;const s=reuSeg();c.textContent=reuClk(s);c.parentNode.classList.toggle('fin',s<=0);
 if(RU.run&&s<=0&&!RU.avis){RU.avis=1;try{navigator.vibrate&&navigator.vibrate([220,120,220])}catch(e){}}}
function reuReloj(on){if(!RU)return;if(on&&!RU.run){RU.fin=Date.now()+RU.left*1000;RU.run=true}else if(!on&&RU.run){RU.left=reuSeg();RU.run=false}}
function reuIr(d){if(!RU)return;const D=reuBloques(RU.tp,RU.n),i=RU.i+d;if(!D||i<0||i>=D.B.length)return;
 const corria=RU.run;RU.run=false;RU.i=i;RU.left=D.B[i].min*60;RU.avis=0;if(corria&&D.B[i].min)reuReloj(true);render();const b=$('.reub');if(b)b.scrollTop=0}
function reuSal(){if(RU&&RU.run)reuReloj(false);clearInterval(RUT);RUT=null;if(RUWL){try{RUWL.release()}catch(e){}RUWL=null}
 if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{})}
function reuView(tp,n){const D=reuBloques(tp,n);if(!D)return tp==='c'?R.copruta():R.temas();const k=tp+'-'+n;
 if(!RU||RU.k!==k)RU={k,tp,n,i:0,left:D.B[0].min*60,run:false,fin:0,avis:0};
 if(RU.i>=D.B.length)RU.i=0;
 const b=D.B[RU.i],N=D.B.length,s=reuSeg(),tam=b.x.length<110?'lg':b.x.length<260?'md':'sm',bk=backHref(view());
 return `<div class="reu"><div class="top reutop"><button class="ic" data-back="1" data-dest="${bk}" aria-label="Salir del modo reunión" title="Salir">${ic('back')}</button><h2>${esc(D.nom)}</h2><span class="reun" aria-label="Bloque ${RU.i+1} de ${N}">${RU.i+1} / ${N}</span><button class="ic" id="fsz" aria-label="Cambiar tamaño de letra">${ic('text')}</button>${document.documentElement.requestFullscreen?`<button class="ic" id="reufs" aria-label="Pantalla completa" title="Pantalla completa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`:''}</div>
 <div class="reub"><div class="reuc fade"><div class="eyebrow">${esc(b.tag)}${b.min?' · '+b.min+' min':''}</div>${b.t?`<h1>${esc(b.t)}</h1>`:''}<p class="reux ${tam}">${esc(b.x)}</p>${b.ex.length?`<ul class="reuex">${b.ex.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</div></div>
 <div class="reuf">${b.min?`<div class="reut${s<=0?' fin':''}"><span class="clk" id="reuclk" role="timer">${reuClk(s)}</span><button class="btn" id="reugo">${RU.run?'Pausar':s<b.min*60?'Seguir':'Iniciar'}</button><button class="btn alt" id="reurs" aria-label="Reiniciar el reloj de este bloque">Reiniciar</button></div>`:`<div class="reut sin"><span class="meta">${RU.i===0?'Cuando estén listos, pasen al primer bloque.':'Este bloque no lleva reloj.'}</span></div>`}
 <div class="reunav"><button class="btn alt" id="reuprev" ${RU.i===0?'disabled':''}>← Anterior</button><div class="reudots" aria-hidden="true">${D.B.map((_,i)=>`<i class="${i===RU.i?'on':i<RU.i?'ya':''}"></i>`).join('')}</div>${RU.i<N-1?`<button class="btn" id="reunext">Siguiente →</button>`:`<button class="btn" data-back="1" data-dest="${bk}">Terminar</button>`}</div></div></div>`}

/* ================= PANTALLAS LARGAS =================
   Índice que salta a cada bloque, barra de progreso de lectura bajo la cabecera y «hasta aquí llegué», guardado en S.marca. */
const marcaDe=k=>(S.marca&&S.marca[k]!==undefined)?+S.marca[k]:-1;
function indice(k,n,nom,ruta){const m=marcaDe(k);   // con «ruta» los números navegan (novena); sin ella saltan dentro de la pantalla
 return `<nav class="idx" data-largo="1" aria-label="Índice">${m>=0&&!ruta?`<button class="btn alt idxs" data-salta="b-${m}">Seguir donde quedé: ${nom} ${m+1}</button>`:''}<div class="idxn">${Array.from({length:n},(_,i)=>`<button class="${i===m?'aqui':m>=0&&i<m?'ya':''}${ruta&&ruta.act===i?' act':''}" ${ruta?`data-go="${ruta.p}${i+1}"`:`data-salta="b-${i}"`} aria-label="${ruta?'Abrir':'Ir a'} ${nom} ${i+1}${i===m?', hasta aquí llegaste':''}">${i+1}</button>`).join('')}</div></nav>`}
const marcaBtn=(k,i)=>{const on=marcaDe(k)===i;return `<button class="marca${on?' on':''}" data-marca="${k}:${i}" aria-pressed="${on}">${on?'✓ Hasta aquí llegué':'Hasta aquí llegué'}</button>`};
function rbarUpd(){const i=$('.rbar i');if(!i)return;const H=document.documentElement.scrollHeight-innerHeight;i.style.transform='scaleX('+(H>40?Math.min(1,Math.max(0,scrollY/H)):0)+')'}
addEventListener('scroll',rbarUpd,{passive:true});addEventListener('resize',rbarUpd,{passive:true});

/* ================= LEER EN VOZ ALTA =================
   speechSynthesis del navegador: gratis y, en Android, sin internet. Si no existe o no hay voces, el botón no aparece
   (la clase «voz» en <body> es la que lo deja ver). La pausa no usa speechSynthesis.pause(), que en Android no es fiable:
   el texto va en trozos cortos y pausar es cortar y retomar desde el trozo en que iba. */
const VZ={ok:typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined',hay:false,voz:null,k:'',v:'',q:[],i:0,p:false,gen:0,u:null};
let LEE={};
const VIC={play:'<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.6 7.6 0 0 1 0 11"/>',pausa:'<path d="M8 5.5v13M16 5.5v13"/>',sigue:'<path d="M7 5l12 7-12 7z"/>',para:'<rect x="6" y="6" width="12" height="12" rx="1.5"/>'};
const ORD=['Primera','Segunda','Tercera','Cuarta','Quinta','Sexta','Séptima','Octava','Novena','Décima','Undécima','Duodécima','Decimotercera','Decimocuarta'];
const vic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${VIC[n]}</svg>`;
const VELS=[[.82,'despacio'],[.94,'normal'],[1.08,'ligera']];
const vozVelI=()=>{const r=(S.voz&&S.voz.r)||.94;const i=VELS.findIndex(x=>x[0]===r);return i<0?1:i};
/* La voz más natural que tenga el teléfono: primero las neuronales o «mejoradas», luego las de Google, luego el resto.
   Si una voz que necesita internet falla, se pasa sola a una del teléfono y retoma la frase. */
const vozRk=v=>{const l=String(v.lang||'').replace('_','-').toLowerCase();if(!/^es(-|$)/.test(l))return 999;const nm=String(v.name||'');
 let k=['es-co','es-419','es-mx','es-us'].includes(l)?0:l==='es-es'?6:3;
 if(/natural|neural|online|enhanced|premium|mejorad|siri|wavenet|studio/i.test(nm))k-=40;if(/google/i.test(nm))k-=20;
 if(/paulina|m[oó]nica|sabina|salom[eé]|gonzalo|dalia|jorge|ximena|camila|lorenzo/i.test(nm))k-=8;if(/compact|eloquence|espeak|robot/i.test(nm))k+=30;return k};
function vozCarga(){if(!VZ.ok)return;let L=[];try{L=speechSynthesis.getVoices()||[]}catch(e){}
 const es=L.filter(v=>vozRk(v)<999).sort((a,b)=>vozRk(a)-vozRk(b));VZ.lista=es;
 const n=S.voz&&S.voz.n;VZ.voz=(n&&es.find(v=>v.name===n))||es[0]||null;
 VZ.hay=L.length>0;document.body.classList.toggle('voz',VZ.hay)}
const vozNom=v=>{if(!v)return 'del teléfono';const t=String(v.name).replace(/^(Microsoft|Google|Apple)\s+/i,'').replace(/\s*(Online)?\s*\(Natural\).*$/i,'').replace(/\s*[-–(].*$/,'').trim();return (t||'del teléfono').slice(0,18)};
function vozOtra(){const L=VZ.lista||[];if(L.length<2)return;const i=L.indexOf(VZ.voz);VZ.voz=L[(i+1)%L.length];S.voz=S.voz||{on:1};S.voz.n=VZ.voz.name;save();
 if(VZ.k&&!VZ.p){VZ.gen++;try{speechSynthesis.cancel()}catch(e){}vozDi(true)}vozPinta()}
/* Lectura más humana: citas bíblicas y siglas dichas como se dicen */
const LIBV={Gn:'Génesis',Ex:'Éxodo',Lv:'Levítico',Dt:'Deuteronomio',Is:'Isaías',Jr:'Jeremías',Lam:'Lamentaciones',Ez:'Ezequiel',Os:'Oseas',Am:'Amós',Mi:'Miqueas',Sal:'Salmo',Prov:'Proverbios',Pr:'Proverbios',Eclo:'Eclesiástico',Sab:'Sabiduría',Tb:'Tobías',Mt:'Mateo',Mc:'Marcos',Lc:'Lucas',Jn:'Juan',Hch:'Hechos de los Apóstoles',Rm:'Romanos',Ga:'Gálatas',Gál:'Gálatas',Ef:'Efesios',Flp:'Filipenses',Col:'Colosenses',St:'Santiago',Sant:'Santiago',Hb:'Hebreos',Heb:'Hebreos',Ap:'Apocalipsis',Tit:'Tito',So:'Sofonías',Sof:'Sofonías',Za:'Zacarías',Mal:'Malaquías',Bar:'Baruc',Jl:'Joel'};
const ORDV={1:'primera carta',2:'segunda carta'},CARV={Co:'a los Corintios',Cor:'a los Corintios',Ts:'a los Tesalonicenses',Tes:'a los Tesalonicenses',Tm:'a Timoteo',Tim:'a Timoteo',Pe:'de Pedro',Pd:'de Pedro',Jn:'de Juan'};
const versos=(v,w)=>w?'versículos '+v+' al '+w:'versículo '+v;
function hablable(t){return String(t)
 .replace(/\b([12])\s?(Co|Cor|Ts|Tes|Tm|Tim|Pe|Pd|Jn)\s+(\d+),\s?(\d+)(?:\s?[-–]\s?(\d+))?/g,(m,o,b,c,v,w)=>`${ORDV[o]} ${CARV[b]}, capítulo ${c}, ${versos(v,w)}`)
 .replace(/(^|[^\wÁÉÍÓÚáéíóúñ])(Gn|Ex|Lv|Dt|Is|Jr|Lam|Ez|Os|Am|Mi|Sal|Prov|Pr|Eclo|Sab|Tb|Mt|Mc|Lc|Jn|Hch|Rm|Gál|Ga|Ef|Flp|Col|Sant|St|Heb|Hb|Ap|Tit|Sof|So|Za|Mal|Bar|Jl)\s+(\d+)(?:\s?\(\d+\))?,\s?(\d+)(?:\s?[-–]\s?(\d+))?/g,(m,p,b,c,v,w)=>`${p}${LIBV[b]} ${b==='Sal'?c:'capítulo '+c}, ${versos(v,w)}`)
 .replace(/\bDSI\b/g,'Doctrina Social de la Iglesia').replace(/\bDOCAT\b/g,'Docat').replace(/\bCOPPAS\b/g,'Copas').replace(/\bn\.\s?[oº°]\s?/gi,'número ').replace(/\b[Cc]f\.\s?/g,'ver ').replace(/\bp\.\s?ej\./gi,'por ejemplo')
 .replace(/\s+/g,' ')}
function trozos(P){const out=[];(P||[]).filter(Boolean).forEach(p=>String(p).replace(/[«»*_]/g,'').replace(/\s*—\s*/g,', ').split(/\n\s*\n/).forEach(l=>{l=l.split('\n').map(x=>x.trim().replace(/^,\s*/,'')).filter(Boolean).map(x=>/[.,;:!?…]$/.test(x)?x:x+',').join(' ').replace(/,$/,'.');if(!l)return;
  l=hablable(l);let cur='';(l.match(/[^.!?…;]+[.!?…;]*\s*/g)||[l]).forEach(f=>{
   while(f.length>230){let c=f.lastIndexOf(', ',230);if(c<60)c=f.lastIndexOf(' ',230);if(c<60)c=230;if(cur){out.push(cur.trim());cur=''}out.push(f.slice(0,c+1).trim());f=f.slice(c+1)}
   if((cur+f).length>230){out.push(cur.trim());cur=f}else cur+=f});
  if(cur.trim())out.push(cur.trim());if(out.length&&!out[out.length-1].endsWith('\n'))out[out.length-1]+='\n'}));return out}
function vozDi(espera,pausa){const g=++VZ.gen;if(VZ.i>=VZ.q.length){vozPara();return}
 const txt=VZ.q[VZ.i],u=new SpeechSynthesisUtterance(txt.trim());if(VZ.voz){u.voice=VZ.voz;u.lang=VZ.voz.lang}else u.lang='es-CO';
 u.rate=VELS[vozVelI()][0];u.pitch=1;u.volume=1;
 u.onend=()=>{if(g!==VZ.gen)return;VZ.i++;vozDi(false,txt.endsWith('\n')?650:200)};   // respiro entre frases y uno más largo entre párrafos
 u.onerror=e=>{if(g!==VZ.gen)return;const er=e&&e.error;if(er==='interrupted'||er==='canceled')return;
  const loc=(VZ.lista||[]).find(v=>v.localService&&v!==VZ.voz);if(VZ.voz&&!VZ.voz.localService&&loc){VZ.voz=loc;vozDi(true);vozPinta()}else vozPara()};
 VZ.u=u;   // se guarda la referencia: algunos Chrome la pierden y nunca avisan del final
 const di=()=>{if(g===VZ.gen)try{speechSynthesis.speak(u)}catch(e){vozPara()}};pausa?setTimeout(di,pausa):espera?setTimeout(di,90):di()}
function vozLee(k){const f=LEE[k];if(!VZ.ok||!f)return;const hablaba=!!VZ.k;VZ.gen++;try{speechSynthesis.cancel()}catch(e){}
 VZ.k=k;VZ.v=view();VZ.q=trozos(f());VZ.i=0;VZ.p=false;S.voz=S.voz||{};if(!S.voz.on){S.voz.on=1;save()}vozDi(hablaba);vozPinta()}
function vozPausa(){if(!VZ.k)return;if(VZ.p){VZ.p=false;vozDi(true)}else{VZ.p=true;VZ.gen++;try{speechSynthesis.cancel()}catch(e){}}vozPinta()}
function vozPara(){VZ.gen++;const habia=VZ.k;VZ.k='';VZ.q=[];VZ.i=0;VZ.p=false;if(VZ.ok)try{speechSynthesis.cancel()}catch(e){}if(habia)vozPinta()}
function vozVel(){S.voz=S.voz||{on:1};S.voz.r=VELS[(vozVelI()+1)%VELS.length][0];save();if(VZ.k&&!VZ.p){VZ.gen++;try{speechSynthesis.cancel()}catch(e){}vozDi(true)}vozPinta()}
const oirIn=k=>VZ.k!==k?`<button class="oirb" data-leer="${k}">${vic('play')}Escuchar</button>`
 :`<button class="oirb on" data-vz="p" aria-label="${VZ.p?'Seguir leyendo':'Pausar la lectura'}">${vic(VZ.p?'sigue':'pausa')}${VZ.p?'Seguir':'Pausar'}</button><button class="oirb" data-vz="x" aria-label="Detener la lectura">${vic('para')}Detener</button><button class="oirb vel" data-vz="v" aria-label="Cambiar la velocidad de lectura">${VELS[vozVelI()][1][0].toUpperCase()+VELS[vozVelI()][1].slice(1)}</button>${(VZ.lista||[]).length>1?`<button class="oirb vel" data-vz="o" aria-label="Probar otra voz">Voz: ${esc(vozNom(VZ.voz))}</button>`:''}`;
// oir(clave, función que devuelve los párrafos a leer): pinta el botón «Escuchar» de un bloque
function oir(k,f){if(!VZ.ok)return '';LEE[k]=f;return `<div class="oir" data-oir="${k}">${oirIn(k)}</div>`}
function vozPinta(){document.querySelectorAll('[data-oir]').forEach(d=>{d.innerHTML=oirIn(d.dataset.oir)})}
if(VZ.ok){try{speechSynthesis.cancel()}catch(e){}vozCarga();try{speechSynthesis.addEventListener('voiceschanged',vozCarga)}catch(e){speechSynthesis.onvoiceschanged=vozCarga}
 [400,1500,4000].forEach(t=>setTimeout(()=>{if(!VZ.hay)vozCarga()},t));window.addEventListener('pagehide',vozPara)}

/* ================= ORAR ================= */
function vistaAvance(){const T=stats();
 const pend=CAPS.filter(c=>readN(c.n)<c.f.length);
 const evPend=CAPS.filter(c=>!evHecha(c.n));
 const copPend=COPPASOS.filter(x=>!fichaLlena(x[10]));
 return hdr('Mi camino')+`<div class="pad fade" style="padding-top:14px">
 <div class="card avance" style="cursor:default">
  <div class="ahead"><span class="aring">${ring(T.gen/100,T.gen+'%','Avance general')}</span>
   <span class="atxt"><span class="tag">Avance general</span>
    <span class="meta">Se calcula con las fichas leídas, las evaluaciones hechas y los pasos del COPPAS trabajados.</span></span></div>
 </div>
 <div class="agrid3" style="margin-top:12px">
  ${[[T.leidas,T.totF,'fichas leídas'],[T.capsOk,12,'capítulos completos'],[T.ev,12,'evaluaciones'],
     [T.pasos,8,'pasos COPPAS'],[T.fichas,5,'fichas COPPAS'],[T.santos,SANTOS.length,'santos leídos']]
   .map(x=>`<div class="card mini"><b>${x[0]}<small>/${x[1]}</small></b><span>${x[2]}</span></div>`).join('')}
 </div>
 <div class="sec"><h3>Doctrina Social · qué me falta</h3>
  ${pend.length?`<div class="stack">${pend.map(c=>`<button class="card li" data-go="cap-${c.n}"><span class="pn">${c.n}</span><span><h4>${esc(c.t)}</h4><span class="meta">${readN(c.n)} de ${c.f.length} fichas leídas</span><span class="bar" style="margin-top:6px"><i style="width:${readN(c.n)/c.f.length*100}%"></i></span></span></button>`).join('')}</div>`
   :'<div class="card sem ok"><div>Están leídos los doce capítulos. Puedes volver sobre los que quieras repasar.</div></div>'}
 </div>
 <div class="sec"><h3>Evaluaciones pendientes</h3>
  ${evPend.length?`<div class="stack">${evPend.map(c=>`<button class="card li" data-go="quiz-${c.n}"><span class="pn">${c.n}</span><span><h4>${esc(c.t)}</h4><span class="meta">Sin evaluar todavía</span></span></button>`).join('')}</div>`
   :'<div class="card sem ok"><div>Las doce evaluaciones están hechas.</div></div>'}
 </div>
 <div class="sec"><h3>COPPAS · pasos sin ficha</h3>
  ${copPend.length?`<div class="stack">${copPend.map(x=>`<button class="card li" data-go="copf-${x[0]}"><span class="pn">${x[0]}</span><span><h4>${esc(x[2])}</h4><span class="meta">Ficha ${x[10]} sin empezar</span></span></button>`).join('')}</div>`
   :'<div class="card sem ok"><div>Los ocho pasos tienen su ficha empezada. Toca revisar y celebrar.</div></div>'}
 </div>
 <div class="sec"><h3>Lo mío</h3><div class="stack">
  <button class="card li" data-go="guardados"><span class="cemb">${emb('heart')}</span><span><h4>Mis guardados y notas</h4><span class="meta">${T.notas} notas escritas</span></span></button>
  <button class="card li" data-go="repaso"><span class="cemb">${emb('cards')}</span><span><h4>Repasar con tarjetas</h4><span class="meta">${dueCards().length} tarjetas para hoy</span></span></button>
 </div></div>${sello()}</div>`}
R.orar=()=>{const L=LIT.hoy(),p=palabraHoy(),r=reflexHoy(),[st,hoy]=santoHoy();
 return hdr('Orar')+`<div class="banner lit ${L.color}">${scene(770,320,'dove')}<div class="bt"><div class="eyebrow">${esc(L.dia)} ${L.diaNum} de ${esc(L.mes)}</div><h1>${esc(L.solemne||L.tiempo)}</h1></div></div><div class="pad fade" style="padding-top:14px">
 <div class="card litcard"><span class="cdot ${L.color}"></span><div><div class="meta">${esc(L.titulo)}</div><div class="meta" style="margin-top:2px">Ciclo ${L.ciclo} · Año ferial ${L.ferial} · Color ${esc(L.color)}</div></div></div>
 <button class="card go" data-go="lectio"><span class="cemb">${emb('book')}</span><span><h4>Lectio divina de hoy</h4><span class="meta">Cinco pasos sobre el Evangelio del día</span></span></button>
 ${(()=>{const li=x=>`<button class="card li" data-go="${x[0]}"><span class="cemb">${emb(x[3])}</span><span><h4>${esc(x[1])}</h4><span class="meta">${esc(x[2])}</span></span></button>`,
  ti=x=>`<button class="card tile" data-go="${x[0]}"><span class="cemb">${emb(x[3])}</span><h4>${esc(x[1])}</h4></button>`,
  G=[['Para este tiempo',li,[...tiempos().filter(t=>!t.antes).map(t=>[TINFO[t.id][2],TINFO[t.id][0],TINFO[t.id][1],{aguinaldos:'star',navidad:'star',cuaresma:'cross',santa:'cross',pascua:'light',espiritu:'dove',difuntos:'vela'}[t.id]]),...(advEstado().despues?[]:[['adviento','Adviento','Un camino de oración para cada día, hasta Nochebuena','vela']]),['rosario','Santo Rosario','Hoy toca: misterios '+ROSDIAS[new Date().getDay()].toLowerCase(),'crown']]],
   ['En el servicio',li,[['orsit','Oraciones para cada situación','Visita, duelo, emergencia, enfermo','house'],['esquemas','Oración para reuniones','Ocho esquemas con todo el texto','people'],['novena','Novena del Buen Samaritano','Nueve días, uno por principio','star']]],
   ['Devociones',ti,[['oraciones','Oraciones de siempre','','dove'],['coronilla','Coronilla de la Misericordia','','heart'],['adoracion','Media hora de adoración','','church'],['examen','Examen de conciencia','','compass'],['viacrucis','Vía Crucis','','cross'],['vialucis','Vía Lucis','','light']]],
   ['Para conocer',ti,[['santoral','Santoral · '+SANTOS.length+' santos','','people'],['anolit','El año litúrgico','','time'],['tiempos','Devociones del año','','vela']]]];
  return G.map(([t,f,L])=>`<div class="sec"><h3>${t}</h3><div class="${f===ti?'tiles':'stack'}">${L.map(f).join('')}</div></div>`).join('')})()}
 <div class="sec"><h3>${hoy?'Santo de hoy':'Próxima fiesta'}</h3>${santoCard(true)}</div>
 <div class="sec"><h3>${p[3]?'Del Evangelio de hoy':'Palabra para hoy'}</h3><div class="card pal"><q>${esc(p[0])}</q><span class="meta">${p[3]?esc(p[1])+' · Evangelio: '+esc(p[3])+` · <a class="lnk" href="#lectio">Lectio divina</a>`:esc(p[1])+' · '+esc(p[2])}</span></div></div>
 <div class="sec"><h3>Para pensar hoy</h3><div class="card"><h4 style="margin:0 0 5px;font:600 17px var(--ui)">${esc(r[0])}</h4><div style="font:calc(17px*var(--fs))/1.5 var(--read)">${esc(r[1])}</div></div></div>${sello()}</div>`};

function refEs(t){if(!t)return '';let x=String(t).replace(/ /g,' ').replace(/\s+/g,' ').trim();
 for(const k in LIBROS)x=x.replace(new RegExp('^'+k.replace(/ /g,'\\s')+'\\b'),LIBROS[k]);
 return x.replace(/(\d)\:(\d)/g,'$1,$2')}
function lecturasCache(){try{return JSON.parse(localStorage.getItem('lecturas')||'{}')}catch(e){return {}}}
function pedirLecturas(f,cb){
 const c=lecturasCache();if(c[f]){cb(c[f]);return}
 if(!navigator.onLine){cb(null);return}
 const [y,m,d]=f.split('-');
 fetch(`https://cpbjr.github.io/catholic-readings-api/readings/${y}/${m}-${d}.json`,{cache:'no-store'})
  .then(r=>r.ok?r.json():null).then(j=>{
   if(!j||!j.readings){cb(null);return}
   const o={p:refEs(j.readings.firstReading),s:refEs(j.readings.psalm),p2:refEs(j.readings.secondReading||''),ev:refEs(j.readings.gospel)};
   const c2=lecturasCache();c2[f]=o;
   const ks=Object.keys(c2);if(ks.length>40)ks.sort().slice(0,ks.length-40).forEach(k=>delete c2[k]);
   try{localStorage.setItem('lecturas',JSON.stringify(c2))}catch(e){}
   cb(o);
  }).catch(()=>cb(null));
}
R.lectio=()=>{const L=LIT.hoy(),c=lecturasCache()[L.fecha]||null;
 return hdr('Lectio divina')+`<div class="pad fade" style="padding-top:14px">
 <div class="eyebrow">${esc(L.dia)} ${L.diaNum} de ${esc(L.mes)} · ciclo ${L.ciclo}${L.domingo?'':' · año '+L.ferial}</div>
 <h1 style="font-size:27px;margin:4px 0 8px">${esc(L.titulo)}</h1>
 ${oir('lectio',()=>['Lectio divina. '+L.titulo,'Antes de empezar. Busca un lugar donde no te interrumpan y apaga lo que suene. Haz la señal de la cruz y pide al Espíritu Santo que te ayude a entender. No tengas prisa.',...LECTIO5.flatMap((l,i)=>['Paso '+(i+1)+'. '+l[0]+'. '+l[1],l[3],...l[4],l[5]])])}
 <div id="lect" class="card litcard"><span class="cdot ${L.color}"></span><div>${c?`<div class="meta">Evangelio de hoy</div><div style="font:600 calc(19px*var(--fs))/1.4 var(--ui);color:var(--pinet)">${esc(c.ev)}</div><div class="meta" style="margin-top:4px">1.ª lectura: ${esc(c.p)}${c.p2?' · 2.ª: '+esc(c.p2):''} · ${esc(c.s)}</div>`:'<div class="meta">Buscando las lecturas de hoy…</div>'}</div></div>
 <p class="meta" style="margin-top:8px">La referencia sigue el leccionario romano. En Colombia algunas solemnidades se trasladan al domingo, así que conviene confirmarlo con el calendario de la Diócesis.</p>
 <div class="card biblia" style="margin-top:12px"><span class="tag">Leer el texto bíblico</span>
  <div class="meta" style="margin:4px 0 10px">Sin conexión, puede leerse la cita indicada arriba en cualquier Biblia. <details class="porq"><summary>Por qué el texto no está dentro de la app</summary>Las traducciones católicas al español están protegidas por derechos de autor, de modo que se consulta en estas fuentes.</details></div>
  <div class="fuentes">
   <a class="btn" href="https://www.vaticannews.va/es/evangelio-de-hoy.html" target="_blank" rel="noopener">Evangelio de hoy<small>Vatican News · Santa Sede</small></a>
   <a class="btn alt" href="https://www.vatican.va/archive/ESL0506/_INDEX.HTM" target="_blank" rel="noopener">Biblia completa<small>«El libro del Pueblo de Dios» · Santa Sede</small></a>
   <a class="btn alt" href="https://evangeli.net/evangelio" target="_blank" rel="noopener">Evangelio con comentario<small>evangeli.net</small></a>
  </div>
  <div class="meta" style="margin-top:9px">Estas páginas no pertenecen a la Diócesis y su contenido puede cambiar.</div></div>
 <div class="sec"><h3>Antes de empezar</h3><div class="card"><div style="font:calc(16.5px*var(--fs))/1.55 var(--read)">Busca un lugar donde no te interrumpan y apaga lo que suene. Haz la señal de la cruz y pide al Espíritu Santo que te ayude a entender. No tengas prisa: veinte minutos bien hechos valen más que una hora distraída.</div></div></div>
 ${LECTIO5.map((l,i)=>`<div class="sec"><div class="mhead"><span class="pn">${i+1}</span><div><h3 style="margin:0">${esc(l[0])}</h3><div class="meta">${esc(l[1])}</div></div></div>
  <div class="card"><div style="font:calc(16.5px*var(--fs))/1.55 var(--read)">${esc(l[3])}</div>
  <div class="qs" style="margin-top:9px">${l[4].map(q=>`<div>${esc(q)}</div>`).join('')}</div>
  <div class="puente">${esc(l[5])}</div></div></div>`).join('')}
 <div class="sec"><h3>Mi compromiso de hoy</h3><div class="card"><textarea data-nota="lectio-${L.fecha}" rows="3" placeholder="Escribe aquí el gesto concreto…">${esc((S.notes&&S.notes['lectio-'+L.fecha])||'')}</textarea><div class="meta" style="margin-top:4px">Queda guardado para volver sobre ello.</div></div></div>
 ${sello()}</div>`};

R.rosario=()=>{const hoyM=ROSDIAS[new Date().getDay()];
 return hdr('Santo Rosario')+`<div class="pad fade" style="padding-top:14px">
 <div class="key">Hoy corresponden los misterios <b>${esc(hoyM.toLowerCase())}</b>. Son veinte misterios en total: cada uno es una escena del Evangelio para mirar despacio mientras se reza.</div>
 <div class="sec"><h3>Cómo se reza</h3><div class="stack">${ROSCOMO.map((x,i)=>`<div class="card moment"><div class="n">${i+1}</div><div style="font:calc(16.5px*var(--fs))/1.5 var(--read)">${esc(x)}</div></div>`).join('')}</div></div>
 <div class="sec"><h3>Los cuatro grupos</h3><div class="stack">${ROSARIO.map((g,i)=>`<button class="card li ${g[0]===hoyM?'done':''}" data-go="ros-${i}"><span class="cemb">${emb(g[3]==='cruz'?'cross':g[3]==='sol'?'sun':g[3]==='luz'?'light':'dawn')}</span><span><h4>Misterios ${esc(g[0].toLowerCase())}</h4><span class="meta">${esc(g[1])} · ${esc(g[2])}</span>${g[0]===hoyM?'<span class="meta pill">Hoy</span>':''}${marcaDe('ros-'+i)>=0?` <span class="meta pill">Quedaste en el misterio ${marcaDe('ros-'+i)+1}</span>`:''}</span></button>`).join('')}</div></div>
 <div class="sec"><h3>Las oraciones del rosario</h3><div class="stack">${ORAC.filter(o=>['Padrenuestro','Avemaría','Gloria','Credo de los Apóstoles','Salve'].includes(o[0])).map(o=>`<details class="det"><summary>${esc(o[0])}</summary><div style="white-space:pre-line">${esc(o[2])}</div></details>`).join('')}</div></div>${sello()}</div>`};

function rosGrupo(i){const g=ROSARIO[+i];if(!g)return R.rosario();
 return hdr('Misterios '+g[0].toLowerCase())+`<div class="pad fade" style="padding-top:14px">
 <div class="eyebrow">${esc(g[1])}</div><h1 style="font-size:27px;margin:4px 0 6px">Misterios ${esc(g[0].toLowerCase())}</h1>
 <p class="ask">${esc(g[2])}</p>
 ${indice('ros-'+i,g[4].length,'misterio')}
 ${g[4].map((m,j)=>`<div class="sec blq${marcaDe('ros-'+i)===j?' aqui':''}" id="b-${j}"><div class="mhead"><span class="pn">${j+1}</span><div><h3 style="margin:0">${esc(m[0])}</h3><div class="meta">${esc(m[1])}</div></div></div>
  <div class="card"><div style="font:calc(16.5px*var(--fs))/1.55 var(--read)">${esc(m[2])}</div><div class="puente">${esc(m[3])}</div>
  <div class="meta" style="margin-top:8px">Padrenuestro · diez Avemarías · Gloria</div>${j===0?oraVer(['Padrenuestro','Avemaría','Gloria']):''}<div class="bpie">${oir('b-'+j,()=>[ORD[j]+' misterio. '+m[0]+'.',m[2],m[3]])}${marcaBtn('ros-'+i,j)}</div></div></div>`).join('')}
 <div class="card pal" style="margin-top:14px"><span class="tag">Para terminar</span><div style="font:italic calc(17px*var(--fs))/1.6 var(--read);margin-top:5px">Se reza la Salve y se pide por las intenciones del Papa.</div></div>${sello()}</div>`}

R.viacrucis=()=>hdr('Vía Crucis')+`<div class="pad fade" style="padding-top:14px">
 <div class="key">Catorce estaciones. Cada una trae la escena, una meditación y una pregunta que la trae a nuestra realidad. Se puede rezar entero o de a dos o tres estaciones.</div>
 <div class="card" style="margin-top:12px"><span class="tag">En cada estación se dice</span><div style="font:calc(16.5px*var(--fs))/1.55 var(--read);margin-top:4px">— Te adoramos, Cristo, y te bendecimos.<br>— Porque por tu santa cruz redimiste al mundo.</div></div>
 ${indice('viacrucis',VIACRUCIS.length,'estación')}
 ${VIACRUCIS.map((e,i)=>`<div class="sec blq${marcaDe('viacrucis')===i?' aqui':''}" id="b-${i}"><div class="mhead"><span class="pn">${i+1}</span><div><h3 style="margin:0;font-size:19px">${esc(e[0])}</h3></div></div>
  ${VCHAY.includes(i)?`<img class="vcimg" src="img/vc-${String(i+1).padStart(2,'0')}.webp" alt="Estación ${i+1}: ${esc(e[0])}" loading="lazy" decoding="async" width="600" height="600">`:''}
  <div class="card"><div style="font:calc(16.5px*var(--fs))/1.55 var(--read)">${esc(e[1])}</div><div class="puente">${esc(e[2])}</div><div class="bpie">${oir('b-'+i,()=>[ORD[i]+' estación. '+e[0]+'.','Te adoramos, Cristo, y te bendecimos. Porque por tu santa cruz redimiste al mundo.',e[1],e[2]])}${marcaBtn('viacrucis',i)}</div></div></div>`).join('')}
 <div class="card pal" style="margin-top:14px"><span class="tag">Al terminar</span><div style="font:italic calc(17px*var(--fs))/1.6 var(--read);margin-top:5px">Un Padrenuestro, un Avemaría y un Gloria por las intenciones del Papa.</div>${oraVer(['Padrenuestro','Avemaría','Gloria'])}</div>${sello()}</div>`;

R.oraciones=()=>hdr('Oraciones')+`<div class="pad fade" style="padding-top:14px"><p class="meta">Toca una para abrirla. Desde ahí se puede ${HAY_SHARE?'compartir':'copiar para compartirla'}.</p><div class="stack" style="margin-top:10px">${ORAC.map((o,i)=>`<details class="det orc" id="or-${i}"><summary>${esc(o[0])}<small>${esc(o[1])}</small></summary><div class="ptxt" style="white-space:pre-line">${esc(o[2])}</div>${oir('or-'+i,()=>[o[0],o[2]])}<button class="btn alt" data-orac="${i}" style="margin-top:8px">${compLbl()}</button></details>`).join('')}</div>${sello()}</div>`;

R.coronilla=()=>hdr('Coronilla de la Misericordia')+`<div class="pad fade" style="padding-top:14px">
 <div class="key">${esc(CORONILLA.intro)}</div>
 <div class="sec"><h3>Cómo se reza</h3><div class="stack">${CORONILLA.pasos.map((x,i)=>`<div class="card moment"><div class="n">${i+1}</div><div style="font:calc(16.5px*var(--fs))/1.5 var(--read)">${esc(x)}${i===0?oraVer(['Padrenuestro','Avemaría','Credo de los Apóstoles']):''}</div></div>`).join('')}</div></div>${sello()}</div>`;

R.examen=()=>hdr('Examen de conciencia')+`<div class="pad fade" style="padding-top:14px">
 <div class="key">${esc(EXAMEN.intro)}</div>
 ${EXAMEN.bloques.map(b=>`<div class="sec"><h3>${esc(b[0])}</h3><div class="card"><div class="qs" style="border:0;padding:0;margin:0">${b[1].map(q=>`<div>${esc(q)}</div>`).join('')}</div></div></div>`).join('')}
 <div class="sec"><h3>Para terminar</h3><details class="det"><summary>Acto de contrición</summary><div style="white-space:pre-line">${esc(ORAC.find(o=>o[0]==='Acto de contrición')[2])}</div></details></div>${sello()}</div>`;

R.anolit=()=>{const L=LIT.hoy();
 const et=[['Adviento','Cuatro semanas de espera. Morado.','Empieza este año el '+L.adviento],
 ['Navidad','Del 25 de diciembre al Bautismo del Señor. Blanco.',''],
 ['Tiempo Ordinario (primera parte)','Del Bautismo al Miércoles de Ceniza. Verde.',''],
 ['Cuaresma','Cuarenta días de conversión. Morado.','Ceniza: '+L.ceniza],
 ['Semana Santa y Triduo','De Ramos a la Vigilia Pascual. Rojo y blanco.','Pascua: '+L.pascua],
 ['Pascua','Cincuenta días hasta Pentecostés. Blanco.','Pentecostés: '+L.pentecostes],
 ['Tiempo Ordinario (segunda parte)','Hasta la semana 34, que cierra con Cristo Rey. Verde.','']];
 return hdr('El año litúrgico')+`<div class="pad fade" style="padding-top:14px">
 <div class="card litcard"><span class="cdot ${L.color}"></span><div><div class="meta">Hoy</div><div style="font:600 calc(18px*var(--fs))/1.35 var(--ui);color:var(--pinet)">${esc(L.titulo)}</div><div class="meta" style="margin-top:3px">Año litúrgico ${L.anoLit} · ciclo dominical ${L.ciclo} · año ferial ${L.ferial}</div></div></div>
 <p class="reader" style="margin-top:12px">El año litúrgico empieza el primer domingo de Adviento. Los domingos siguen un ciclo de tres años (A, B, C) y los días de semana uno de dos (I y II).</p>
 <div class="sec"><h3>Los tiempos, en orden</h3><div class="stack">${et.map((e,i)=>`<div class="card moment"><div class="n">${i+1}</div><div><h4 style="margin:0;font:600 17px var(--ui)">${esc(e[0])}</h4><div style="font:calc(16px*var(--fs))/1.45 var(--read)">${esc(e[1])}</div>${e[2]?`<div class="meta" style="margin-top:3px">${esc(e[2])}</div>`:''}</div></div>`).join('')}</div></div>${sello()}</div>`};

R.orsit=()=>hdr('Oraciones para cada situación')+`<div class="pad fade" style="padding-top:14px">
 <p class="meta">Para los momentos concretos del servicio. Toca una para abrirla.</p>
 <div class="stack" style="margin-top:12px">${ORSIT.map((o,i)=>`<details class="det orc" id="os-${i}"><summary>${esc(o[0])}</summary><div class="ptxt" style="white-space:pre-line">${esc(o[2])}</div>${oir('os-'+i,()=>[o[0],o[2]])}<button class="btn alt" data-orsit="${i}" style="margin-top:8px">${compLbl()}</button></details>`).join('')}</div>${sello()}</div>`;

R.novena=()=>hdr('Novena del Buen Samaritano')+`<div class="pad fade" style="padding-top:14px">
 <div class="key">${esc(NOVENA.intro)}</div>
 <div class="card pal" style="margin-top:12px"><span class="tag">Oración de todos los días</span><div style="font:italic calc(17px*var(--fs))/1.65 var(--read);margin-top:6px;white-space:pre-line">${esc(NOVENA.oracion)}</div></div>
 <div class="sec"><h3>Los nueve días</h3>${marcaDe('novena')>=0&&marcaDe('novena')<8?`<button class="btn" style="width:100%;margin-bottom:10px" data-go="nov-${marcaDe('novena')+2}">Seguir con el día ${marcaDe('novena')+2}</button>`:''}<div class="stack">${NOVENA.dias.map((d,j)=>`<button class="card li${j<=marcaDe('novena')?' done':''}" data-go="nov-${d[0]}"><span class="pn">${d[0]}</span><span><h4>${esc(d[1])}</h4><span class="meta">${esc(d[2])}</span>${j===marcaDe('novena')?'<span class="meta pill">Hasta aquí llegué</span>':''}</span></button>`).join('')}</div></div>${sello()}</div>`;

function novDia(n){const d=NOVENA.dias.find(x=>x[0]===+n);if(!d)return R.novena();
 const i=NOVENA.dias.indexOf(d);
 return hdr('Día '+d[0]+' de 9')+`<div class="pad fade" style="padding-top:14px">
 <div class="eyebrow">Novena del Buen Samaritano</div><h1 style="font-size:28px;margin:4px 0 10px">${esc(d[1])}</h1>
 ${oir('nov',()=>['Día '+d[0]+' de la novena. '+d[1]+'.','Para meditar.',d[3],'Petición.',d[4],'Gesto de hoy.',d[5],NOVENA.oracion])}
 ${indice('novena',9,'día',{p:'nov-',act:i})}
 <div class="card moment"><div class="n">1</div><div style="font:calc(16.5px*var(--fs))/1.5 var(--read)">Se enciende una luz y se hace la señal de la cruz.</div></div>
 <div class="card pal" style="margin-top:10px"><span class="tag">La Palabra · ${esc(d[2])}</span><div class="meta" style="margin-top:5px">Se lee la cita despacio, dos veces.</div></div>
 <div class="card" style="margin-top:10px"><span class="tag">Para meditar</span><div style="font:calc(17px*var(--fs))/1.6 var(--read);margin-top:5px">${esc(d[3])}</div></div>
 <div class="card goal" style="margin-top:10px"><span class="tag">Petición</span><div style="font:calc(16.5px*var(--fs))/1.5 var(--read);margin-top:4px">${esc(d[4])}</div></div>
 <div class="card sem ok" style="margin-top:10px"><span class="tag">Gesto de hoy</span><div style="font:calc(16.5px*var(--fs))/1.5 var(--read);margin-top:4px">${esc(d[5])}</div></div>
 <div class="card pal" style="margin-top:10px"><span class="tag">Se termina con</span><div style="font:italic calc(16.5px*var(--fs))/1.6 var(--read);margin-top:5px;white-space:pre-line">${esc(NOVENA.oracion)}</div></div>
 <div class="bpie">${marcaBtn('novena',i)}</div>
 <div class="pager" style="margin-top:14px">${i>0?`<button class="card" data-go="nov-${d[0]-1}"><small>Día anterior</small>${esc(NOVENA.dias[i-1][1])}</button>`:'<span></span>'}${i<8?`<button class="card" data-go="nov-${d[0]+1}"><small>Día siguiente</small>${esc(NOVENA.dias[i+1][1])}</button>`:'<button class="card" data-go="novena"><small>Terminamos</small>Volver a la novena</button>'}</div></div>`}

/* ================= ADVIENTO =================
   Camino de oración del 29 de noviembre al 24 de diciembre (ciclo B). Datos en d18.js.
   La corona se dibuja con las velas que corresponden al domingo en curso. */
function corona(n,W=320,mini=false){const H=mini?160:200,cx=160,cy=mini?120:152,rx=mini?106:114,ry=mini?27:30,r=rng(4242),sf=mini?'m':'';
 const ANG=[205,295,25,115],COL=[['#2e1850','#5b3596','#9a74d6','#c7aef0'],['#2e1850','#5b3596','#9a74d6','#c7aef0'],['#7a2c52','#c4628f','#eda0c3','#fbd6e6'],['#2e1850','#5b3596','#9a74d6','#c7aef0']];
 const tang=t=>Math.atan2(ry*Math.cos(t),-rx*Math.sin(t))*180/Math.PI;
 const hoja=(x,y,a,L,w,c1,c2)=>`<g transform="translate(${_f(x)} ${_f(y)}) rotate(${_f(a)})"><path d="M0 0C${_f(L*.3)} ${_f(-w)} ${_f(L*.7)} ${_f(-w)} ${_f(L)} 0C${_f(L*.7)} ${_f(w)} ${_f(L*.3)} ${_f(w)} 0 0Z" fill="${c1}"/><path d="M0 0C${_f(L*.3)} ${_f(-w)} ${_f(L*.7)} ${_f(-w)} ${_f(L)} 0Q${_f(L*.5)} ${_f(-w*.15)} 0 0Z" fill="${c2}"/></g>`;
 let atras='',frente='';
 const pon=(t,s)=>{if(Math.sin(t)<0)atras+=s;else frente+=s};
 const NH=mini?230:330;for(let k=0;k<NH;k++){const t=k/NH*Math.PI*2+(r()-.5)*.08,off=(r()-.5)*32,x=cx+(rx+off)*Math.cos(t),y=cy+(ry+off*.3)*Math.sin(t)-r()*7,
  sh=(Math.sin(t)<0?.62:1)*(.82+(1-Math.abs(off)/16)*.18),L=13+r()*9,w=1.9+r()*1.5,i=Math.floor(r()*5),
  base=[['#1f4f30','#3f7f4c'],['#295f37','#58985a'],['#1a4429','#3a7445'],['#336d3e','#6aaa66'],['#244f2f','#7cb873']][i];
  pon(t,hoja(x,y,tang(t)+(r()-.5)*90+(r()<.5?180:0),L,w,mez(base[0],'#000000',1-sh),mez(base[1],'#000000',(1-sh)*.8)))}
 for(let k=0;k<5;k++){const t=(k/5)*Math.PI*2+.6,x=cx+(rx+4)*Math.cos(t),y=cy+(ry+2)*Math.sin(t)-2,s=`<g transform="translate(${_f(x)} ${_f(y)}) rotate(${_f(tang(t)+90)})"><ellipse rx="5.4" ry="8" fill="#6b4126"/>${[-4,0,4].map(v=>`<path d="M-4.6 ${v}q4.6 3 9.2 0" fill="none" stroke="#3d2414" stroke-width="1.1"/>`).join('')}<ellipse cx="-1.6" cy="-3" rx="1.6" ry="2.6" fill="#9a6a44" opacity=".7"/></g>`;pon(t,s)}
 for(let k=0;k<22;k++){const t=r()*Math.PI*2,x=cx+(rx+(r()-.5)*20)*Math.cos(t),y=cy+(ry+(r()-.5)*6)*Math.sin(t)-3,rr=2.4+r()*1.3,
  s=`<circle cx="${_f(x)}" cy="${_f(y)}" r="${_f(rr)}" fill="${Math.sin(t)<0?'#8e1b22':'#c3252e'}"/><circle cx="${_f(x-rr*.35)}" cy="${_f(y-rr*.35)}" r="${_f(rr*.35)}" fill="#ffd1d1" opacity=".75"/>`;pon(t,s)}
 const vela=k=>{const a=ANG[k]*Math.PI/180,x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a)-3,lit=k<n,wk=lit?n-k:0,
  w=mini?17:21,h0=mini?66:82,h=h0-(wk>0?(wk-1)*(mini?11:14)+3:0),C=COL[k],id='cv'+k+sf,top=y-h,rw=w/2;
  let drips='';if(wk>0){const nd=1+wk*2,rg=rng(91+k*7);for(let j=0;j<nd;j++){const dx=-rw*.8+rg()*rw*1.6,len=4+rg()*(5+wk*5);
   drips+=`<path d="M${_f(x+dx-1.6)} ${_f(top+1)}v${_f(len)}a1.6 1.6 0 0 0 3.2 0v-${_f(len)}z" fill="${C[3]}" opacity="${(.55+rg()*.35).toFixed(2)}"/>`}}
  const charco=wk>1?`<ellipse cx="${_f(x+2)}" cy="${_f(y+1)}" rx="${_f(rw+3+wk*2.2)}" ry="${_f(2.4+wk*.7)}" fill="${C[2]}" opacity=".85"/>`:'';
  return `<g><defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset=".3" stop-color="${C[2]}"/><stop offset=".42" stop-color="${C[3]}"/><stop offset=".62" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[0]}"/></linearGradient>
  <linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></linearGradient></defs>
  <ellipse cx="${_f(x+6)}" cy="${_f(y+2)}" rx="${_f(rw+6)}" ry="3.6" fill="#000" opacity=".35"/>${charco}
  <rect x="${_f(x-rw)}" y="${_f(top)}" width="${w}" height="${_f(h)}" fill="url(#${id})"/><rect x="${_f(x-rw*.52)}" y="${_f(top+3)}" width="${_f(rw*.18)}" height="${_f(h-5)}" rx="1" fill="#fff" opacity=".22"/><ellipse cx="${_f(x)}" cy="${_f(y)}" rx="${_f(rw)}" ry="2.6" fill="${C[0]}"/>
  ${lit?`<rect x="${_f(x-rw)}" y="${_f(top)}" width="${w}" height="${_f(Math.min(h,26))}" fill="url(#${id}l)"/>`:''}
  <ellipse cx="${_f(x)}" cy="${_f(top)}" rx="${_f(rw)}" ry="3" fill="${C[2]}"/>${wk>0?`<ellipse cx="${_f(x)}" cy="${_f(top+.4)}" rx="${_f(rw*.72)}" ry="1.9" fill="${C[3]}"/><ellipse cx="${_f(x)}" cy="${_f(top+.6)}" rx="${_f(rw*.5)}" ry="1.2" fill="#fff4e0" opacity=".55"/>`:''}${drips}
  <path d="M${_f(x)} ${_f(top)}q-.6-3 .3-6" stroke="${lit?'#1a120c':'#3b2a1e'}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  ${lit?`<circle class="halo2" style="animation-delay:-${k*.7}s" cx="${_f(x)}" cy="${_f(top-14)}" r="${mini?24:34}" fill="url(#llg)"/><g class="llama" style="animation-delay:-${(k*.45).toFixed(2)}s;animation-duration:${(1.3+k*.17).toFixed(2)}s"><path d="M${_f(x)} ${_f(top-1)}c10-6 8-17 0-32c-8 15-10 26 0 32z" fill="#ff8a2a" opacity=".55" filter="url(#fb${sf})"/><path d="M${_f(x)} ${_f(top-3)}c7.5-5 6-13 0-25c-6 12-7.5 20 0 25z" fill="url(#llf)"/><g class="nucleo" style="animation-delay:-${(k*.3).toFixed(2)}s"><path d="M${_f(x)} ${_f(top-4)}c3.2-2.4 3-7 0-13c-3 6-3.2 10.6 0 13z" fill="#fffbe8"/></g><ellipse cx="${_f(x)}" cy="${_f(top-4.2)}" rx="2.3" ry="2.8" fill="#5f9bff" opacity=".55"/></g>`:''}</g>`};
 const orden=[0,1,2,3].sort((a,b)=>Math.sin(ANG[a]*Math.PI/180)-Math.sin(ANG[b]*Math.PI/180));
 const atr=orden.filter(k=>Math.sin(ANG[k]*Math.PI/180)<0),fre=orden.filter(k=>Math.sin(ANG[k]*Math.PI/180)>=0);
 return `<svg class="corona" viewBox="0 0 ${W} ${H}" role="img" aria-label="Corona de Adviento con ${n===0?'ninguna vela encendida':n===1?'una vela encendida':n+' velas encendidas'}"><defs><radialGradient id="llg"><stop offset="0" stop-color="#ffd27a" stop-opacity=".8"/><stop offset=".45" stop-color="#ff9d3d" stop-opacity=".22"/><stop offset="1" stop-color="#ff9d3d" stop-opacity="0"/></radialGradient><linearGradient id="llf" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff6a14"/><stop offset=".5" stop-color="#ffae3e"/><stop offset="1" stop-color="#fff0b0"/></linearGradient><filter id="cb${sf}" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="3"/></filter><filter id="fb${sf}" x="-100%" y="-60%" width="300%" height="220%"><feGaussianBlur stdDeviation="${mini?1.6:2.2}"/></filter><radialGradient id="sp${sf}"><stop offset="0" stop-color="#ffb35c" stop-opacity=".55"/><stop offset=".5" stop-color="#ff9440" stop-opacity=".16"/><stop offset="1" stop-color="#ff9440" stop-opacity="0"/></radialGradient><radialGradient id="mesa${sf}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
 ${n>0?`<ellipse cx="${cx}" cy="${cy-38}" rx="${rx+50}" ry="${ry+70}" fill="url(#llg)" opacity="${(.22+n*.13).toFixed(2)}"/>`:''}
 <ellipse cx="${cx}" cy="${cy+10}" rx="${rx+34}" ry="${ry+16}" fill="url(#mesa${sf})"/><ellipse cx="${cx}" cy="${cy+2}" rx="${rx+6}" ry="${ry+8}" fill="#13291b"/><ellipse cx="${cx}" cy="${cy-1}" rx="${rx}" ry="${ry}" fill="none" stroke="#1d3f27" stroke-width="${mini?20:24}" filter="url(#cb${sf})"/><ellipse cx="${cx}" cy="${cy}" rx="${rx-14}" ry="${ry-7}" fill="#1a1028" opacity=".9"/>
 ${atras}${atr.map(vela).join('')}${frente}${[0,1,2,3].filter(k=>k<n).map(k=>{const q=ANG[k]*Math.PI/180;return `<ellipse class="spill" style="mix-blend-mode:screen;animation-delay:-${k*.6}s" cx="${_f(cx+rx*Math.cos(q))}" cy="${_f(cy+ry*Math.sin(q))}" rx="${mini?44:52}" ry="${mini?20:24}" fill="url(#sp${sf})"/>`}).join('')}${fre.map(vela).join('')}</svg>`}
const ADV={d:ADVIENTO.dias,N:ADVIENTO.dias.length};
function advEstado(){const h=ISO(new Date()),i=ADV.d.findIndex(x=>x.f===h);
 const ini=new Date(ADV.d[0].f+'T00:00:00'),fin=new Date(ADV.d[ADV.N-1].f+'T23:59:59'),ahora=new Date();
 return {i,antes:ahora<ini?Math.ceil((ini-ahora)/864e5):0,despues:ahora>fin}}
const velasHasta=i=>i<0?0:Math.max(0,...ADV.d.slice(0,i+1).map(x=>x.vela||0));
const advFecha=f=>{const d=new Date(f+'T12:00:00');return ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][d.getDay()]+' '+d.getDate()+' de '+MES[d.getMonth()]};
const VELAN=['','primera','segunda','tercera','cuarta'];
function advCard(){const E=advEstado();
 if(E.i>=0){const d=ADV.d[E.i];return `<button class="card advhoy" data-go="adv-${E.i+1}"><span class="advmini">${corona(velasHasta(E.i),320,true)}</span><span class="advt"><span class="tag">Adviento · día ${E.i+1} de ${ADV.N}</span><h4>${esc(d.t)}</h4><span class="meta">${esc(d.cita)}${S.adv&&S.adv[E.i+1]?' · ya lo rezaste':''}</span></span></button>`}
 if(E.antes>0&&E.antes<=21)return `<button class="card advhoy" data-go="adviento"><span class="advmini">${corona(0,320,true)}</span><span class="advt"><span class="tag">Adviento</span><h4>${E.antes===1?'Empieza mañana, domingo 29':'Empieza el domingo 29 de noviembre'}</h4><span class="meta">Un camino de oración para cada día, hasta Nochebuena</span></span></button>`;
 return ''}
/* ——— Tiempos del año: cada devoción aparece y desaparece sola en su fecha ——— */
const d12=(y,m,d)=>new Date(y,m-1,d,12),dmas=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
function pascuaF(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return d12(y,mo,da)}
function bautismoF(y){for(let d=2;d<=8;d++){const x=d12(y,1,d);if(x.getDay()===0)return d>=7?dmas(x,1):dmas(x,7)}}
const TORD=['espiritu','aguinaldos','santa','cuaresma','navidad','pascua','difuntos'];
function tiempos(h=new Date()){const y=h.getFullYear(),hoy=d12(y,h.getMonth()+1,h.getDate()),E=pascuaF(y),L=[];
 const add=(id,ini,fin,pre)=>{const n=Math.round((hoy-ini)/864e5),tot=Math.round((fin-ini)/864e5)+1;
  if(n>=0&&n<tot)L.push({id,dia:n+1,tot,ini,fin});else if(pre&&n<0&&-n<=pre)L.push({id,antes:-n,ini,fin,tot})};
 add('aguinaldos',d12(y,12,16),d12(y,12,24),7);
 if(h.getMonth()===11)add('navidad',d12(y,12,25),bautismoF(y+1));else add('navidad',d12(y-1,12,25),bautismoF(y));
 const ram=dmas(E,-7);add('cuaresma',dmas(E,-46),dmas(ram,-1),5);add('santa',ram,dmas(E,-1),6);
 add('pascua',E,dmas(E,49),0);add('espiritu',dmas(E,40),dmas(E,48),3);add('difuntos',d12(y,11,2),d12(y,11,10),3);
 return L.sort((a,b)=>TORD.indexOf(a.id)-TORD.indexOf(b.id))}
const TINFO={aguinaldos:['Novena de Aguinaldos','Nueve noches en familia junto al pesebre','aguinaldos'],navidad:['Tiempo de Navidad','De Nochebuena al Bautismo del Señor','tiempo-navidad'],cuaresma:['Camino de Cuaresma','Del Miércoles de Ceniza a la Semana Santa','tiempo-cuaresma'],santa:['Semana Santa','Del Domingo de Ramos al Sábado Santo','tiempo-santa'],pascua:['Cincuenta días de Pascua','De la Pascua a Pentecostés','tiempo-pascua'],espiritu:['Novena al Espíritu Santo','Los nueve días antes de Pentecostés','tiempo-espiritu'],difuntos:['Novena por los fieles difuntos','Nueve días de oración por los que amamos','tiempo-difuntos']};
const fechaC=d=>d.getDate()+' de '+MES[d.getMonth()];
/* Ilustraciones animadas de cada tiempo */
/* Ilustraciones pintadas de cada tiempo, con luz y movimiento suaves encima */
const IMGT={aguinaldos:{a:'xMidYMid',g:[[975,75,46,'#fff3c4'],[237,140,40,'#ffd27a'],[386,175,36,'#ff9a52'],[496,205,32,'#ff8fb0'],[268,265,22,'#ffd27a'],[963,480,16,'#ffd27a'],[1043,598,14,'#ffd27a']],v:[[163,516],[241,516],[499,510],[552,490]],s:[640,1366,0,220,26]},
 pascua:{a:'xMinYMid',g:[[845,190,60,'#fff4c8'],[245,500,40,'#fff0b8',.3]],v:[],s:[0,0,0,0,0]},
 cuaresma:{a:'xMaxYMid',g:[[944,243,40,'#ffe2b0']],v:[],s:[0,0,0,0,0]},
 santa:{a:'xMidYMid',g:[[482,428,26,'#ffcf7a'],[1272,548,18,'#ffcf7a'],[600,520,22,'#ffd27a'],[680,600,22,'#ffd27a'],[780,660,22,'#ffd27a'],[880,690,22,'#ffd27a']],v:[],s:[0,0,0,0,0]},
 espiritu:{a:'xMidYMid',g:[[707,110,70,'#fffbe6']],v:[[535,355],[765,372],[845,357],[455,428],[935,418],[815,556],[490,520]],s:[0,0,0,0,0]},
 difuntos:{a:'xMinYMid',g:[[290,368,18,'#ffcf7a'],[420,560,30,'#ffcf7a'],[700,560,30,'#ffcf7a'],[1000,600,30,'#ffcf7a'],[1240,640,30,'#ffcf7a']],v:[],s:[0,1366,0,110,30]},
 navidad:{a:'xMaxYMid',g:[[880,78,50,'#fff6d8'],[433,402,22,'#ffd27a']],v:[],s:[0,1366,0,150,34]}};
function arteImg(id,I){const r=rng(id.length*7+3);let st='';for(let i=0;i<I.s[4];i++){const o=(.4+r()*.6).toFixed(2);st+=`<circle class="tw" style="--o:${o};animation-delay:${(r()*5).toFixed(1)}s" cx="${(I.s[0]+r()*(I.s[1]-I.s[0])).toFixed(0)}" cy="${(I.s[2]+r()*(I.s[3]-I.s[2])).toFixed(0)}" r="${(1.2+r()*1.8).toFixed(1)}" fill="#fff8e6"/>`}
 return `<svg class="tart" viewBox="0 0 1366 768" preserveAspectRatio="${I.a} slice" aria-hidden="true"><defs><radialGradient id="tgl"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><image href="img/t-${id}.webp" width="1366" height="768"/>${st}
 ${I.g.map((g,i)=>`<circle class="latido glT" style="transform-origin:${g[0]}px ${g[1]}px;animation-delay:${(-i*.9).toFixed(1)}s;color:${g[3]}" cx="${g[0]}" cy="${g[1]}" r="${g[2]}" fill="currentColor" opacity="${g[4]||.35}" filter="url(#tbI)"/>`).join('')}
 ${I.v.map((v,i)=>`<ellipse class="llamaT" style="animation-delay:${(-i*.33).toFixed(2)}s" cx="${v[0]}" cy="${v[1]-4}" rx="5" ry="9" fill="#ffe08a" opacity=".55" filter="url(#tbS)"/>`).join('')}
 <filter id="tbI" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="14"/></filter><filter id="tbS" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="3"/></filter></svg>`}
function arteT(id,H=190){if(IMGT[id])return arteImg(id,IMGT[id]);const W=640,k=H/210,
 ridge=(y,a,sd,c)=>{const r=rng(sd),P=Array.from({length:9},(_,i)=>[i*W/8,y-r()*a]);let d=`M0 ${H}L0 ${P[0][1].toFixed(1)}`;for(let i=1;i<P.length;i++){const[x0,y0]=P[i-1],[x1,y1]=P[i],m=((x0+x1)/2).toFixed(1);d+=`C${m} ${y0.toFixed(1)} ${m} ${y1.toFixed(1)} ${x1} ${y1.toFixed(1)}`}return `<path d="${d}L${W} ${H}Z" fill="${c}"/>`},
 niebla=(y,o)=>`<g class="nubT"><ellipse cx="${W*.3}" cy="${y}" rx="${W*.35}" ry="${8*k}" fill="#fff" opacity="${o}" filter="url(#tb)"/><ellipse cx="${W*.78}" cy="${y+4*k}" rx="${W*.28}" ry="${7*k}" fill="#fff" opacity="${o*.8}" filter="url(#tb)"/></g>`,
 capilla=(x,y,s,c,luz,techo)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-16" width="28" height="16" fill="${c}"/><path d="M-17 -16L0 -27L17 -16Z" fill="${techo||c}"/><rect x="-5" y="-40" width="10" height="25" fill="${c}"/><path d="M-6.5 -40L0 -47L6.5 -40Z" fill="${techo||c}"/><rect x="-.8" y="-55" width="1.6" height="9" fill="${c}"/><rect x="-3.2" y="-52" width="6.4" height="1.6" fill="${c}"/>${luz?'<rect class="velaT" x="-2.5" y="-9" width="5" height="9" rx="2.5" fill="#ffcf7a"/><circle class="velaT" cx="0" cy="-32" r="2" fill="#ffcf7a"/>':'<path d="M-3 0v-7a3 3 0 0 1 6 0v7z" fill="#8a5a3a"/>'}</g>`,
 cruz=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><rect x="-2.2" y="-44" width="4.4" height="46"/><rect x="-12" y="-35" width="24" height="3.8"/></g>`,
 aves=(x,y,s)=>`<g class="flota2">${[[0,0],[16,6],[30,-4]].map(([dx,dy])=>`<path d="M${x+dx*s} ${y+dy*s}q${5*s} ${-4*s} ${10*s} 0q${5*s} ${-4*s} ${10*s} 0" stroke="#2a1d33" stroke-width="${1.6*s}" fill="none"/>`).join('')}</g>`,
 pueblo=(x0,x1,yb,s,c,sd)=>{const r=rng(sd);let g='',x=x0;while(x<x1-10*s){const w=(22+r()*18)*s,h=(14+r()*12)*s;g+=`<rect x="${x}" y="${yb-h}" width="${w}" height="${h}" fill="${c}"/><path d="M${x-2*s} ${yb-h}L${x+w/2} ${yb-h-8*s}L${x+w+2*s} ${yb-h}Z" fill="${c}"/><rect class="velaT" style="animation-delay:${(-r()*3).toFixed(1)}s" x="${x+w*.4}" y="${yb-h*.6}" width="${4*s}" height="${5*s}" fill="#ffc46a"/>`;x+=w+3*s}return g},st=(n,yMax,seed)=>{const r=rng(seed);let s='';for(let i=0;i<n;i++){const o=(.3+r()*.7).toFixed(2);s+=`<circle class="tw" style="--o:${o};animation-delay:${(r()*5).toFixed(1)}s" cx="${(r()*W).toFixed(0)}" cy="${(r()*yMax).toFixed(0)}" r="${(.5+r()*1.3).toFixed(1)}" fill="#fff8e6" opacity="${o}"/>`}return s};
 const P={
 aguinaldos:{c:['#0b1630','#1d2a55','#3a2f5c'],b:`${st(60,H*.6,3)}<g class="rayosT" style="transform-origin:${W*.5}px ${H*.2}px">${Array.from({length:12},(_,i)=>`<path d="M${W*.5} ${H*.2}L${W*.5+Math.cos(i*Math.PI/6-.04)*300} ${H*.2+Math.sin(i*Math.PI/6-.04)*300}L${W*.5+Math.cos(i*Math.PI/6+.04)*300} ${H*.2+Math.sin(i*Math.PI/6+.04)*300}Z" fill="#ffe7a6" opacity=".09"/>`).join('')}</g><g class="latido" style="transform-origin:${W*.5}px ${H*.2}px"><circle cx="${W*.5}" cy="${H*.2}" r="22" fill="#ffe9b0" opacity=".25"/><path d="M${W*.5} ${H*.2-15}L${W*.5+4} ${H*.2-4}L${W*.5+15} ${H*.2}L${W*.5+4} ${H*.2+4}L${W*.5} ${H*.2+15}L${W*.5-4} ${H*.2+4}L${W*.5-15} ${H*.2}L${W*.5-4} ${H*.2-4}Z" fill="#fff4cf"/></g>
  <path d="M0 ${H}L0 ${H*.78}Q${W*.25} ${H*.68} ${W*.5} ${H*.76}T${W} ${H*.72}L${W} ${H}Z" fill="#0a1022"/>
  <g transform="translate(${W*.5-70} ${H*.52})"><path d="M0 40L70 0L140 40Z" fill="#3a2a1d"/><rect x="12" y="38" width="116" height="${H*.48-38}" fill="#24180f"/><circle class="velaT" cx="70" cy="${H*.3}" r="38" fill="#ffb347" opacity=".35" filter="url(#tb)"/><path d="M40 ${H*.38}h60l-8 14h-44z" fill="#6b4a2a"/><ellipse cx="70" cy="${H*.37}" rx="14" ry="7" fill="#ffe2a8"/></g>`},
 navidad:{c:['#13305a','#2d5a8a','#e9c27a'],b:`${st(30,H*.5,5)}<g class="rayosT" style="transform-origin:${W*.5}px ${H*.62}px">${Array.from({length:16},(_,i)=>`<path d="M${W*.5} ${H*.62}L${W*.5+Math.cos(i*Math.PI/8)*400} ${H*.62+Math.sin(i*Math.PI/8)*400}L${W*.5+Math.cos(i*Math.PI/8+.07)*400} ${H*.62+Math.sin(i*Math.PI/8+.07)*400}Z" fill="#fff3cc" opacity=".08"/>`).join('')}</g><circle class="latido" style="transform-origin:${W*.5}px ${H*.62}px" cx="${W*.5}" cy="${H*.62}" r="46" fill="#fff1c4" opacity=".55" filter="url(#tb)"/><path d="M${W*.5-34} ${H*.7}q34 18 68 0l-6 16h-56z" fill="#7a5532"/><ellipse cx="${W*.5}" cy="${H*.69}" rx="16" ry="8" fill="#fff6dc"/><path d="M0 ${H}L0 ${H*.86}Q${W*.5} ${H*.78} ${W} ${H*.86}L${W} ${H}Z" fill="#1a2c46"/>`},
 cuaresma:{c:['#3d2d5c','#9a6f9a','#f2c49a'],b:`<circle cx="${W*.78}" cy="${H*.6}" r="${70*k}" fill="#ffd9a8" opacity=".45" filter="url(#tb)"/><circle class="latido" style="transform-origin:${W*.78}px ${H*.6}px" cx="${W*.78}" cy="${H*.6}" r="${20*k}" fill="#ffe7c4"/>${ridge(H*.6,H*.1,11,'#8a6a92')}${niebla(H*.63,.22)}${ridge(H*.72,H*.09,12,'#664e74')}${capilla(W*.28,H*.76,k*.6,'#4a3756',1)}${niebla(H*.76,.18)}${ridge(H*.86,H*.06,13,'#433251')}<path d="M${W*.5} ${H}Q${W*.78} ${H*.5} ${W} ${H*.58}L${W} ${H}Z" fill="#2c2036"/><path class="huellas" d="M${W*.62} ${H}C${W*.66} ${H*.86} ${W*.78} ${H*.8} ${W*.8} ${H*.64}" stroke="#d8b894" stroke-width="${2*k}" fill="none" stroke-dasharray="${5*k} ${8*k}" opacity=".7"/>${cruz(W*.82,H*.62,k*1.1,'#1d1524')}${aves(W*.15,H*.3,k)}`},
 santa:{c:['#2a0d18','#9a3524','#f6a85a'],b:`<circle class="latido" style="transform-origin:${W*.5}px ${H*.68}px" cx="${W*.5}" cy="${H*.68}" r="${80*k}" fill="#ffb466" opacity=".6" filter="url(#tb)"/><circle cx="${W*.5}" cy="${H*.68}" r="${26*k}" fill="#ffd89a"/><g class="nubT"><ellipse cx="${W*.2}" cy="${H*.3}" rx="${90*k}" ry="${6*k}" fill="#f6c99a" opacity=".35"/><ellipse cx="${W*.75}" cy="${H*.2}" rx="${120*k}" ry="${7*k}" fill="#f6c99a" opacity=".28"/><ellipse cx="${W*.55}" cy="${H*.42}" rx="${70*k}" ry="${4*k}" fill="#ffd2a0" opacity=".3"/></g>${ridge(H*.74,H*.06,21,'#6a2620')}<path d="M${W*.22} ${H}Q${W*.5} ${H*.5} ${W*.78} ${H}Z" fill="#240a10"/>${cruz(W*.5,H*.76,k*1.15,'#14050a')}${cruz(W*.42,H*.82,k*.8,'#14050a')}${cruz(W*.58,H*.82,k*.8,'#14050a')}${pueblo(0,W*.26,H,k,'#1a070c',31)}${pueblo(W*.74,W,H,k,'#1a070c',32)}`},
 pascua:{c:['#ffd99e','#fff0d2','#fffaf0'],b:`<g class="rayosT" style="transform-origin:${W*.62}px ${H*.52}px">${Array.from({length:18},(_,i)=>`<path d="M${W*.62} ${H*.52}L${W*.62+Math.cos(i*Math.PI/9)*500} ${H*.52+Math.sin(i*Math.PI/9)*500}L${W*.62+Math.cos(i*Math.PI/9+.05)*500} ${H*.52+Math.sin(i*Math.PI/9+.05)*500}Z" fill="#fff" opacity=".4"/>`).join('')}</g><circle class="latido" style="transform-origin:${W*.62}px ${H*.52}px" cx="${W*.62}" cy="${H*.52}" r="${34*k}" fill="#fff" opacity=".95" filter="url(#tb)"/>${ridge(H*.62,H*.08,41,'#c4d29a')}${capilla(W*.84,H*.6,k*.45,'#f7f2e6',0,'#b7553a')}${ridge(H*.74,H*.08,42,'#9cb874')}${ridge(H*.86,H*.06,43,'#759a52')}<path d="M0 ${H}L0 ${H*.5}Q${W*.1} ${H*.4} ${W*.22} ${H*.5}Q${W*.32} ${H*.6} ${W*.36} ${H}Z" fill="#9b8a74"/><path d="M0 ${H}L0 ${H*.6}Q${W*.12} ${H*.52} ${W*.26} ${H*.66}L${W*.3} ${H}Z" fill="#857560"/><ellipse class="latido" style="transform-origin:${W*.13}px ${H*.78}px" cx="${W*.13}" cy="${H*.78}" rx="${30*k}" ry="${34*k}" fill="#fff4c8" opacity=".8" filter="url(#tb)"/><path d="M${W*.13-17*k} ${H*.92}L${W*.13-17*k} ${H*.74}A${17*k} ${17*k} 0 0 1 ${W*.13+17*k} ${H*.74}L${W*.13+17*k} ${H*.92}Z" fill="#fff6dc"/><circle cx="${W*.27}" cy="${H*.88}" r="${17*k}" fill="#b3a288" stroke="#7d6d58" stroke-width="${2*k}"/>${[.5,.56,.9,.95].map((u,i)=>`<g class="lirio" style="transform-origin:${W*u}px ${H}px;animation-delay:${-i*.7}s"><path d="M${W*u} ${H}L${W*u} ${H-34*k}" stroke="#5f8a4a" stroke-width="${2.2*k}"/><path d="M${W*u} ${H-34*k}l${-8*k} ${-12*k}l${8*k} ${4*k}l${8*k} ${-4*k}z" fill="#fffdf6"/></g>`).join('')}`},
 espiritu:{c:['#7a1f12','#d2542a','#f6b04a'],b:`<g class="rayosT" style="transform-origin:${W*.5}px ${H*.4}px">${Array.from({length:14},(_,i)=>`<path d="M${W*.5} ${H*.4}L${W*.5+Math.cos(i*Math.PI/7)*420} ${H*.4+Math.sin(i*Math.PI/7)*420}L${W*.5+Math.cos(i*Math.PI/7+.06)*420} ${H*.4+Math.sin(i*Math.PI/7+.06)*420}Z" fill="#ffe2a0" opacity=".16"/>`).join('')}</g><g class="flota" style="transform-origin:${W*.5}px ${H*.4}px"><circle cx="${W*.5}" cy="${H*.4}" r="${46*k}" fill="#fff0c8" opacity=".4" filter="url(#tb)"/><g transform="translate(${W*.5} ${H*.4}) scale(${k})"><path d="M0 0c-26-6-44-24-50-40c18 8 34 10 44 18c-2-14 4-26 12-30c4 10 4 22 0 32c12-6 30-8 46-2c-14 6-30 14-38 26c4 10 2 20-4 28c-4-10-8-20-10-32z" fill="#fffaf0"/></g></g>${[[.18,.3],[.3,.18],[.72,.2],[.84,.32],[.24,.5],[.78,.5]].map(([u,v],i)=>`<g class="flota" style="animation-delay:${-i*1.3}s"><path class="llamaT" style="animation-delay:${(-i*.37).toFixed(2)}s" d="M${W*u} ${H*v}c${-5*k} ${-6*k} ${-2*k} ${-13*k} 0 ${-18*k}c${3*k} ${6*k} ${6*k} ${12*k} 0 ${18*k}z" fill="#ffe08a" opacity=".9"/></g>`).join('')}${ridge(H*.8,H*.07,51,'#8a3518')}${capilla(W*.5,H*.86,k*.7,'#5a1f10',1)}${ridge(H*.9,H*.04,52,'#5a1f10')}`},
 difuntos:{c:['#0d1424','#1c2740','#3a4566'],b:`${st(40,H*.5,9)}<circle cx="${W*.22}" cy="${H*.2}" r="${12*k}" fill="#f4ecd6" opacity=".9"/><circle cx="${W*.22+5*k}" cy="${H*.2-3*k}" r="${11*k}" fill="#1a2440"/>${ridge(H*.62,H*.08,61,'#2a3654')}${niebla(H*.66,.16)}${ridge(H*.72,H*.06,62,'#1d2742')}${capilla(W*.86,H*.74,k*.6,'#121a2e',1)}<path d="M0 ${H}L0 ${H*.8}Q${W*.5} ${H*.72} ${W} ${H*.8}L${W} ${H}Z" fill="#0b1020"/>${[.06,.95].map(u=>`<ellipse cx="${W*u}" cy="${H*.7}" rx="${9*k}" ry="${34*k}" fill="#0a0f1c"/>`).join('')}${[.2,.32,.44,.56,.68,.8].map((u,i)=>`<g transform="translate(${W*u} ${H*.84})"><rect x="${-5*k}" y="${-24*k}" width="${10*k}" height="${24*k}" rx="${2*k}" fill="#efe6d4"/><circle class="velaT" style="animation-delay:${-i*.4}s" cx="0" cy="${-32*k}" r="${16*k}" fill="#ffb347" opacity=".35" filter="url(#tb)"/><path class="llamaT" style="animation-delay:${-i*.3}s" d="M0 ${-24*k}c${-5*k} ${-6*k} ${-3*k} ${-12*k} 0 ${-17*k}c${3*k} ${5*k} ${5*k} ${11*k} 0 ${17*k}z" fill="#ffd36a"/><circle cx="${8*k}" cy="${-2*k}" r="${3*k}" fill="${['#e2a0b0','#f3d27a','#f1f1f1'][i%3]}"/><circle cx="${-8*k}" cy="${-2*k}" r="${2.6*k}" fill="${['#f3d27a','#f1f1f1','#e2a0b0'][i%3]}"/></g>`).join('')}`}};
 const p=P[id]||P.navidad;
 return `<svg class="tart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="tg-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.c[0]}"/><stop offset=".6" stop-color="${p.c[1]}"/><stop offset="1" stop-color="${p.c[2]}"/></linearGradient><filter id="tb" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="8"/></filter><filter id="grn"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .45 0 0 0 0 .35 0 0 0 0 .25 0 0 0 .09 0"/></filter><radialGradient id="vgn" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#tg-${id})"/>${p.b}<rect width="${W}" height="${H}" filter="url(#grn)"/><rect width="${W}" height="${H}" fill="url(#vgn)"/></svg>`}
function tCard(t){const I=TINFO[t.id];let tag,h4,meta,go=I[2];
 if(t.antes){tag=I[0];h4=t.antes===1?'Empieza mañana':'Empieza el '+fechaC(t.ini);meta=I[1]}
 else if(t.id==='aguinaldos'){const d=AGUI.dias[t.dia-1];tag='Novena de Aguinaldos · día '+t.dia+' de 9';h4=d[1];meta=(S.agui&&S.agui[new Date().getFullYear()+'-'+t.dia])?'Ya la rezaron hoy':'Toca para rezarla en familia';go='agui-'+t.dia}
 else if(t.id==='espiritu'){const d=TEMPOS.espiritu.dias[t.dia-1];tag='Novena al Espíritu Santo · día '+t.dia;h4='Don de '+d[0].toLowerCase();if(t.dia>7)h4=d[0];meta=d[1]}
 else if(t.id==='difuntos'){const d=TEMPOS.difuntos.dias[t.dia-1];tag='Novena por los difuntos · día '+t.dia;h4=d[0];meta='Una oración por los que amamos'}
 else if(t.id==='santa'){const d=TEMPOS.santa.dias[t.dia-1];tag='Semana Santa';h4=d[0];meta=d[1]}
 else if(t.id==='cuaresma'){const s=cuaSemana(t.dia),w=TEMPOS.cuaresma.semanas[s];tag='Cuaresma · día '+t.dia+' de 40';h4=w[1];meta=w[3]}
 else if(t.id==='pascua'){const w=TEMPOS.pascua.semanas[Math.min(6,Math.floor((t.dia-1)/7))];tag='Pascua · día '+t.dia+' de 50';h4=w[1];meta=w[2]}
 else if(t.id==='navidad'){const h=new Date(),m=h.getMonth(),d=h.getDate(),w=h.getDay(),P=TEMPOS.navidad.partes;let i=1;
  if(m===11&&d===25)i=0;else if(m===11&&d>25&&(w===0||(d===30&&!Array.from({length:6},(_,k)=>new Date(h.getFullYear(),11,26+k)).some(x=>x.getDay()===0))))i=2;else if(m===0&&d===1)i=3;else if(m===0&&w===0&&d>=2&&d<=8)i=4;else if(dmas(t.fin,0).toDateString()===h.toDateString())i=5;
  tag='Tiempo de Navidad';h4=P[i][0];meta=i===0?'Para la mesa de Nochebuena y el día de Navidad':'Una oración para hoy'}
 else{tag=I[0];h4=TEMPOS[t.id].sub;meta='Día '+t.dia}
 return `<button class="card tcard t-${t.id}" data-go="${go}"><span class="tmini">${arteT(t.id,480)}</span><span class="tct"><span class="tag">${esc(tag)}</span><h4>${esc(h4)}</h4><span class="meta">${esc(meta)}</span></span></button>`}
const cuaSemana=dia=>dia<=4?0:Math.min(5,Math.floor((dia-5)/7)+1);
function tiemposCards(){return tiempos().map(tCard).join('')}
const tHdr=(id,t,sub,extra='')=>`<div class="thero t-${id}${IMGT[id]?' timg':''}">${arteT(id,410)}<div class="thtx"><div class="eyebrow">${esc(sub)}</div><h1>${esc(t)}</h1>${extra}</div></div>`;
const tBloque=(tag,titulo,txt,cls='')=>`<div class="card tblq ${cls}">${tag?`<span class="tag">${esc(tag)}</span>`:''}${titulo?`<h3>${esc(titulo)}</h3>`:''}<div class="ttx">${esc(txt).replace(/\n/g,'<br>')}</div></div>`;
/* Novena de Aguinaldos */
R.aguinaldos=()=>{const y=new Date().getFullYear(),T=tiempos().find(x=>x.id==='aguinaldos'),hoy=T&&T.dia,ok=S.agui||{};
 return hdr('Novena de Aguinaldos')+`<div class="fade">${tHdr('aguinaldos','Novena de Aguinaldos','Del 16 al 24 de diciembre',hoy?`<button class="btn" data-go="agui-${hoy}">Rezar el día ${hoy}</button>`:'')}<div class="pad">
 <p class="reader">La novena tradicional de Colombia: nueve noches para preparar el corazón al nacimiento del Niño Dios, en familia, con el pesebre, los gozos y los villancicos.</p>
 <div class="agrid">${AGUI.dias.map((d,i)=>{const f=d12(y,12,16+i),k=y+'-'+(i+1);return `<button class="card aday${hoy===i+1?' hoy':''}${ok[k]?' ok':''}" data-go="agui-${i+1}"><span class="an">${i+1}</span><span class="af">${f.getDate()} dic</span><span class="at">${esc(d[1])}</span>${ok[k]?'<span class="ack">✓</span>':''}</button>`}).join('')}</div>
 <div class="card tblq"><span class="tag">Cómo se reza</span><div class="ttx">Se reúne la familia junto al pesebre. Se reza en este orden: la oración para todos los días, la consideración del día, la oración a la Virgen, la oración a san José, los gozos y la oración al Niño Jesús. Al final se cantan villancicos.</div></div>
 <p class="meta" style="margin-top:10px">Texto tradicional de fray Fernando de Jesús Larrea, con las consideraciones y los gozos de la madre María Ignacia.</p></div></div>`};
function aguiDia(n){n=+n;const d=AGUI.dias[n-1];if(!d)return R.aguinaldos();const y=new Date().getFullYear(),k=y+'-'+n,ok=S.agui&&S.agui[k];
 const paso=(i,t,html)=>`<div class="npaso"><div class="nn">${i}</div><div class="nb"><h3>${esc(t)}</h3>${html}</div></div>`,tx=s=>`<div class="ttx">${esc(s).replace(/\n/g,'<br>')}</div>`;
 const goz=AGUI.gozos.map((g,i)=>`<div class="gstr">${esc(g).replace(/\n/g,'<br>')}</div><div class="gcoro">¡Ven a nuestras almas! ¡Ven, no tardes tanto!</div>`).join('');
 return hdr('Día '+n+' de la novena')+`<div class="fade">${tHdr('aguinaldos',d[0],fechaC(d12(y,12,15+n))+' · '+d[1])}<div class="pad">
 ${oir('agui-'+n,()=>[AGUI.inicio,'Acto de contrición. '+AGUI.contricion,'Oración para todos los días. '+AGUI.todos,'Consideración. '+d[2],'Oración a la Santísima Virgen. '+AGUI.virgen,'Oración a san José. '+AGUI.jose,'Gozos. '+AGUI.coro+' '+AGUI.gozos.join(' '),AGUI.final,'Oración al Niño Jesús. '+AGUI.nino])}
 ${paso(1,'Inicio',tx(AGUI.inicio)+`<details class="orx"><summary>Acto de contrición</summary><div class="orxt"><div>${esc(AGUI.contricion)}</div></div></details>`)}
 ${paso(2,'Oración para todos los días',tx(AGUI.todos)+`<div class="nrez">Se rezan tres Glorias.</div>${oraVer(['Gloria'])}`)}
 ${paso(3,'Consideración · '+d[0],`<div class="ttx cons">${esc(d[2]).replace(/\n\n/g,'</p><p>').replace(/^/,'<p>')}</p></div>`)}
 ${paso(4,'Oración a la Santísima Virgen',tx(AGUI.virgen)+`<div class="nrez">Se rezan tres Avemarías.</div>${oraVer(['Avemaría'])}`)}
 ${paso(5,'Oración a san José',tx(AGUI.jose)+`<div class="nrez">Se reza un Padrenuestro, un Avemaría y un Gloria.</div>${oraVer(['Padrenuestro','Avemaría','Gloria'])}`)}
 ${paso(6,'Gozos',`<div class="gozos"><div class="gcoro grande">${esc(AGUI.coro).replace(/\n/g,'<br>')}</div>${goz}<div class="gcoro grande">${esc(AGUI.final).replace(/\n/g,'<br>')}</div></div>`)}
 ${paso(7,'Oración al Niño Jesús',tx(AGUI.nino))}
 ${paso(8,'Villancicos',`<div class="vchips">${AGUI.villancicos.map(v=>`<span>${esc(v)}</span>`).join('')}</div>${n===9?'<p class="ttx" style="margin-top:10px"><b>¡Feliz Navidad!</b> Esta noche nace el Salvador.</p>':''}`)}
 <button class="btn${ok?' alt':''}" style="width:100%;margin-top:16px" data-aguiok="${n}">${ok?'Día rezado ✓':'Terminamos el día '+n}</button>
 <div class="btns" style="margin-top:12px">${n>1?`<button class="btn alt" data-go="agui-${n-1}">← Día ${n-1}</button>`:''}${n<9?`<button class="btn alt" data-go="agui-${n+1}">Día ${n+1} →</button>`:''}</div></div></div>`}
/* Los demás tiempos */
function tiempoView(id){const T=TEMPOS[id];if(!T)return R.tiempos();const A=tiempos().find(x=>x.id===id),dia=A&&A.dia;let c='';
 if(id==='navidad')c=T.partes.map(p=>tBloque('',p[0],p[1])).join('');
 if(id==='cuaresma'){const s=dia?cuaSemana(dia):-1;c=T.semanas.map((w,i)=>`<div class="card tblq${i===s?' tnow':''}"><span class="tag">${esc(w[0])}${i===s?' · ahora':''}</span><h3>${esc(w[1])}</h3><div class="ttx">${esc(w[2])}</div><div class="tprac"><b>Propuesta:</b> ${esc(w[3])}</div></div>`).join('')+tBloque('Oración de Cuaresma','',T.oracion)+`<button class="card li" data-go="viacrucis"><span class="cemb">${emb('cross')}</span><span><h4>Vía Crucis</h4><span class="meta">Se reza especialmente los viernes de Cuaresma</span></span></button>`}
 if(id==='santa'){const y=new Date().getFullYear(),E=pascuaF(y),ciclo='CAB'[y%3],pas={A:'Mateo 26,14-27,66',B:'Marcos 14,1-15,47',C:'Lucas 22,14-23,56'}[ciclo],vig={A:'Mateo 28,1-10',B:'Marcos 16,1-7',C:'Lucas 24,1-12'}[ciclo];
  c=T.dias.map((d,i)=>`<details class="card tblq tdet${dia===i+1?' tnow':''}"${dia===i+1?' open':''}><summary><span class="tag">${esc(fechaC(dmas(E,i-7)))}${dia===i+1?' · hoy':''}</span><h3>${esc(d[0])}</h3><span class="meta">${esc(d[1])}</span></summary><div class="ttx" style="margin-top:8px">${esc(d[2])}</div><div class="meta" style="margin-top:6px">Evangelio: ${esc(d[3]==='PASION'?pas:d[3]==='VIGILIA'?vig:d[3])}</div><div class="ttx tor">${esc(d[4]).replace(/\n/g,'<br>')}</div><div class="tprac"><b>Para vivirlo:</b> ${esc(d[5])}</div>${i===5?`<div class="sec"><h3 style="font-size:19px">Las siete palabras</h3>${T.palabras.map(p=>`<div class="tpal"><b>${esc(p[0])}</b> <span class="meta">${esc(p[1])}</span><div class="ttx">${esc(p[2])}</div></div>`).join('')}</div><button class="btn alt" style="margin-top:10px" data-go="viacrucis">Rezar el Vía Crucis</button>`:''}</details>`).join('')}
 if(id==='pascua'){const s=dia?Math.min(6,Math.floor((dia-1)/7)):-1;c=tBloque('Regina coeli','Se reza en lugar del Ángelus',T.regina,'tdor')+T.semanas.map((w,i)=>`<div class="card tblq${i===s?' tnow':''}"><span class="tag">${esc(w[0])}${i===s?' · ahora':''}</span><h3>${esc(w[1])}</h3><div class="ttx">${esc(w[2])}</div></div>`).join('')+`<button class="card li" data-go="tiempo-espiritu"><span class="cemb">${emb('dove')}</span><span><h4>Novena al Espíritu Santo</h4><span class="meta">Los nueve días antes de Pentecostés</span></span></button><button class="card li" data-go="vialucis"><span class="cemb">${emb('light')}</span><span><h4>Vía Lucis</h4><span class="meta">El camino de la luz del Resucitado</span></span></button>`}
 if(id==='espiritu')c=T.dias.map((d,i)=>`<div class="card tblq${dia===i+1?' tnow':''}"><span class="tag">Día ${i+1}${dia===i+1?' · hoy':''}</span><h3>${i<7?'Don de '+esc(d[0].toLowerCase()):esc(d[0])}</h3><span class="meta">${esc(d[1])}</span><div class="ttx tor">${esc(d[2])}</div></div>`).join('')+`<div class="card tblq"><span class="tag">Cada día</span><div class="ttx">Después de la oración del día se reza el «Ven, Espíritu Santo».</div>${oraVer(['Ven, Espíritu Santo'])}</div>`;
 if(id==='difuntos')c=T.dias.map((d,i)=>`<div class="card tblq${dia===i+1?' tnow':''}"><span class="tag">Día ${i+1} · ${i+2} de noviembre${dia===i+1?' · hoy':''}</span><h3>${esc(d[0])}</h3><div class="ttx tor">${esc(d[1])}</div></div>`).join('')+tBloque('Al final de cada día','',T.oracion,'tdor');
 return hdr(T.t)+`<div class="fade">${tHdr(id,T.t,T.sub)}<div class="pad"><p class="reader">${esc(T.intro)}</p><div class="stack">${c}</div></div></div>`}
function advF(y){const n=d12(y,12,25);return dmas(n,-((n.getDay()||7)+21))}
function epifF(y){for(let d=2;d<=8;d++){const x=d12(y,1,d);if(x.getDay()===0)return x}}
const rgF=(a,b)=>a.getMonth()===b.getMonth()?'del '+a.getDate()+' al '+fechaC(b):'del '+fechaC(a)+' al '+fechaC(b);
const fL=d=>['dom','lun','mar','mié','jue','vie','sáb'][d.getDay()]+' '+d.getDate()+' '+MES[d.getMonth()].slice(0,3);
R.tiempos=()=>{const n0=new Date(),y=n0.getFullYear(),hoy=d12(y,n0.getMonth()+1,n0.getDate()),act=new Set(tiempos().filter(t=>!t.antes).map(t=>t.id));
 const prox=(f)=>{const a=f(y);return a[1]<hoy?f(y+1):a},Ep=yy=>pascuaF(yy),
 R0={cuaresma:prox(yy=>[dmas(Ep(yy),-46),dmas(Ep(yy),-8)]),santa:prox(yy=>[dmas(Ep(yy),-7),dmas(Ep(yy),-1)]),pascua:prox(yy=>[Ep(yy),dmas(Ep(yy),49)]),espiritu:prox(yy=>[dmas(Ep(yy),40),dmas(Ep(yy),48)]),difuntos:prox(yy=>[d12(yy,11,2),d12(yy,11,10)]),aguinaldos:prox(yy=>[d12(yy,12,16),d12(yy,12,24)]),navidad:prox(yy=>[d12(yy-1,12,25),bautismoF(yy)])};
 if(R0.navidad[1]<hoy||n0.getMonth()===11&&n0.getDate()<25)R0.navidad=[d12(y,12,25),bautismoF(y+1)];
 const an=d=>d.getFullYear()!==y?' de '+d.getFullYear():'',F={};for(const k in R0){const[a,b]=R0[k];F[k]=(k==='cuaresma'?'desde el '+fechaC(a)+an(a):k==='navidad'?fechaC(a)+an(a)+' al '+fechaC(b)+an(b):rgF(a,b)+an(b))}
 return hdr('Devociones del año')+`<div class="pad fade" style="padding-top:12px"><p class="meta">Cada una aparece sola en el inicio cuando llega su tiempo. Puedes abrirlas en cualquier momento.</p><div class="stack">${(()=>{return Object.keys(R0).sort((a,b)=>(act.has(b)-act.has(a))||(R0[a][0]-R0[b][0]))})().map(id=>`<button class="card tlist t-${id}" data-go="${TINFO[id][2]}"><span class="tmini">${arteT(id,480)}</span><span class="tct"><span class="tag">${act.has(id)?'Ahora':esc(F[id])}</span><h4>${esc(TINFO[id][0])}</h4><span class="meta">${esc(TINFO[id][1])}</span></span></button>`).join('')}</div>${sello()}</div>`};
R.adviento=()=>{const E=advEstado(),n=E.i>=0?velasHasta(E.i):E.despues?4:0,ok=S.adv||{},hechos=Object.keys(ok).length;
 return hdr('Adviento')+`<div class="advb"><div class="advw">${corona(n)}</div><div class="advbt"><div class="eyebrow">Camino de oración · ciclo B</div><h1>Adviento 2026</h1><p>Del domingo 29 de noviembre a la mañana de Nochebuena</p></div></div>
 <div class="pad fade" style="padding-top:14px">
 ${E.i>=0?`<button class="btn" style="width:100%" data-go="adv-${E.i+1}">Rezar el día de hoy · ${esc(ADV.d[E.i].t)}</button>`:E.antes>0?`<div class="card goal"><span class="tag">Falta${E.antes===1?'':'n'} ${E.antes} día${E.antes===1?'':'s'}</span><div style="font:calc(16.5px*var(--fs))/1.5 var(--read);margin-top:4px">El camino empieza el domingo 29 de noviembre. Mientras tanto, puedes preparar la corona y leer cómo se usa.</div></div>`:''}
 ${hechos?`<div class="meta" style="margin:10px 2px 0">Has rezado ${hechos} de ${ADV.N} días.</div>`:''}
 <div class="key" style="margin-top:12px">${esc(ADVIENTO.intro)}</div>
 <div class="card" style="margin-top:12px"><span class="tag">Cómo hacerlo</span><div style="font:calc(16.5px*var(--fs))/1.55 var(--read);margin-top:4px">${esc(ADVIENTO.comoUsar)}</div></div>
 <div class="sec"><h3>Las velas de la corona</h3><div class="stack">${ADVIENTO.velas.map((v,k)=>`<div class="card velarow${k<n?' on':''}"><span class="vdot ${v[1]}"></span><span><h4>${VELAN[k+1][0].toUpperCase()+VELAN[k+1].slice(1)} vela · ${esc(v[0])}</h4><span class="meta">${esc(v[2])}</span></span></div>`).join('')}</div></div>
 <div class="card pal" style="margin-top:12px"><span class="tag">Bendición de la corona</span><div style="font:italic calc(17px*var(--fs))/1.6 var(--read);margin-top:6px">${esc(ADVIENTO.corona)}</div></div>
 ${ADVIENTO.semanas.map(s=>`<div class="sec"><h3>${s.n<4?'Semana '+['I','II','III'][s.n-1]+' · ':''}${esc(s.t)}</h3><div class="meta" style="margin:-4px 0 8px">${esc(s.sub)}</div><p class="reader" style="margin:0 0 10px">${esc(s.intro)}</p><div class="stack">${ADV.d.map((d,j)=>d.sem!==s.n?'':`<button class="card li${ok[j+1]?' done':''}${j===E.i?' advh':''}" data-go="adv-${j+1}"><span class="pn">${new Date(d.f+'T12:00:00').getDate()}</span><span><h4>${esc(d.t)}</h4><span class="meta">${esc(d.lit)} · ${esc(d.cita)}</span>${j===E.i?'<span class="meta pill">Hoy</span>':''}</span></button>`).join('')}</div></div>`).join('')}
 ${sello()}</div>`};
function advDia(k){k=+k;const d=ADV.d[k-1];if(!d)return R.adviento();const i=k-1,n=velasHasta(i);
 return hdr('Adviento · día '+k+' de '+ADV.N)+`<div class="advb chico"><div class="advw">${corona(n)}</div><div class="advbt"><div class="eyebrow">${esc(d.lit)}</div><h1>${esc(d.t)}</h1><p>${esc(advFecha(d.f))}</p></div></div>
 <div class="pad fade" style="padding-top:14px">
 ${oir('adv',()=>[d.lit+'.',d.t+'.',d.ant?'Antífona. '+d.ant:'',d.cita+'.',d.lee,'Para meditar.',d.medita,'Para servir hoy.',d.sirve,'Oración.',d.ora,ADVIENTO.cierre].filter(Boolean))}
 ${d.nota?`<div class="card advnota"><span aria-hidden="true">✦</span> ${esc(d.nota)}</div>`:''}
 ${d.vela?`<div class="card velarow on" style="margin-top:10px"><span class="vdot ${ADVIENTO.velas[d.vela-1][1]}"></span><span><h4>Hoy se enciende la ${VELAN[d.vela]} vela · ${esc(ADVIENTO.velas[d.vela-1][0])}</h4><span class="meta">${esc(ADVIENTO.velas[d.vela-1][2])}</span></span></div>`:''}
 ${k===1?`<div class="card pal" style="margin-top:10px"><span class="tag">Bendición de la corona</span><div style="font:italic calc(16.5px*var(--fs))/1.6 var(--read);margin-top:5px">${esc(ADVIENTO.corona)}</div></div>`:''}
 <div class="card moment" style="margin-top:10px"><div class="n">1</div><div style="font:calc(16.5px*var(--fs))/1.5 var(--read)">Haz silencio un momento. ${n?'Si tienes la corona, enciende '+(n===1?'la primera vela':'las '+n+' velas')+'.':''} Haz la señal de la cruz.</div></div>
 ${d.ant?`<div class="card pal advant" style="margin-top:10px"><span class="tag">Antífona «Oh» de hoy</span><div style="font:italic calc(17.5px*var(--fs))/1.6 var(--read);margin-top:6px">${esc(d.ant)}</div></div>`:''}
 <div class="card pal" style="margin-top:10px"><span class="tag">La Palabra · ${esc(d.cita)}</span><div style="font:calc(17px*var(--fs))/1.6 var(--read);margin-top:6px">${esc(d.lee)}</div><div class="meta" style="margin-top:8px">Si puedes, lee el pasaje completo en tu Biblia, despacio.</div></div>
 <div class="card" style="margin-top:10px"><span class="tag">Para meditar</span><div style="font:calc(17px*var(--fs))/1.65 var(--read);margin-top:6px">${esc(d.medita)}</div></div>
 <div class="card moment" style="margin-top:10px"><div class="n">2</div><div style="font:calc(16.5px*var(--fs))/1.5 var(--read)">Quédate un minuto en silencio con lo que más te tocó.</div></div>
 <div class="card goal" style="margin-top:10px"><span class="tag">Para servir hoy</span><div style="font:calc(16.5px*var(--fs))/1.55 var(--read);margin-top:4px">${esc(d.sirve)}</div></div>
 <div class="card pal" style="margin-top:10px"><span class="tag">Oración</span><div style="font:italic calc(17px*var(--fs))/1.65 var(--read);margin-top:6px">${esc(d.ora)}</div></div>
 <div class="card" style="margin-top:10px"><span class="tag">Al terminar</span><div style="font:italic calc(16.5px*var(--fs))/1.6 var(--read);margin-top:5px">${esc(ADVIENTO.cierre)}</div><div class="meta" style="margin-top:6px">Se reza el Padrenuestro, el Avemaría y el Gloria.</div>${oraVer(['Padrenuestro','Avemaría','Gloria'])}</div>
 <div class="pager" style="margin-top:14px">${i>0?`<button class="card" data-go="adv-${k-1}"><small>Día anterior</small>${esc(ADV.d[i-1].t)}</button>`:'<span></span>'}${i<ADV.N-1?`<button class="card" data-go="adv-${k+1}"><small>Día siguiente</small>${esc(ADV.d[i+1].t)}</button>`:'<button class="card" data-go="adviento"><small>Terminamos</small>Volver al Adviento</button>'}</div>
 ${sello()}</div>`}

R.vialucis=()=>hdr('Vía Lucis')+`<div class="pad fade" style="padding-top:14px">
 <div class="key">${esc(VIALUCIS.intro)}</div>
 <div class="card" style="margin-top:12px"><span class="tag">En cada estación se dice</span><div style="font:calc(16.5px*var(--fs))/1.55 var(--read);margin-top:4px">— Te alabamos, Cristo resucitado.<br>— Porque con tu victoria nos diste la vida.</div></div>
 ${indice('vialucis',VIALUCIS.e.length,'estación')}
 ${VIALUCIS.e.map((e,i)=>`<div class="sec blq${marcaDe('vialucis')===i?' aqui':''}" id="b-${i}"><div class="mhead"><span class="pn">${i+1}</span><div><h3 style="margin:0;font-size:19px">${esc(e[0])}</h3><div class="meta">${esc(e[1])}</div></div></div>
  ${VLHAY.includes(i)?`<img class="vcimg" src="img/vl-${String(i+1).padStart(2,'0')}.webp" alt="Estación ${i+1}: ${esc(e[0])}" loading="lazy" decoding="async" width="600" height="600">`:''}
  <div class="card"><div style="font:calc(16.5px*var(--fs))/1.55 var(--read)">${esc(e[2])}</div><div class="puente">${esc(e[3])}</div><div class="bpie">${oir('b-'+i,()=>[ORD[i]+' estación. '+e[0]+'.','Te alabamos, Cristo resucitado, porque con tu victoria nos diste la vida.',e[2],e[3]])}${marcaBtn('vialucis',i)}</div></div></div>`).join('')}
 <div class="card pal" style="margin-top:14px"><span class="tag">Al terminar</span><div style="font:italic calc(17px*var(--fs))/1.6 var(--read);margin-top:5px">Se canta o se reza el Gloria, y se pide el Espíritu Santo sobre lo que viene.</div></div>${sello()}</div>`;

R.adoracion=()=>hdr('Media hora de adoración')+`<div class="pad fade" style="padding-top:14px">
 <div class="key">${esc(ADORACION.intro)}</div>
 <div class="stack" style="margin-top:12px">${ADORACION.pasos.map((x,i)=>`<div class="card moment"><div class="n">${i+1}</div><div style="flex:1;min-width:0"><div class="row"><h4 style="margin:0;font:600 17px var(--ui)">${esc(x[1])}</h4><span class="min">${x[0]} min</span></div><div style="font:calc(16.5px*var(--fs))/1.5 var(--read);margin-top:3px">${esc(x[2])}</div></div></div>`).join('')}</div>${sello()}</div>`;

R.esquemas=()=>{const ref=(n)=>{const o=ORAC.find(x=>x[0]===n);if(o)return o[2];const s=ORSIT.find(x=>x[0]===n);return s?s[2]:''};
 const paso=(p,k)=>p[0]==='l'?`<div class="esql"><span class="tag">Palabra de Dios · ${esc(p[1])}</span><div class="esqt">${esc(p[2])}</div></div>`
  :p[0]==='o'||p[0]==='r'?`<div class="esqo"><span class="tag">${p[0]==='o'?esc(p[1]):'Oramos juntos · '+esc(p[1])}${p[2]&&p[0]==='r'?' · '+esc(p[2]):''}</span><div class="esqt">${esc(p[0]==='o'?p[2]:ref(p[1]))}</div></div>`
  :`<div class="esqg${p[0]==='s'?' sil':''}"><span class="n">${k}</span><div>${esc(p[1])}</div></div>`;
 return hdr('Oración para reuniones')+`<div class="pad fade" style="padding-top:14px">
 <p class="meta">Para abrir o cerrar una reunión. Todo está aquí: basta seguirlo en orden.</p>
 <div class="stack" style="margin-top:12px">${ESQ.map((e,i)=>{let k=0;return `<details class="det orc" id="esq-${i}"><summary>${esc(e[0])}<small>${esc(e[2])}</small></summary><div class="esq">${e[3].map(p=>paso(p,(p[0]==='g'||p[0]==='s')?++k:k)).join('')}</div></details>`}).join('')}</div>
 <p class="meta" style="margin-top:14px">${esc(ESQTA)}</p>${sello()}</div>`};

R.santoral=()=>{const d=new Date(),k=(d.getMonth()+1)*100+d.getDate();let M={};SORD.forEach(i=>{const s=SANTOS[i];(M[s[0]]=M[s[0]]||[]).push(s)});
 return hdr('Santoral')+`<div class="pad fade" style="padding-top:12px"><p class="meta">Santos y fiestas cercanas al servicio de la caridad. Conviene contrastar las fechas con el calendario litúrgico de la Diócesis.</p>${Object.keys(M).sort((a,b)=>a-b).map(m=>`<div class="sec" style="margin-top:16px"><h3 style="font-size:20px;text-transform:capitalize">${MES[m-1]}</h3><div class="stack">${M[m].map(s=>`<button class="card li ${s[0]*100+s[1]===k?'hoyx':''}" data-go="santo-${SANTOS.indexOf(s)}"><span class="sadot">${santoArt(s,'mini')}</span><span><h4>${s[1]} · ${esc(s[2])}</h4><span class="meta">${esc(s[3])}</span></span></button>`).join('')}</div></div>`).join('')}</div>`};
function santoView(m,dd){const s=(dd===undefined)?SANTOS[+m]:SANTOS.find(x=>x[0]===+m&&x[1]===+dd);if(!s)return R.santoral();
 S.read['santo-'+SANTOS.indexOf(s)]=1;save();
 const V=SVIDA[s[2]]||null,i=SANTOS.indexOf(s),p=SPOS[i],pr=SANTOS[SORD[(p-1+SORD.length)%SORD.length]],sg=SANTOS[SORD[(p+1)%SORD.length]];
 return hdr('Santo')+`<div class="pad fade" style="padding-top:14px">
 ${SANTOIMG[s[2]]?`<img class="stimg" src="img/st-${SANTOIMG[s[2]]}.webp" alt="${esc(s[2])}" loading="lazy" decoding="async" width="600" height="600">`:`<div class="santohero">${santoArt(s,'big')}</div>`}
 <div class="eyebrow" style="text-align:center;margin-top:10px">${s[1]} de ${MES[s[0]-1]}${V?' · '+esc(V.d):''}</div>
 <h1 style="font-size:30px;text-align:center;margin:4px 0 2px">${esc(s[2])}</h1>
 <p class="ask" style="text-align:center">${esc(s[3])}</p>
 ${V?`<div class="oirc">${oir('santo',()=>[s[2]+'. '+s[3]+'.',s[4],...V.v,V.f&&V.f[0]?'Una frase suya: '+V.f[0]:'',V.s,V.o])}</div>`:''}
 <div class="key">${esc(s[4])}</div>
 ${V?`<div class="sec"><h3>Su vida</h3><div class="reader vida">${V.v.map(x=>`<p>${esc(x)}</p>`).join('')}</div></div>`:''}
 ${V&&V.f&&V.f[0]?`<figure class="quote"><span class="qm">${emb('quote')}</span><blockquote>${esc(V.f[0])}</blockquote><figcaption><span class="med">${esc(s[2].replace(/^(San|Santa|Santo|Beato|Nuestra|Todos|Asunción|Inmaculada)\s+/,'')[0])}</span><span><b>${esc(s[2])}</b><br>${esc(V.f[1])}</span></figcaption></figure>`:''}
 ${V?`<div class="card goal" style="margin-top:14px"><span class="tag">Qué nos dice en la Pastoral Social</span><div style="font:calc(16.5px*var(--fs))/1.55 var(--read);margin-top:5px">${esc(V.s)}</div></div>`:''}
 ${V?`<div class="card pal" style="margin-top:12px"><span class="tag">Oración</span><div style="font:italic calc(17px*var(--fs))/1.6 var(--read);margin-top:5px">${esc(V.o)}</div></div>`:''}
 <div class="btns" style="margin-top:12px"><button class="btn alt" id="shs" data-i="${i}">${compLbl()}</button></div>
 <div class="card pal" style="margin-top:12px"><span class="tag">Palabra para hoy</span><q>${esc(PALABRA[(s[0]*31+s[1])%PALABRA.length][0])}</q><span class="meta">${esc(PALABRA[(s[0]*31+s[1])%PALABRA.length][1])}</span></div>
 <div class="pager" style="margin-top:14px"><button class="card" data-go="santo-${SANTOS.indexOf(pr)}"><small>${pr[1]} de ${MES[pr[0]-1]}</small>${esc(pr[2])}</button><button class="card" data-go="santo-${SANTOS.indexOf(sg)}"><small>${sg[1]} de ${MES[sg[0]-1]}</small>${esc(sg[2])}</button></div>
 <button class="card li" data-go="santoral" style="margin-top:10px"><span class="cemb">${emb('crown')}</span><span><h4>Ver el santoral completo</h4><span class="meta">Los ${SANTOS.length} santos del año, por mes</span></span></button>
 </div>`}
/* ================= Buzón ================= */
const BUZON_URL='https://davidobandoh-sudo.github.io/Pastoral-Social-Caldas---Estudio-DSI/mensajes.json';
function msgs(){try{const d=JSON.parse(localStorage.getItem('buzon')||'null');return (d&&d.mensajes)||[]}catch(e){return []}}
function msgNoLeidos(){const r=S.msgRead||{};return msgs().filter(m=>!r[m.id]).length}
function marcarLeido(id){S.msgRead=S.msgRead||{};S.msgRead[id]=1;save()}
const TIPO={aviso:['Aviso','chat','#2a5d4e'],encuentro:['Encuentro','people','#a8741f'],formacion:['Formación','book','#3d5a99'],oracion:['Oración','dove','#7a4f9a'],urgente:['Urgente','alert','#b23a32']};
const tipoDe=m=>TIPO[m.tipo]||TIPO.aviso;
const LN=()=>{try{return NATIVO()&&Capacitor.Plugins.LocalNotifications}catch(e){return null}};
const hoyIso=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())};
const isoD=f=>{const[y,m,d]=(f||'').split('-').map(Number);return y?new Date(y,m-1,d,12):null};
const diasA=f=>{const a=isoD(f),b=isoD(hoyIso());return a?Math.round((a-b)/864e5):null};
function relFecha(f){const n=diasA(f);if(n===null)return '';if(n===0)return 'Hoy';if(n===-1)return 'Ayer';if(n<0&&n>-7)return 'Hace '+(-n)+' días';const d=isoD(f);return d.getDate()+' '+MES[d.getMonth()].slice(0,3)+(d.getFullYear()!==new Date().getFullYear()?' '+d.getFullYear():'')}
function horaTxt(h){if(!h)return '';const[H,M]=h.split(':').map(Number);if(isNaN(H))return h;return ((H%12)||12)+':'+String(M||0).padStart(2,'0')+(H<12?' a. m.':' p. m.')}
function cuandoTxt(m){if(m.evento){const d=isoD(m.evento);return ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][d.getDay()]+' '+d.getDate()+' de '+MES[d.getMonth()]+(m.hora?', '+horaTxt(m.hora):'')}return m.cuando||''}
function faltan(m){if(!m.evento)return '';const n=diasA(m.evento);return n<0?'Ya pasó':n===0?'Es hoy':n===1?'Es mañana':'Faltan '+n+' días'}
const proxEvento=()=>msgs().filter(m=>m.evento&&diasA(m.evento)>=0).sort((a,b)=>a.evento.localeCompare(b.evento))[0];
function gcal(m){const p=n=>String(n).padStart(2,'0'),d=isoD(m.evento);let dt;
 if(m.hora){const[H,M]=m.hora.split(':').map(Number),a=new Date(d);a.setHours(H,M||0,0);const b=new Date(a.getTime()+2*36e5),f=x=>x.getFullYear()+p(x.getMonth()+1)+p(x.getDate())+'T'+p(x.getHours())+p(x.getMinutes())+'00';dt=f(a)+'/'+f(b)}
 else{const b=new Date(d.getTime()+864e5),f=x=>x.getFullYear()+p(x.getMonth()+1)+p(x.getDate());dt=f(d)+'/'+f(b)}
 return 'https://calendar.google.com/calendar/render?action=TEMPLATE&ctz=America/Bogota&text='+encodeURIComponent(m.titulo)+'&dates='+dt+'&details='+encodeURIComponent((m.texto||'').slice(0,600)+'\n\n'+FIRMA)+(m.lugar?'&location='+encodeURIComponent(m.lugar):'')}
const mapa=l=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(l+', Caldas, Antioquia');
/* Lo que dice el aviso del teléfono: el título del mensaje y, si es un encuentro, cuándo y dónde */
function avisoTexto(L){if(L.length>1)return [L.length+' mensajes nuevos de la Pastoral Social',L.map(m=>m.titulo).join(' · ')];
 const m=L[0],t=tipoDe(m),c=cuandoTxt(m);return [(m.tipo==='urgente'?'Urgente: ':'')+m.titulo,(c?c+(m.lugar?' · '+m.lugar:'')+'. ':'')+((m.texto||'').split('\n')[0]).slice(0,140)]}
function notificar(L,prueba){const[t,b]=avisoTexto(L),go=L.length===1&&!prueba?'msg-'+L[0].id:'buzon';
 const ln=LN();if(ln){ln.schedule({notifications:[{id:Math.floor(Date.now()%2e9),title:t,body:b,largeBody:b,smallIcon:'ic_stat_caritas',iconColor:'#12382E',extra:{go}}]}).catch(()=>{});return true}
 if(typeof Notification==='undefined'||Notification.permission!=='granted')return false;
 const o={body:b,icon:'icon-192.png',badge:'icon-192.png',tag:'buzon-'+go,data:{go}};
 if(navigator.serviceWorker&&navigator.serviceWorker.controller){navigator.serviceWorker.ready.then(r=>r.showNotification(t,o)).catch(()=>{});return true}
 try{const n=new Notification(t,o);n.onclick=()=>{window.focus();go&&(location.hash=go)};return true}catch(e){return false}}
function avisar(L){if(S.msgAviso&&L.length)notificar(L)}
/* En Android, un revisor en segundo plano mira el buzón cada ~15 min aunque la app esté cerrada */
const BR=()=>{try{return NATIVO()&&Capacitor.Plugins.BackgroundRunner}catch(e){return null}};
function brSync(ids){const br=BR();if(!br)return;const d={};if(ids)d.ids=ids;d.on=!!S.msgAviso;br.dispatchEvent({label:'com.estudiodsi.app.buzon',event:'sincronizar',details:d}).catch(()=>{})}
(()=>{const br=BR();if(br)try{br.addListener('backgroundRunnerNotificationReceived',e=>{const g=e&&(e.extra&&e.extra.go||e.notification&&e.notification.extra&&e.notification.extra.go);location.hash=g||'buzon'})}catch(e){}})();
(()=>{const ln=LN();if(ln)try{ln.addListener('localNotificationActionPerformed',e=>{const g=e&&e.notification&&e.notification.extra&&e.notification.extra.go;if(g)location.hash=g})}catch(e){}})();
async function pedirAvisos(){const ln=LN();
 if(ln){try{let p=await ln.checkPermissions();if(p.display!=='granted')p=await ln.requestPermissions();return p.display==='granted'}catch(e){return false}}
 if(typeof Notification==='undefined')return false;if(Notification.permission==='granted')return true;if(Notification.permission==='denied')return false;
 try{return (await Notification.requestPermission())==='granted'}catch(e){return false}}
function estadoAvisos(){if(LN())return S.msgAviso?'on':'off';if(typeof Notification==='undefined')return 'no';if(Notification.permission==='denied')return 'bloq';return S.msgAviso&&Notification.permission==='granted'?'on':'off'}
function traerMensajes(cb){
 if(!navigator.onLine){cb&&cb(0);return}
 fetch(BUZON_URL+'?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{
  if(!j||!Array.isArray(j.mensajes)){cb&&cb(0);return}
  const antes=new Set(msgs().map(m=>m.id)),primera=!localStorage.getItem('buzon');
  localStorage.setItem('buzon',JSON.stringify(j));S.buzRev=Date.now();save();
  const N=j.mensajes.filter(m=>!antes.has(m.id)&&!(S.msgRead&&S.msgRead[m.id]));
  if(BR())brSync(j.mensajes.map(m=>m.id));else if(N.length&&!primera)avisar(N);
  cb&&cb(N.length);
 }).catch(()=>cb&&cb(0));
}
/* Una pantalla de teléfono de muestra con el aviso tal como llega */
function telAviso(L,modo){const d=new Date(),p=n=>String(n).padStart(2,'0'),[t,b]=avisoTexto(L);
 const fecha=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][d.getDay()]+', '+d.getDate()+' de '+MES[d.getMonth()];
 const card=`<div class="ntf"><div class="ntf-h"><img src="icon-192.png" alt=""><span>Cáritas Caldas</span><span class="ntf-t">· ahora</span></div><b>${esc(t)}</b><p>${esc(b)}</p></div>`;
 return `<div class="tel ${modo==='uso'?'uso':''}" aria-label="Muestra de cómo se ve el aviso en el teléfono"><div class="tel-s"><div class="tel-bar"><span>${p(d.getHours())}:${p(d.getMinutes())}</span><span class="tel-ic"><i></i><i></i><i></i></span></div>
 <div class="tel-lock"><div class="tel-hora">${p(d.getHours())}:${p(d.getMinutes())}</div><div class="tel-fecha">${fecha}</div></div>
 <div class="tel-app"><div class="tel-appbar"></div><div class="tel-l"></div><div class="tel-l c"></div><div class="tel-l"></div></div>
 <div class="tel-n">${card}</div></div></div>`}
function muestraAviso(L){const o=document.createElement('div');o.className='hojaN';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Cómo llega un aviso');
 const est=estadoAvisos();
 o.innerHTML=`<div class="hojaN-c"><div class="hojaN-h"><h3>Así les llega el aviso</h3><button class="ic" data-cerrar aria-label="Cerrar"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>
 <div class="seg" role="tablist"><button class="sel" data-modo="lock" role="tab" aria-selected="true">Teléfono bloqueado</button><button data-modo="uso" role="tab" aria-selected="false">Mientras lo usan</button></div>
 ${telAviso(L,'lock')}
 <p class="meta" style="margin:12px 2px 0">Al tocarlo se abre la app directamente en el mensaje. El aviso llega cuando la app revisa el buzón: al abrirla o al volver a ella, y en el teléfono queda guardado aunque no haya internet.</p>
 <div class="btns" style="margin-top:12px">${est==='no'?'':`<button class="btn" data-probar>Enviarme un aviso de prueba</button>`}</div></div>`;
 const cerrar=()=>{o.remove();document.removeEventListener('keydown',k)},k=e=>{if(e.key==='Escape')cerrar()};document.addEventListener('keydown',k);
 o.addEventListener('click',async e=>{const t=e.target;if(t===o||t.closest('[data-cerrar]'))return cerrar();
  const md=t.closest('[data-modo]');if(md){o.querySelectorAll('[data-modo]').forEach(x=>{x.classList.toggle('sel',x===md);x.setAttribute('aria-selected',x===md)});o.querySelector('.tel').classList.toggle('uso',md.dataset.modo==='uso');return}
  if(t.closest('[data-probar]')){const ok=await pedirAvisos();if(!ok){aviso('El teléfono no dejó mostrar avisos. Actívalos en los ajustes de la app.');return}notificar(L,true);aviso('Listo: mira la barra de avisos de tu teléfono')}});
 document.body.appendChild(o);o.querySelector('[data-modo]').focus()}
let bfil='';
R.buzon=()=>{const r=S.msgRead||{},T=msgs(),L=T.slice().sort((a,b)=>(!!b.fijado-!!a.fijado)||(b.fecha||'').localeCompare(a.fecha||'')),nl=L.filter(m=>!r[m.id]).length,ev=proxEvento(),est=estadoAvisos();
 const tipos=[...new Set(L.map(m=>m.tipo||'aviso'))],F=L.filter(m=>!bfil||(m.tipo||'aviso')===bfil),nue=F.filter(m=>!r[m.id]),vie=F.filter(m=>r[m.id]);
 const item=m=>{const t=tipoDe(m),c=cuandoTxt(m);return `<button class="card bmsg${r[m.id]?'':' nuevo'}${m.tipo==='urgente'?' urg':''}" data-go="msg-${esc(m.id)}" style="--tc:${t[2]}"><span class="bic">${emb(t[1])}</span><span class="bct">
  <span class="bmeta">${r[m.id]?'':'<span class="punto" aria-label="Sin leer"></span>'}<span class="btipo">${esc(t[0])}</span>${m.fijado?'<span class="bfij">Fijado</span>':''}<span class="bfe">${esc(relFecha(m.fecha))}</span></span>
  <h4>${esc(m.titulo)}</h4>${c?`<span class="bcuando">${esc(c)}${m.lugar?' · '+esc(m.lugar):''}</span>`:''}<span class="meta corte">${esc((m.texto||'').split('\n')[0])}</span></span></button>`};
 const rev=S.buzRev?Math.round((Date.now()-S.buzRev)/6e4):null,revT=rev===null?'':rev<1?'Revisado hace un momento':rev<60?'Revisado hace '+rev+' min':'Revisado hace '+Math.round(rev/60)+' h';
 return hdr('Buzón')+`<div class="pad fade" style="padding-top:14px">
 <div class="bhead"><div><div class="eyebrow">Pastoral Social · Línea de Jóvenes</div><h2>${nl?nl===1?'Tienes un mensaje nuevo':'Tienes '+nl+' mensajes nuevos':'Estás al día'}</h2><div class="bsub"><span class="meta">${L.length?L.length+(L.length===1?' mensaje':' mensajes')+' en total':'Aquí llegan los avisos de la Diócesis'}</span>${nl?'<button class="lnk" id="bleido">Marcar todo como leído</button>':''}</div></div></div>
 ${ev?`<button class="card bevt" data-go="msg-${esc(ev.id)}"><span class="bcal"><b>${isoD(ev.evento).getDate()}</b><i>${MES[isoD(ev.evento).getMonth()].slice(0,3)}</i></span><span><span class="tag">Próximo encuentro · ${esc(faltan(ev))}</span><h4>${esc(ev.titulo)}</h4><span class="meta">${esc(cuandoTxt(ev))}${ev.lugar?' · '+esc(ev.lugar):''}</span></span></button>`:''}
 <div class="card bavis"><div class="bav-r"><span class="bav-ic ${est}">${emb('alert')}</span><span><b>Avisos en el teléfono</b><span class="meta">${est==='on'?(BR()?'Activados: llegan aunque la app esté cerrada, a veces con unos minutos de espera.':'Activados: te avisamos cuando llegue algo.'):est==='bloq'?'Bloqueados en los ajustes del teléfono para esta app.':est==='no'?'Este navegador no muestra avisos. Instala la app para recibirlos.':'Desactivados. Actívalos para no perderte un encuentro.'}</span></span>
 ${est==='no'||est==='bloq'?'':`<label class="swt"><input type="checkbox" id="avtog" ${est==='on'?'checked':''} aria-label="Avisarme cuando llegue un mensaje"><i></i></label>`}</div></div>
 ${tipos.length>1?`<div class="chips" style="margin-top:14px"><button class="chip ${bfil?'':'sel'}" data-bf="">Todos</button>${tipos.map(k=>`<button class="chip ${bfil===k?'sel':''}" data-bf="${k}">${esc((TIPO[k]||TIPO.aviso)[0])}</button>`).join('')}</div>`:''}
 ${L.length?`${nue.length?`<div class="sec" style="margin-top:16px"><h3 class="bgr">Nuevos</h3><div class="stack">${nue.map(item).join('')}</div></div>`:''}
 ${vie.length?`<div class="sec" style="margin-top:${nue.length?20:16}px"><h3 class="bgr">${nue.length?'Anteriores':'Mensajes'}</h3><div class="stack">${vie.map(item).join('')}</div></div>`:''}
 ${!F.length?'<p class="meta" style="margin-top:14px">No hay mensajes de este tipo.</p>':''}`
 :`<div class="card bvacio"><span class="bic" style="--tc:#2a5d4e">${emb('chat')}</span><h4>Todavía no hay mensajes</h4><p class="meta">Cuando la Pastoral Social publique un encuentro, un material o un cambio de última hora, aparecerá aquí.</p></div>`}
 <div class="brev"><span class="meta">${revT||'Los mensajes quedan guardados aunque no haya conexión.'}</span><button class="btn alt" id="buzref">Buscar mensajes nuevos</button></div>${sello()}</div>`};
function fechaLarga(f){if(!f)return '';const[y,m,d]=f.split('-').map(Number);
 const M=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
 return d+' de '+(M[m-1]||'')+' de '+y}
function msgCuerpo(m,prev){const t=tipoDe(m),c=cuandoTxt(m);
 return `<div class="mhero" style="--tc:${t[2]}"><span class="bic">${emb(t[1])}</span><div><div class="eyebrow">${esc(t[0])} · ${esc(fechaLarga(m.fecha)||'Hoy')}</div><h1>${esc(m.titulo||(prev?'Título del mensaje':''))}</h1></div></div>
 ${(c||m.lugar)?`<div class="card mwhen">${m.evento?`<span class="bcal"><b>${isoD(m.evento).getDate()}</b><i>${MES[isoD(m.evento).getMonth()].slice(0,3)}</i></span>`:''}<span class="mw-t">${c?`<b>${esc(c)}</b>`:''}${m.lugar?`<span>${esc(m.lugar)}</span>`:''}${m.evento?`<span class="tag">${esc(faltan(m))}</span>`:''}</span></div>
 ${m.evento||m.lugar?`<div class="mact">${m.evento&&diasA(m.evento)>=0?`<a class="btn alt" href="${gcal(m)}" target="_blank" rel="noopener">Agregar al calendario</a>`:''}${m.lugar?`<a class="btn alt" href="${mapa(m.lugar)}" target="_blank" rel="noopener">Cómo llegar</a>`:''}</div>`:''}`:''}
 <div class="reader" style="margin-top:14px;white-space:pre-line">${esc(m.texto||(prev?'Aquí va el texto del mensaje.':''))}</div>
 ${m.enlace?`<div class="btns" style="margin-top:14px"><a class="btn" href="${esc(m.enlace)}" target="_blank" rel="noopener">${esc(m.enlaceTxt||'Abrir el material')}</a></div>`:''}`}
function msgView(id){const L=msgs().slice().sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')),i=L.findIndex(x=>x.id===id),m=L[i];if(!m)return R.buzon();
 marcarLeido(m.id);const a=L[i-1],b=L[i+1];
 return hdr('Mensaje')+`<div class="pad fade" style="padding-top:14px">${msgCuerpo(m)}
 <div class="btns" style="margin-top:16px"><button class="btn alt" id="msgcop" data-id="${esc(m.id)}">${compLbl('Copiar para compartir')}</button></div>
 ${a||b?`<div class="mnav">${b?`<button class="card" data-go="msg-${esc(b.id)}"><span class="meta">Anterior</span><b>${esc(b.titulo)}</b></button>`:'<span></span>'}${a?`<button class="card r" data-go="msg-${esc(a.id)}"><span class="meta">Más reciente</span><b>${esc(a.titulo)}</b></button>`:''}</div>`:''}${sello()}</div>`}
/* Para quien publica: escribir el mensaje, ver cómo llega y copiarlo listo */
const BORR0={tipo:'encuentro',titulo:'',texto:'',evento:'',hora:'',lugar:'',enlace:'',enlaceTxt:'',fijado:false};
const slug=t=>(t||'mensaje').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40);
function borrador(){const b={...BORR0,...(S.borr||{})};const m={id:hoyIso()+'-'+slug(b.titulo),fecha:hoyIso(),tipo:b.tipo,titulo:b.titulo.trim(),texto:b.texto.trim()};
 ['evento','hora','lugar','enlace','enlaceTxt'].forEach(k=>{if((b[k]||'').trim())m[k]=b[k].trim()});if(b.fijado)m.fijado=true;return m}
function redPrev(){const m=borrador();return `<div class="rp-l">Así llega al teléfono</div>${telAviso([{...m,titulo:m.titulo||'Título del mensaje',texto:m.texto||'Aquí va el texto del mensaje.'}],'lock')}
 <div class="rp-l" style="margin-top:18px">Así se ve en el buzón</div><div class="rp-box">${msgCuerpo(m,true)}</div>
 <div class="rp-l" style="margin-top:18px">Listo para publicar</div><pre class="rp-json">${esc(JSON.stringify(m,null,1))}</pre>`}
R.redactar=()=>{const b={...BORR0,...(S.borr||{})},f=(k,l,ph,t='text',extra='')=>`<label class="rf"><span>${l}</span><input type="${t}" data-borr="${k}" value="${esc(b[k]||'')}" placeholder="${esc(ph)}" ${extra}></label>`;
 return hdr('Preparar un mensaje')+`<div class="pad fade" style="padding-top:14px">
 <p class="meta">Escribe el aviso como lo leerían los jóvenes. Abajo ves en vivo cómo llega al teléfono y cómo queda en el buzón.</p>
 <div class="card redf">
  <span class="rfl">Tipo de mensaje</span><div class="chips" style="margin:6px 0 12px">${Object.keys(TIPO).map(k=>`<button class="chip ${b.tipo===k?'sel':''}" data-btipo="${k}">${TIPO[k][0]}</button>`).join('')}</div>
  ${f('titulo','Título','Ej.: Segundo encuentro de jóvenes líderes','text','maxlength="80"')}
  <label class="rf"><span>Mensaje</span><textarea data-borr="texto" rows="6" placeholder="Qué pasa, para quién es, qué deben llevar o preparar.">${esc(b.texto)}</textarea></label>
  <div class="rf2">${f('evento','Fecha del encuentro','','date')}${f('hora','Hora','','time')}</div>
  ${f('lugar','Lugar','Ej.: Casa de la Pastoral Social, Caldas')}
  ${f('enlace','Enlace a un material (opcional)','https://…','url')}${f('enlaceTxt','Texto del botón (si hay enlace)','Ej.: Ver la guía del encuentro')}
  <label class="chk" style="margin-top:6px"><input type="checkbox" data-borr="fijado" ${b.fijado?'checked':''}><span>Dejarlo fijado arriba del buzón</span></label>
 </div>
 <div id="redprev" class="redprev">${redPrev()}</div>
 <div class="btns" style="margin-top:12px"><button class="btn" id="redcop">Copiar para publicar</button><button class="btn alt" id="redbor">Empezar otro</button></div>
 <div class="card" style="margin-top:14px"><span class="tag">Cómo publicarlo</span><p class="meta" style="margin:6px 0 0">Abre el archivo <b>mensajes.json</b> del proyecto en GitHub, pega lo copiado como primer elemento dentro de «mensajes» (seguido de una coma) y guarda. En pocos minutos les llega a todos al abrir la app.</p></div>${sello()}</div>`};
/* ================= Fechas especiales: un saludo para compartir ================= */
function fespFecha(s,y){let m;
 if(m=s.match(/^f:(\d+)-(\d+)$/))return d12(y,+m[1],+m[2]);
 if(m=s.match(/^p:(-?\d+)$/))return dmas(pascuaF(y),+m[1]);
 if(m=s.match(/^adv:(-?\d+)$/))return dmas(advF(y),+m[1]);
 if(s==='epif')return epifF(y);
 if(s==='sf'){for(let d=26;d<=31;d++){const x=d12(y,12,d);if(x.getDay()===0)return x}return d12(y,12,30)}
 if(m=s.match(/^nd:(\d+)-(-?\d+)-(\d)$/)){const M=+m[1],n=+m[2],w=+m[3];
  if(n>0){const a=d12(y,M,1);return dmas(a,((w-a.getDay()+7)%7)+(n-1)*7)}
  const z=d12(y,M+1,0);return dmas(z,-((z.getDay()-w+7)%7)-7*(-n-1))}
 return null}
const hoyD=()=>{const n=new Date();return d12(n.getFullYear(),n.getMonth()+1,n.getDate())};
function fespProx(e){const h=hoyD(),y=h.getFullYear();let d=fespFecha(e[2],y);if(d<h)d=fespFecha(e[2],y+1);return d}
const fespHoy=()=>{const h=+hoyD();return FESP.filter(e=>+fespFecha(e[2],hoyD().getFullYear())===h)};
const fespTexto=e=>(S.fespTxt&&S.fespTxt[e[0]])||e[4];
/* Fechas que ya tienen su propia pintura vertical (img/f-<id>.webp) */
const FPINT=new Map([['inmaculada',.29],['candelaria',.07],['chiquinquira',.07],['carmen',.04],['asuncion',.05],['mercedes',.07],['rosario',.07],['guadalupe',.07],['familia',.07],['anonuevo',.07],['reyes',.07],['nochebuena',.07],['navidad',.17],['aguinaldos',.25],['velitas',.07],['finano',.07],['ceniza',.12],['mujer',.07],['sanjose',.07],['anunciacion',.07],['ramos',.07],['jueves',.2],['viernes',.07],['pascua',.07],['misericordia',.07],['madre',.15],['pentecostes',.12],['nino',.12],['trabajo',.07],['maestro',.1],['corpus',.2],['corazon',.07],['padre',.18],['sanpedro',.07],['abuelos',.12],['patria',.07],['paz',.18],['migrante',.12],['biblia',.15],['francisco',.07],['domund',.07],['santos',.07],['difuntos',.07],['pobres',.1],['cristorey',.07]]);const fTema=e=>FPINT.has(e[0])?'pint:'+e[0]+':fig:'+FPINT.get(e[0]):e[3];
/* Fechas especiales que están cerca (de hoy a 3 días), la más próxima primero */
/* La tarjeta sale el mismo día, y la víspera solo desde las 6 de la tarde: así no le quita espacio a la oración del tiempo (p. ej. la corona de Adviento) */
const fespCerca=()=>{const h=+hoyD(),tarde=new Date().getHours()>=18;return FESP.map(e=>[e,Math.round((+fespProx(e)-h)/864e5)]).filter(x=>x[1]===0||(x[1]===1&&tarde)).sort((a,b)=>a[1]-b[1])};
function fespCard(){const L=fespCerca();if(!L.length)return '';const [e,n]=L[0],pin=FPINT.has(e[0]),y=pin?Math.min(45,Math.round(FPINT.get(e[0])*100)+10):60;
 const cuando=n===0?'Hoy celebramos':'Mañana celebramos';
 return `<button class="card fhoy2${pin?'':' fz-'+e[3]}" data-go="fecha-${e[0]}"><img class="fh2" src="${fArteE(e)}" alt="" style="object-position:50% ${y}%"><span class="fh2t"><span class="tag">${esc(cuando)}</span><h4>${esc(e[1])}</h4><span class="fh2b"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" stroke-linecap="round" stroke-linejoin="round"/></svg>Compartir el saludo</span></span></button>`}
function fespVista(id){const e=FESP.find(x=>x[0]===id);if(!e)return R.fechas();const d=fespProx(e),hoy=+d===+hoyD(),t=fespTexto(e),propio=!!(S.fespTxt&&S.fespTxt[id]);
 setTimeout(()=>fespPrev(e),30);
 return hdr(e[1])+`<div class="pad fade" style="padding-top:14px">
 <div class="eyebrow">${hoy?'Hoy':esc(fechaC(d)+(d.getFullYear()!==new Date().getFullYear()?' de '+d.getFullYear():''))}</div>
 <div class="fprev" id="fprev" aria-live="polite"><div class="fcarg">Preparando la imagen…</div></div>
 <div class="btns" style="margin-top:12px"><button class="btn" id="fcomp">Compartir la imagen</button></div>
 <div class="card" style="margin-top:14px"><label class="rf" style="margin:0"><span>El mensaje de la imagen</span><textarea id="ftxt" rows="5" maxlength="320">${esc(t)}</textarea></label>
 <div class="frow"><span class="meta">Puedes cambiarlo a tu manera.</span>${propio?'<button class="lnk" id="forig">Volver al original</button>':''}</div></div>
 <div class="btns" style="margin-top:14px"><button class="btn alt" data-go="fechas">Ver todas las fechas</button></div>${sello()}</div>`}
async function fespPrev(e){const box=$('#fprev');if(!box)return;try{const f=await tarjetaFile(fespTexto(e),'',e[1],fTema(e),fespProx(e));if(!$('#fprev'))return;const u=URL.createObjectURL(f);box.innerHTML=`<img src="${u}" alt="Imagen para compartir: ${esc(e[1])}">`}catch(x){box.innerHTML='<div class="fcarg">No se pudo preparar la imagen.</div>'}}
const FBG={velas:'linear-gradient(160deg,#0b1430,#3a2a3a)',marian:'linear-gradient(160deg,#0b1d3a,#4a79b0)',fuegos:'linear-gradient(160deg,#050a1a,#1e2a52)',estrella:'linear-gradient(160deg,#070d22,#2f2f6a)',flores:'linear-gradient(160deg,#3a1a32,#9a4f6e)',corazon:'linear-gradient(160deg,#3a0f18,#9a3a3e)',sagrado:'linear-gradient(160deg,#2a0c12,#8a2f2c)',paloma:'linear-gradient(160deg,#123a55,#78b6d6)'};
const FEMB={velas:'vela',marian:'star',fuegos:'sun',estrella:'star',flores:'leaf',corazon:'heart',sagrado:'heart',paloma:'dove',paisaje:'church'};
/* El arte de cada fecha, sin texto, para miniaturas y portadas */
const fArteE=e=>FPINT.has(e[0])?'img/f-'+e[0]+'.webp':fArte(e[3]);const FART={};function fArte(t){if(IMGT[t])return 'img/t-'+t+'.webp';if(!TMOT[t])return 'img/pa-dia.webp';if(FART[t])return FART[t];
 const c=document.createElement('canvas');c.width=540;c.height=338;const x=c.getContext('2d'),M=TMOT[t];x.scale(.5,.5);x.translate(0,-640);
 const g=x.createLinearGradient(0,640,0,1350);g.addColorStop(0,M.p[1]);g.addColorStop(1,M.p[2]);x.fillStyle=g;x.fillRect(0,640,1080,710);try{M.d(x,1080,1350)}catch(e){}
 return FART[t]=c.toDataURL('image/jpeg',.86)}
const fThumb=e=>`<span class="fth" style="background:${FBG[e[3]]||'#13203d'}"><img src="${fArteE(e)}" alt="" loading="lazy"></span>`;
R.fechas=()=>{const h=+hoyD(),L=FESP.map(e=>[e,fespProx(e)]).sort((a,b)=>a[1]-b[1]),[e0,d0]=L[0],n0=Math.round((d0-h)/864e5);
 let mes=-1,out='';
 L.slice(1).forEach(([e,d])=>{const n=Math.round((d-h)/864e5),m=d.getFullYear()*12+d.getMonth();if(m!==mes){mes=m;out+=`<div class="fmes">${MES[d.getMonth()]}${d.getFullYear()!==new Date().getFullYear()?' '+d.getFullYear():''}</div>`}
  out+=`<button class="card fli${n===0?' hoy':n<=7?' pronto':''}" data-go="fecha-${e[0]}">${fThumb(e)}<span style="min-width:0"><h4>${esc(e[1])}</h4><span class="fdt">${['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'][d.getDay()]} ${d.getDate()}</span></span><span class="fpill">${n===0?'Hoy':n===1?'Mañana':'En '+n+' días'}</span></button>`});
 return hdr('Fechas especiales')+`<div class="pad fade" style="padding-top:12px"><p class="meta">Un saludo con sentido para compartir en cada fecha especial. Cuando una fecha pasa, la app pone sola la del año siguiente.</p>
 <button class="fhero" data-go="fecha-${e0[0]}" style="background:${FBG[e0[3]]||'#13203d'}"><img src="${fArteE(e0)}" alt=""><span class="fht"><span class="tag">${n0===0?'Hoy':n0===1?'Mañana':'En '+n0+' días'} · ${esc(fechaC(d0))}</span><h3>${esc(e0[1])}</h3><span class="meta">Toca para ver y compartir el saludo</span></span></button>
 <div class="stack">${out}</div>${sello()}</div>`};
/* Aviso en el teléfono el día de cada fecha especial (8:00 a. m.), para los próximos doce meses.
   Se reprograma solo cada día que se abre la app, así nunca se acaban. */
async function fespAvisos(){const ln=LN();if(!ln||!S.msgAviso)return;
 try{const p=await ln.checkPermissions();if(!p||p.display!=='granted')return}catch(e){return}
 const hoy=ISO(new Date());if(S.fespAv===hoy)return;
 try{const ids=[];for(let i=0;i<80;i++)ids.push({id:7800+i});await ln.cancel({notifications:ids}).catch(()=>{});
  const ahora=Date.now(),N=[];
  FESP.forEach(e=>{const d=fespProx(e);const at=new Date(d.getFullYear(),d.getMonth(),d.getDate(),8,0,0);if(+at>ahora&&+at-ahora<366*864e5)N.push([at,e])});
  N.sort((a,b)=>a[0]-b[0]);
  await ln.schedule({notifications:N.slice(0,60).map(([at,e],i)=>({id:7800+i,title:'Hoy celebramos: '+e[1],body:'Toca para ver la imagen y compartir el saludo.',smallIcon:'ic_stat_caritas',iconColor:'#12382E',schedule:{at,allowWhileIdle:true},extra:{go:'fecha-'+e[0]}}))});
  S.fespAv=hoy;save()}catch(e){}}
setTimeout(fespAvisos,3500);
/* ================= COPPAS ================= */
R.coppas=()=>{const hechos=COPPASOS.filter(x=>fichaLlena(x[10])).length;
 return hdr('COPPAS')+`<div class="banner">${scene(1010,320,'people')}<div class="bt"><div class="eyebrow">Comité Parroquial de Pastoral Social</div><h1>Servir juntos</h1></div></div>
 <div class="pad fade" style="padding-top:14px">
 <p class="reader">${esc(COPID.que)}</p>
 <button class="card go" data-go="copruta"><span class="cemb">${emb('map')}</span><span><h4>Empezar la ruta</h4><span class="meta">Ocho pasos, uno por reunión. Vas por el paso ${Math.min(hechos+1,8)} de 8.</span></span></button>
 <div class="prog" style="margin-top:10px"><i style="width:${Math.round(hechos/8*100)}%"></i></div>
 <div class="sec"><div class="stack">${[
  ['copquees','¿Qué es un COPPAS?','Qué es, qué no es y cómo usar esta ruta','compass'],
  ['copfichas','Nuestras cinco fichas','Lo que vamos escribiendo, guardado aquí','book'],
  ['copcasos','Casos para practicar','Cuatro situaciones para conversar en grupo','people'],
  ['copcuidado','Cuidado y límites','El semáforo y los acuerdos del equipo','heart']
 ].map(x=>`<button class="card li" data-go="${x[0]}"><span class="cemb">${emb(x[3])}</span><span><h4>${esc(x[1])}</h4><span class="meta">${esc(x[2])}</span></span></button>`).join('')}</div></div>
 <p class="meta" style="margin-top:16px">${esc(COPID.nota)}</p>${sello()}</div>`};


R.copquees=()=>hdr('¿Qué es un COPPAS?')+`<div class="pad fade" style="padding-top:14px">
 <div class="key">${esc(COPID.que)}</div>
 <p class="reader">${esc(COPID.por)}</p>
 <div class="sec"><h3>Lo que sí es</h3><div class="card"><div class="qs" style="border:0;padding:0;margin:0">${COPID.es.map(x=>`<div>${esc(x)}</div>`).join('')}</div></div></div>
 <div class="sec"><h3>Lo que no es</h3><div class="card sem bad"><div class="qs" style="border:0;padding:0;margin:0">${COPID.noes.map(x=>`<div>${esc(x)}</div>`).join('')}</div></div></div>
 <div class="sec"><h3>Cómo se usa esta ruta</h3><p class="reader">${esc(COPID.como)}</p></div>
 <div class="sec"><h3>Los cuatro momentos</h3><div class="stack">${COPMOM.map((m,i)=>`<div class="card mom" style="--mc:${m[3]}"><span class="cemb">${emb(m[2])}</span><div><span class="tag">Momento ${i+1}</span><h4>${esc(m[0])}</h4><div class="meta">${esc(m[1])}</div>${pasoChips(m[4].join(' '))}</div></div>`).join('')}</div></div>
 <button class="btn" style="width:100%;margin-top:16px" data-go="copruta">Ver la ruta paso a paso</button></div>`;

R.copruta=()=>{return hdr('La ruta, paso a paso')+`<div class="pad fade" style="padding-top:14px">
 <p class="reader">Ocho pasos en orden. Cada uno es una reunión y termina con algo escrito.</p>
 ${COPMOM.map((m,i)=>`<div class="sec mblock" style="--mc:${m[3]}"><div class="mhead"><span class="cemb">${emb(m[2])}</span><div><span class="tag">Momento ${i+1}</span><h3 style="margin:0">${esc(m[0])}</h3><div class="meta">${esc(m[1])}</div></div></div>
 <div class="stack">${COPPASOS.filter(p=>p[1]===i).map(p=>`<button class="card li paso ${fichaLlena(p[10])?'done':''}" data-go="copf-${p[0]}"><span class="pn">${p[0]}</span><span><h4>${esc(p[2])}</h4><span class="meta">${esc(p[3])}</span><span class="meta pill">${esc(p[11])} · Ficha ${p[10]}</span></span></button>`).join('')}</div></div>`).join('')}
 ${sello()}</div>`};

function copFase(n){const p=COPPASOS.find(x=>x[0]===+n);if(!p)return R.copruta();const i=COPPASOS.indexOf(p),m=COPMOM[p[1]];
 if(S.last!=='copf-'+p[0]){S.last='copf-'+p[0];save()}
 return hdr('Paso '+p[0]+' de 8')+`<div class="banner" style="--mc:${m[3]}">${scene(p[0]*77,320,m[2])}<div class="bt"><div class="eyebrow">${esc(m[0])} · Paso ${p[0]}</div><h1>${esc(p[2])}</h1></div></div>
 <div class="pad fade" style="padding-top:14px">
 <div class="key"><span class="tag">En una frase</span><br>${esc(p[3])}</div>
 <div class="sec"><h3>¿Qué hacemos en este paso?</h3><div class="card"><div class="qs" style="border:0;padding:0;margin:0">${p[4].map(x=>`<div>${esc(x)}</div>`).join('')}</div></div></div>
 <div class="card goal" style="margin-top:12px"><span class="tag">Al terminar debe quedar</span><div style="font:calc(16.5px*var(--fs))/1.5 var(--read);margin-top:4px">${esc(p[5])}</div></div>
 <div class="card pal" style="margin-top:12px"><span class="tag">La Palabra · ${esc(p[6][0])}</span><div style="font:calc(17px*var(--fs))/1.55 var(--read);margin-top:5px">${esc(p[6][1])}</div><div class="puente">${esc(p[6][2])}</div></div>
 <div class="sec"><h3>Cómo distribuir la reunión</h3><p class="meta" style="margin:-4px 0 8px">${esc(p[11])}</p><div class="stack">${p[7].map((x,j)=>`<div class="card moment"><div class="n">${j+1}</div><div style="flex:1;min-width:0"><div class="row"><h4 style="margin:0;font:600 16.5px var(--ui)">${esc(x[1])}</h4><span class="min">${x[0]} min</span></div></div></div>`).join('')}</div>
 <button class="card go reuin" data-go="reu-c-${p[0]}"><span class="cemb">${emb('people')}</span><span><h4>Abrir en modo reunión</h4><span class="meta">Un bloque a la vez, con letra grande y reloj. Para proyectar o pasar el teléfono en el círculo.</span></span></button></div>
 <div class="card ej" style="margin-top:12px"><span class="tag">Un ejemplo</span><div style="font:calc(16.5px*var(--fs))/1.5 var(--read);margin-top:4px">${esc(p[8])}</div></div>
 <div class="card sem warn" style="margin-top:10px"><span class="tag">Cuidado con esto</span><div style="font:calc(16.5px*var(--fs))/1.5 var(--read);margin-top:4px">${esc(p[9])}</div></div>
 ${p[0]===5?`<div class="sec"><h3>Las cinco modalidades</h3><div class="stack">${COPMOD.map(x=>`<div class="card"><span class="tag">${esc(x[0])}</span><div style="font:calc(16.5px*var(--fs))/1.45 var(--read);margin-top:3px">${esc(x[1])}</div><div class="meta" style="margin-top:4px"><b>Por ejemplo:</b> ${esc(x[2])}</div><div class="meta" style="margin-top:2px">${esc(x[3])}</div></div>`).join('')}</div></div>`:''}
 ${p[0]===2?`<div class="sec"><h3>Preguntas para conversar</h3><div class="card"><div class="qs" style="border:0;padding:0;margin:0">${COPESC.p.map(q=>`<div>${esc(q)}</div>`).join('')}</div><div class="meta" style="margin-top:8px">${esc(COPESC.n)}</div></div></div><div class="sec"><h3>Para revisar nuestra escucha</h3><div class="card stack" style="gap:7px">${COPESC.o.map((o,k)=>`<label class="chk"><input type="checkbox" data-evid="esc-${k}" ${S.evid&&S.evid['esc-'+k]?'checked':''}><span>${esc(o)}</span></label>`).join('')}</div></div>`:''}
 ${p[0]===3?`<div class="sec"><h3>Los principios, en una línea cada uno</h3><div class="stack">${COPPRIN.map(x=>`<div class="card"><h4 style="margin:0 0 2px;font:600 17px var(--ui)">${esc(x[0])}</h4><div class="meta">${esc(x[1])}</div><div style="font:calc(16px*var(--fs))/1.45 var(--read);margin-top:4px">${esc(x[2])}</div></div>`).join('')}</div></div>`:''}
 ${p[0]===6?`<div class="sec"><h3>Cuatro palabras que conviene no confundir</h3><div class="stack">${COPPLAN.d.map((d,j)=>`<div class="card moment"><div class="n">${j+1}</div><div><h4 style="margin:0;font:600 16.5px var(--ui)">${esc(d[0])}</h4><div style="font:calc(16px*var(--fs))/1.45 var(--read)">${esc(d[1])}</div></div></div>`).join('')}</div><div class="card ej" style="margin-top:10px"><span class="tag">Un plan completo</span><div style="font:calc(16px*var(--fs))/1.5 var(--read);margin-top:4px">${esc(COPPLAN.ej)}</div></div></div>`:''}
 ${p[0]===7?`<div class="sec"><h3>El semáforo</h3><div class="stack">${COPCUID.sem.map(x=>`<div class="card sem ${x[2]}"><span class="tag">${esc(x[0])}</span><div style="font:calc(16.5px*var(--fs))/1.45 var(--read);margin-top:3px">${esc(x[1])}</div></div>`).join('')}</div></div><div class="sec"><h3>Acuerdos de cuidado</h3><div class="card"><div class="qs" style="border:0;padding:0;margin:0">${COPCUID.ac.map(x=>`<div>${esc(x)}</div>`).join('')}</div></div></div>`:''}
 <div class="sec"><h3>Antes de pasar al siguiente</h3><div class="card stack" style="gap:7px">${COPEVID.map((e,k)=>`<label class="chk"><input type="checkbox" data-evid="${p[0]}-${k}" ${S.evid&&S.evid[p[0]+'-'+k]?'checked':''}><span>${esc(e)}</span></label>`).join('')}</div></div>
 <button class="btn" style="width:100%;margin-top:12px" data-go="copfi-${p[10]}">Escribir en la Ficha ${p[10]}</button>
 <div class="pager" style="margin-top:12px">${i>0?`<button class="card" data-go="copf-${COPPASOS[i-1][0]}"><small>Paso anterior</small>${esc(COPPASOS[i-1][2])}</button>`:'<span></span>'}${i<COPPASOS.length-1?`<button class="card" data-go="copf-${COPPASOS[i+1][0]}"><small>Paso siguiente</small>${esc(COPPASOS[i+1][2])}</button>`:'<button class="card" data-go="coppas"><small>Terminamos el ciclo</small>Volver a empezar en el paso 1</button>'}</div></div>`}

R.copfichas=()=>hdr('Nuestras cinco fichas')+`<div class="pad fade" style="padding-top:14px"><p class="reader">Lo que antes se escribía en la cartilla de papel queda registrado aquí. Cada ficha se puede ${HAY_SHARE?'compartir':'copiar y enviar por WhatsApp'} con el resto del comité.</p><div class="stack" style="margin-top:10px">${COPFICHAS.map((f,i)=>`<button class="card li ${fichaLlena(i+1)?'done':''}" data-go="copfi-${i+1}"><span class="pn">${i+1}</span><span><h4>${esc(f[1])}</h4><span class="meta">${esc(f[2])} · ${f[3].length} campos</span>${fichaLlena(i+1)?'<span class="meta pill">Empezada</span>':''}</span></button>`).join('')}</div></div>`;

function copFicha(n){const f=COPFICHAS[+n-1];if(!f)return R.copfichas();const v=(S.fich&&S.fich[f[0]])||{};
 return hdr('Ficha '+n+' de 5')+`<div class="pad fade" style="padding-top:14px"><div class="eyebrow">Ficha del COPPAS</div><h1 style="font-size:28px;margin:4px 0 10px">${esc(f[1])}</h1><div class="meta">Se escribe en ${esc(f[2]).toLowerCase()}:</div>${pasoChips(f[2])}<p class="meta">Se guarda sola. Puedes volver cuando quieras.</p>
 <div class="stack" style="margin-top:12px">${f[3].map((c,j)=>`<div class="card"><label class="meta" for="fi-${j}">${esc(c)}</label><textarea id="fi-${j}" data-fich="${f[0]}-${j}" rows="3" placeholder="Escribe aquí…">${esc(v[j]||'')}</textarea></div>`).join('')}</div>
 <div class="btns" style="margin-top:14px"><button class="btn" id="copfi" data-n="${n}">${compLbl('Copiar para WhatsApp')}</button><button class="btn alt" data-go="copruta">Volver a la ruta</button></div></div>`}
function fichaTxt(n){const f=COPFICHAS[+n-1],v=(S.fich&&S.fich[f[0]])||{};
 return `*FICHA ${n} · ${f[1].toUpperCase()}*\n${f[2]}\n\n`+f[3].map((c,j)=>`*${c}*\n${v[j]||'(pendiente)'}`).join('\n\n')+`\n\nCOPPAS · Pastoral Social, Cáritas Diocesana de Caldas, Antioquia`}

R.copcasos=()=>hdr('Casos para practicar')+`<div class="pad fade" style="padding-top:14px"><p class="meta">Los cuatro casos son ficticios. Sirven para que el comité practique el método sin exponer a nadie. Conversen las preguntas antes de leer la clave.</p><div class="stack" style="margin-top:10px">${COPCASOS.map((c,i)=>`<div class="card" id="caso-${i}"><span class="tag">Caso ${esc(c[0])}</span><h4 style="margin:4px 0 6px;font:600 19px var(--ui)">${esc(c[1])}</h4><div style="font:calc(16.5px*var(--fs))/1.55 var(--read)">${esc(c[2])}</div><div class="qs" style="margin-top:10px">${c[3].map(q=>`<div>${esc(q)}</div>`).join('')}</div>${c[4]?`<details class="det"><summary>Ver una clave de lectura</summary><div>${esc(c[4])}</div></details>`:''}</div>`).join('')}</div></div>`;

R.copcuidado=()=>hdr('Cuidado y límites')+`<div class="pad fade" style="padding-top:14px">
 <div class="key">Cuidar también es poner límites. Un contacto que todavía no hemos verificado no es una ruta confirmada, y una promesa que no podemos cumplir hace más daño que no prometer nada.</div>
 <div class="sec"><h3>El semáforo</h3><div class="stack">${COPCUID.sem.map(s=>`<div class="card sem ${s[2]}"><span class="tag">${esc(s[0])}</span><div style="font:calc(16.5px*var(--fs))/1.45 var(--read);margin-top:3px">${esc(s[1])}</div></div>`).join('')}</div></div>
 <div class="sec"><h3>Acuerdos de cuidado</h3><div class="card"><div class="qs" style="border:0;padding:0;margin:0">${COPCUID.ac.map(a=>`<div>${esc(a)}</div>`).join('')}</div></div></div>
 <div class="sec"><h3>Tareas que rotan en cada reunión</h3><div class="card"><div class="qs" style="border:0;padding:0;margin:0">${COPCUID.ro.map(a=>`<div>${esc(a)}</div>`).join('')}</div></div></div>
 <button class="btn" style="width:100%;margin-top:14px" data-go="copfi-4">Escribir nuestros acuerdos</button></div>`;


const NAV=[['inicio','home','Inicio'],['dsi','book','DSI'],['coppas','people','COPPAS'],['orar','dove','Orar'],['mas','more','Más']];
function tabOf(v){if(v==='inicio'||v==='dato')return 'inicio';if(v==='buscar')return '';
 if(/^(cop|reu-c)/.test(v))return 'coppas';
 if(/^(buzon|msg-|redactar|fechas|fecha-)/.test(v))return 'mas';
 if(/^(agui|tiempo|orar|santo|oracion|orsit|lectio|rosario|ros-|viacrucis|vialucis|coronilla|examen|anolit|novena|nov-|adviento|adv-|adoracion|esquemas)/.test(v))return 'orar';
 if(/^(dsi|avance|temas|cap-|f-|sesion-|reu-s|quiz-|tarjetas|repaso|preguntar|historia|era-|documentos|novedades|metodo|glosario|frases|testigos)/.test(v))return 'dsi';
 return 'mas'}
// Pantallas retiradas en la 1.1: si alguien llega por un enlace viejo, va a la que la sustituye.
const REDIR={copapoyos:'copf-3',copplan:'copf-3',equipo:'copf-3',mapa:'cap-4'};
function render(){const v=view();if(REDIR[v]){location.replace('#'+REDIR[v]);return}trackHist(v);let h,m;
 const enReu=/^reu-[cs]-\d+$/.test(v);if(!enReu&&(RUT||RUWL||(RU&&RU.run)))reuSal();if(VZ.k&&VZ.v!==v)vozPara();LEE={};
 if(R[v])h=R[v]();else if(m=v.match(/^cap-(\d+)$/))h=capView(+m[1]);else if(byId[v])h=fichaView(v);else if(m=v.match(/^sesion-(\d+)$/))h=sesion(+m[1]);else if(m=v.match(/^copf-(\d+)$/))h=copFase(m[1])
 else if(m=v.match(/^ros-(\d+)$/))h=rosGrupo(m[1]);else if(m=v.match(/^nov-(\d+)$/))h=novDia(m[1]);else if(m=v.match(/^adv-(\d+)$/))h=advDia(m[1]);else if(m=v.match(/^agui-(\d+)$/))h=aguiDia(m[1]);else if(m=v.match(/^tiempo-(\w+)$/))h=tiempoView(m[1]);else if(m=v.match(/^fecha-(\w+)$/))h=fespVista(m[1]);else if(m=v.match(/^msg-(.+)$/))h=msgView(m[1]);else if(m=v.match(/^copfi-(\d+)$/))h=copFicha(m[1]);else if(m=v.match(/^santo-(\d+)-(\d+)$/))h=santoView(m[1],m[2]);else if(m=v.match(/^santo-(\d+)$/))h=santoView(m[1]);else if(m=v.match(/^era-(\d+)$/))h=eraView(+m[1]);else if(m=v.match(/^quiz-(\d+)$/))h=quizView(+m[1]);else if(m=v.match(/^reu-([cs])-(\d+)$/))h=reuView(m[1],+m[2]);else h=R.inicio();
 app.innerHTML=h;
 if(RUTA_ORAR.test(v)){const sl=$('.sello');if(sl)sl.insertAdjacentHTML('beforebegin',cierre())}
 const t=tabOf(v);$('#nav').innerHTML=`<div><span class="nbrand"><img src="${LOGO_C}" alt=""><b>Cáritas Caldas</b></span>`+NAV.map(n=>{const nn=n[0]==='mas'?msgNoLeidos():0;return `<button class="${n[0]===t?'on':''}" data-go="${n[0]}" aria-label="${n[2]}${nn?', '+nn+' mensajes nuevos':''}">${ic(n[1])}${nn?`<i class="bdg">${nn>9?'9+':nn}</i>`:''}${n[2]}</button>`}).join('')+'</div>';
 const s=$('#s');if(s){s.addEventListener('input',()=>{term=s.value;sver='';clearTimeout(sT);sT=setTimeout(()=>{const r=$('#res');if(r)r.innerHTML=results()},140);
  clearTimeout(sQT);sQT=setTimeout(()=>recordarQ(term),1500)});if(!term)s.focus()}
 if(enReu&&$('.reu')){if(!RUT)RUT=setInterval(reuTick,500);if(!RUWL&&navigator.wakeLock&&navigator.wakeLock.request)navigator.wakeLock.request('screen').then(l=>{if(/^reu-/.test(view()))RUWL=l;else l.release()}).catch(()=>{})}
 if($('[data-largo]')){const tp=$('.top');if(tp){tp.insertAdjacentHTML('beforeend','<div class="rbar" aria-hidden="true"><i></i></div>');rbarUpd()}}
 const nt=$('#note');if(nt)nt.addEventListener('input',()=>{S.notes[v]=nt.value;save()});
 document.querySelectorAll('[data-nota]').forEach(x=>x.addEventListener('input',()=>{S.notes=S.notes||{};x.value?S.notes[x.dataset.nota]=x.value:delete S.notes[x.dataset.nota];save()}));
 document.querySelectorAll('[data-fich]').forEach(x=>x.addEventListener('input',()=>{const[a,b]=x.dataset.fich.split('-');S.fich=S.fich||{};S.fich[a]=S.fich[a]||{};x.value?S.fich[a][b]=x.value:delete S.fich[a][b];save()}));
 const av=$('#avtog');if(av)av.addEventListener('change',async()=>{if(av.checked){const ok=await pedirAvisos();S.msgAviso=ok;if(ok){S.fespAv=null;setTimeout(fespAvisos,300)}if(!ok)aviso('El teléfono no dejó mostrar avisos. Actívalos en los ajustes de la app.')}else S.msgAviso=false;save();brSync();render()});
 document.querySelectorAll('[data-borr]').forEach(x=>x.addEventListener(x.type==='checkbox'?'change':'input',()=>{S.borr={...BORR0,...(S.borr||{})};S.borr[x.dataset.borr]=x.type==='checkbox'?x.checked:x.value;save();const pv=$('#redprev');if(pv)pv.innerHTML=redPrev()}));
 const ft=$('#ftxt');if(ft){let tm;ft.addEventListener('input',()=>{const id=view().slice(6),e=FESP.find(x=>x[0]===id);if(!e)return;S.fespTxt=S.fespTxt||{};const v=ft.value.trim();if(v&&v!==e[4])S.fespTxt[id]=v;else delete S.fespTxt[id];save();clearTimeout(tm);tm=setTimeout(()=>fespPrev(e),700)})}
 const di=$('#dq');if(di)di.addEventListener('input',()=>{dq=di.value;$('#dres').innerHTML=dudaRes()});
 if(v==='lectio'){const L=LIT.hoy();const box=$('#lect');
  pedirLecturas(L.fecha,o=>{if(!box||view()!=='lectio')return;
   if(!o){box.innerHTML=`<span class="cdot ${L.color}"></span><div><div class="meta">No se pudieron traer las lecturas de hoy. Conéctate un momento y vuelve a entrar: quedan guardadas para después.</div></div>`;return}
   box.innerHTML=`<span class="cdot ${L.color}"></span><div><div class="meta">Evangelio de hoy</div><div style="font:600 calc(19px*var(--fs))/1.4 var(--ui);color:var(--pinet)">${esc(o.ev)}</div><div class="meta" style="margin-top:4px">1.ª lectura: ${esc(o.p)}${o.p2?' · 2.ª: '+esc(o.p2):''} · ${esc(o.s)}</div></div>`;
  });
 }
}
document.addEventListener('change',e=>{const c=e.target.closest('[data-mat]');if(c){S.mat=S.mat||{};c.checked?S.mat[c.dataset.mat]=1:delete S.mat[c.dataset.mat];save()}
 const q=e.target.closest('[data-evid]');if(q){S.evid=S.evid||{};q.checked?S.evid[q.dataset.evid]=1:delete S.evid[q.dataset.evid];save()}});
document.addEventListener('keydown',e=>{if(RU&&/^reu-/.test(view())&&!/^(INPUT|TEXTAREA|BUTTON)$/.test(e.target.tagName)){if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '){e.preventDefault();reuIr(1);return}if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();reuIr(-1);return}if(e.key==='Escape'){irAtras();return}}
 if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('node')){e.preventDefault();go(e.target.dataset.go)}});
document.addEventListener('click',e=>{const b=e.target.closest('button,a,[data-go]');if(!b)return;const v=view();
 if(b.tagName==='A'&&b.target==='_blank')return;   // enlaces externos: que los maneje el navegador
 if(b.dataset.orac!==undefined){const o=ORAC[+b.dataset.orac];compartir(o[0],o[0]+'\n\n'+o[2]);return}
 if(b.dataset.orsit!==undefined){const o=ORSIT[+b.dataset.orsit];compartir(o[0],o[0]+'\n\n'+o[2]);return}
 if(b.id==='msgcop'){const m=msgs().find(x=>x.id===b.dataset.id);if(m)compartir(m.titulo,m.titulo+((m.cuando||m.lugar)?'\n'+[m.cuando,m.lugar].filter(Boolean).join(' · '):'')+'\n\n'+(m.texto||'')+'\n\n'+FIRMA);return}
 if(b.id==='bleido'){msgs().forEach(m=>{S.msgRead=S.msgRead||{};S.msgRead[m.id]=1});save();render();return}
 if(b.id==='bvermuestra'){const L=msgs().slice().sort((x,y)=>(y.fecha||'').localeCompare(x.fecha||''));muestraAviso(L.length?[L[0]]:[{tipo:'encuentro',titulo:'Segundo encuentro de jóvenes líderes',texto:'Los esperamos con su Biblia y muchas ganas de servir.',evento:hoyIso(),hora:'15:00',lugar:'Casa de la Pastoral Social'}]);return}
 if(b.dataset.bf!=null){bfil=b.dataset.bf;render();return}
 if(b.dataset.btipo){S.borr={...BORR0,...(S.borr||{}),tipo:b.dataset.btipo};save();render();return}
 if(b.id==='redcop'){const m=borrador();if(!m.titulo||!m.texto){aviso('Falta el título o el texto del mensaje');return}copiar(JSON.stringify(m,null,1)+',');return}
 if(b.id==='redbor'){S.borr={...BORR0};save();render();return}
 if(b.id==='buzref'){b.textContent='Buscando…';traerMensajes(n=>{b.textContent=n?('Llegaron '+n):'No hay nada nuevo';setTimeout(()=>{if(view()==='buzon')render()},900)});return}
 if(b.dataset.leer!==undefined){vozLee(b.dataset.leer);return}
 if(b.dataset.vz){({p:vozPausa,x:vozPara,v:vozVel,o:vozOtra})[b.dataset.vz]();return}
 if(b.dataset.aguiok){const k=new Date().getFullYear()+'-'+b.dataset.aguiok;S.agui=S.agui||{};S.agui[k]=1;marcarDia();save();render();return}
 if(b.dataset.gesto){const h=ISO(new Date());S.gesto=S.gesto||{};S.gesto[h]=1;const k=Object.keys(S.gesto).sort();if(k.length>60)delete S.gesto[k[0]];marcarDia();GESTO_NUEVO=true;render();setTimeout(()=>{GESTO_NUEVO=false},1500);return}
 if(b.dataset.share==='pal'){const p=palabraHoy(),g=gestoHoy();compartir(p[3]?'Evangelio de hoy':'Palabra de hoy',`«${p[0]}»\n${p[1]}\n\nGesto de hoy: ${g[1]}\n\n${FIRMA}\nhttps://davidobandoh-sudo.github.io/Pastoral-Social-Caldas---Estudio-DSI/`);return}
 if(b.dataset.sharet){const p=b.dataset.sharet.split('\n');tarjeta(p[0].replace(/^«|»$/g,''),p[1]||'','Una frase para hoy');return}
 if(b.dataset.img==='pal'){const p=palabraHoy();tarjeta(p[0],p[1],p[3]?'Evangelio de hoy':'Palabra de hoy');return}
 if(b.dataset.dsave){diarioGuarda();return}
 if(b.dataset.ritmin!=null){S.ritMin=b.dataset.ritmin==='1';save();render();return}
 if(b.dataset.dedit){DEDIT=true;render();setTimeout(()=>{const t=$('#dtx');t&&t.focus()},60);return}
 if(b.dataset.recor){RECOR=true;render();return}
 if(b.dataset.ics){bajarIcs();return}
 if(b.id==='fcomp'){const id=view().slice(6),e=FESP.find(x=>x[0]===id);if(e)tarjeta(fespTexto(e),'',e[1],fTema(e),fespProx(e));return}
 if(b.id==='forig'){const id=view().slice(6);if(S.fespTxt)delete S.fespTxt[id];save();render();return}
 if(b.dataset.tema){S.tema=b.dataset.tema;save();aplicaTema();render();return}
 if(b.dataset.recon){recActivar();return}
 if(b.dataset.recoff){recQuitar();return}
 if(b.dataset.gcal){recGcal();return}
 if(b.dataset.fin){const am=view().match(/^adv-(\d+)$/);if(am){S.adv=S.adv||{};S.adv[am[1]]=1;save()}marcarDia();render();return}
 if(b.dataset.sqx){S.sq=[];save();const r=$('#res');if(r)r.innerHTML=results();return}
 if(b.dataset.back){const d=b.dataset.dest;if(d)go(d);else irAtras();return}
 if(b.dataset.go){const d=b.dataset.go;
  if(b.closest('#nav')&&d===tabOf(view())){
   if(view()===d)window.scrollTo({top:0,behavior:'smooth'});
   else{go(d);window.scrollTo({top:0})}
   return}
  FOCO=b.dataset.foco||'';go(d);return}
 if(b.dataset.salta){FOCO=b.dataset.salta;foco();return}
 if(b.dataset.marca){const[k,i]=b.dataset.marca.split(':');S.marca=S.marca||{};if(marcaDe(k)===+i)delete S.marca[k];else S.marca[k]=+i;save();const y=scrollY;render();scrollTo(0,y);return}
 if(b.dataset.sver){sver=b.dataset.sver;$('#res').innerHTML=results();return}
 if(b.dataset.q){dq=b.dataset.q;dcat='';go('preguntar');return}
 if(b.dataset.cat!==undefined){dcat=b.dataset.cat;$('#dlist').innerHTML=dudaList();document.querySelectorAll('[data-cat]').forEach(x=>x.classList.toggle('sel',x.dataset.cat===dcat));return}
 if(b.dataset.fr!==undefined){frf=b.dataset.fr;render();return}
 if(b.dataset.t){term=b.dataset.t;sver='';render();return}
 if(b.dataset.o!==undefined&&Q&&Q.pick===null){Q.pick=+b.dataset.o;if(Q.qs[Q.i].o[Q.pick].ok)Q.ok++;render();return}
 switch(b.id){
 case'fav':S.fav[v]?delete S.fav[v]:S.fav[v]=1;save();render();break;
 case'rd':S.read[v]?delete S.read[v]:S.read[v]=1;save();render();break;
 case'fsz':S.fs=S.fs>=1.2?.9:Math.round((S.fs+.1)*10)/10;document.documentElement.style.setProperty('--fs',S.fs);save();break;
 case'flip':side=side?0:1;render();break;
 case'know':case'again':{const f=deck.shift();const cur=S.box[f.id]||{b:0};const nb=b.id==='know'?Math.min(cur.b+1,IV.length-1):0;S.box[f.id]={b:nb,d:today()+(b.id==='know'?IV[nb]:1)};if(!deck.length)deck=null;side=0;save();render();break}
 case'copfi':{const f=COPFICHAS[+b.dataset.n-1];compartir('Ficha '+b.dataset.n+' · '+f[1],fichaTxt(b.dataset.n));break}
 case'shses':{compartir('Sesión · '+CAPS[+b.dataset.n-1].t,sesTxt(+b.dataset.n));break}
 case'shf':{const f=byId[v];if(f)compartir(f.t,fichaComp(f));break}
 case'shs':{const s=SANTOS[+b.dataset.i];if(s)compartir(s[2],santoComp(s));break}
 case'reunext':reuIr(1);break;
 case'reuprev':reuIr(-1);break;
 case'reugo':reuReloj(!RU.run);render();break;
 case'reurs':{const D=reuBloques(RU.tp,RU.n);RU.run=false;RU.left=D.B[RU.i].min*60;RU.avis=0;render();break}
 case'reufs':{const d=document;if(d.fullscreenElement)d.exitFullscreen().catch(()=>{});else d.documentElement.requestFullscreen().catch(()=>{});break}
 case'nxt':Q.i++;Q.pick=null;render();scrollTo(0,0);break;
 case'redo':startQuiz(Q.n);render();break;
  }
});
render();

;(function(){try{const d=document.createElement('div');d.id='splash';
const _C=CIELO[banda(new Date().getHours()+new Date().getMinutes()/60)];
d.style.background=_C.s[0];d.dataset.franja=banda(new Date().getHours()+new Date().getMinutes()/60);
d.innerHTML=`<div class="spc">${scene(7,320)}</div><div class="spv"></div><div class="spm"><div class="splogo"><span class="sphalo"></span><img src="${LOGO_C}" alt=""></div><div class="spname">Cáritas</div><div class="spsub">Pastoral Social · Diócesis de Caldas</div><span class="sprule"></span><div class="splema">hacernos próximos forjando samaritanos</div><div class="spd"><i></i><i></i><i></i></div></div>`;
document.body.appendChild(d);const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,t0=Date.now();
/* El paisaje y sus mariposas aparecen juntos, cuando la pintura ya cargó; luego se deja ver un momento */
let fin=false;const salir=()=>{if(fin)return;fin=true;d.classList.add('out');setTimeout(()=>d.remove(),500)};
const listo=()=>{if(d.classList.contains('ok'))return;requestAnimationFrame(()=>d.classList.add('ok'));setTimeout(salir,rm?300:Math.max(1900,2300-(Date.now()-t0)))};
const PA=window.__PA;if(!PA||PA.ok)listo();else{PA.cb=listo;setTimeout(listo,1500)}
setTimeout(salir,4200)}catch(e){}})();
