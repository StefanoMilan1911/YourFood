(function(){
'use strict';

/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const a=s.split('-').map(Number);return new Date(a[0],a[1]-1,a[2]);};
const addDays=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d);};
const daysBetween=(a,b)=>Math.round((parse(b)-parse(a))/86400000);
const nf=new Intl.NumberFormat('it-IT',{maximumFractionDigits:0});
const nf1=new Intl.NumberFormat('it-IT',{maximumFractionDigits:1});
const fmt=n=>nf.format(Math.round(n));
const f1=n=>nf1.format(n);
const clone=o=>JSON.parse(JSON.stringify(o));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const r1=n=>Math.round(n*10)/10;
const r3=n=>Math.round(n*1000)/1000;
const nfk=new Intl.NumberFormat('it-IT',{maximumFractionDigits:3});
const nfL=new Intl.NumberFormat('it-IT',{minimumFractionDigits:1,maximumFractionDigits:2});
const fmtL=ml=>nfL.format(ml/1000)+' L';
const fmtX=v=>new Intl.NumberFormat('it-IT',{maximumFractionDigits:v>=100?0:v>=10?1:2}).format(v);
const parseNum=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:NaN;};

/* ---------- constants ---------- */
const MEALS=[['colazione','Colazione'],['pranzo','Pranzo'],['spuntino','Spuntino'],['cena','Cena']];
const ACTS=[['R','Riposo'],['P','Piscina'],['A','Allenamento'],['PA','Piscina + pesi']];
const INT=[['low','Leggera'],['mid','Moderata'],['high','Intensa']];
const MET={swim:{low:5.0,mid:7.0,high:9.8},gym:{low:3.5,mid:5.0,high:6.0}};
const TO_G={g:1,mg:1e-3,'µg':1e-6};
const FIXED_X=[['Fibre','#cFib'],['Zuccheri','#cSug'],['Grassi saturi','#cSat'],['Sale','#cSalt']];
const DEFAULT_U={'vitamina a':'µg','vitamina b12':'µg','vitamina d':'µg','vitamina k':'µg','vitamina b9':'µg','folati':'µg','biotina':'µg','selenio':'µg','iodio':'µg'};
const WEEK=['Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato','Domenica'];
const DEFAULT_PROFILE={sex:'M',age:18,height:175,weight:70,neat:1.3,surplus:10,protein:1.8,
  plan:['R','R','R','R','R','R','R'],swimMin:60,swimInt:'mid',gymMin:60,gymInt:'mid',glassMl:200,bottleMl:500,touched:false,favs:[],
  sugar:{src:'w',n:'Zucchero',k:387,p:0,c:100,f:0,tsp:5,tbsp:15},sugarMem:{},seedV:0};

/* ---------- state ---------- */
const TODAY=iso(new Date());
function defaultMeal(){const h=new Date().getHours();return h<10?'colazione':h<15?'pranzo':h<18?'spuntino':'cena';}
const S={profile:clone(DEFAULT_PROFILE),days:{},weights:[],foods:[],dishes:[],listFilter:'',editId:null,date:TODAY,meal:defaultMeal(),wUnit:'glass',
  sub:{oggi:'riepilogo',obiettivi:'dati',peso:'registra'},dishFor:null,dishSel:null,dishConfirm:false,dishOff:new Set(),dishQ:[],dishX:[],draft:null,cat:''};
const pl=(n,a,b)=>n+' '+(n===1?a:b);
const wd=date=>(parse(date).getDay()+6)%7;

let xOpen=true;
document.addEventListener('toggle',e=>{if(e.target.classList&&e.target.classList.contains('xdet')) xOpen=e.target.open;},true);
function normExtras(x){
  return (Array.isArray(x)?x:[]).filter(e=>e&&e.n&&isFinite(+e.v)&&+e.v>0).map(e=>({n:String(e.n),v:+e.v,u:TO_G[e.u]?e.u:'g'}));
}
function normFoods(list){
  return (Array.isArray(list)?list:[]).filter(f=>f&&typeof f.n==='string'&&f.id).map(f=>({
    id:String(f.id),n:f.n,k:+f.k||0,p:+f.p||0,c:+f.c||0,f:+f.f||0,g:+f.g||100,u:+f.u||0,
    un:f.un==='ml'?'ml':'g',
    list:typeof f.list==='string'?f.list:'',
    x:normExtras(f.x)}));
}
function normItem(e){
  return {name:String(e.name||'').slice(0,80),g:+e.g||0,un:e.un==='ml'?'ml':'g',kcal:+e.kcal||0,p:+e.p||0,c:+e.c||0,f:+e.f||0,x:normExtras(e.x)};
}
function normDishes(list){
  return (Array.isArray(list)?list:[]).filter(d=>d&&typeof d.n==='string'&&d.id&&Array.isArray(d.items)).map(d=>({
    id:String(d.id),n:d.n.slice(0,60),u:+d.u||0,m:MEALS.some(x=>x[0]===d.m)?d.m:'pranzo',
    items:d.items.filter(i=>i&&i.name).map(normItem)})).filter(d=>d.items.length);
}
function normProfile(p){
  const q=Object.assign(clone(DEFAULT_PROFILE),p||{});
  if(!Array.isArray(q.plan)||q.plan.length!==7) q.plan=DEFAULT_PROFILE.plan.slice();
  return q;
}
function newDay(date){
  const p=S.profile;
  return {date,act:'R',swimMin:p.swimMin,swimInt:p.swimInt,gymMin:p.gymMin,gymInt:p.gymInt,entries:[]};
}
function getDay(date){return S.days[date]||newDay(date);}
function editDay(date){if(!S.days[date]) S.days[date]=newDay(date);return S.days[date];}
function totals(d){
  return d.entries.reduce((a,e)=>({kcal:a.kcal+e.kcal,p:a.p+e.p,c:a.c+e.c,f:a.f+e.f}),{kcal:0,p:0,c:0,f:0});
}

function dishTotals(d,m){
  m=m||1;
  return d.items.reduce((a,i)=>({kcal:a.kcal+i.kcal*m,p:a.p+i.p*m,c:a.c+i.c*m,f:a.f+i.f*m}),{kcal:0,p:0,c:0,f:0});
}
function scaleX(list,k){return (list||[]).map(e=>({n:e.n,v:r3(e.v*k),u:e.u}));}
function scaleExtras(food,k){return scaleX(food.x,k);}
function totalsExtra(d){
  const map=new Map();
  d.entries.forEach(e=>(e.x||[]).forEach(x=>{
    const key=norm(x.n);
    let t=map.get(key);
    if(!t){t={n:x.n,u:x.u,g:0};map.set(key,t);}
    t.g+=x.v*(TO_G[x.u]||1);
  }));
  const rank=n=>{const i=FIXED_X.findIndex(a=>norm(a[0])===norm(n));return i<0?99:i;};
  return Array.from(map.values()).map(t=>({n:t.n,u:t.u,v:t.g/(TO_G[t.u]||1)}))
    .sort((a,b)=>rank(a.n)-rank(b.n)||a.n.localeCompare(b.n,'it'));
}

/* ---------- the science ---------- */
function calc(p,d,actOv){
  const act=actOv||d.act;
  const bmr=10*p.weight+6.25*p.height-5*p.age+(p.sex==='M'?5:-161);
  const base=bmr*p.neat;
  const net=(met,min)=>(met-1)*p.weight*(min/60);
  const swim=(act==='P'||act==='PA')?net(MET.swim[d.swimInt]||7,d.swimMin):0;
  const gym=(act==='A'||act==='PA')?net(MET.gym[d.gymInt]||5,d.gymMin):0;
  const maint=base+swim+gym;
  const target=Math.round(maint*(1+p.surplus/100)/10)*10;
  const prot=Math.round(p.protein*p.weight);
  const fat=Math.round(Math.max(0.8*p.weight,target*0.25/9));
  const carb=Math.max(0,Math.round((target-prot*4-fat*9)/4));
  return {bmr,base,swim,gym,maint,target,surplus:target-maint,prot,fat,carb};
}

/* ---------- acqua consigliata ---------- */
/* Acqua da bere (senza quella degli alimenti): circa 30 ml per kg di peso, piu' 400, 600 o 800 ml per ogni ora di sport
   secondo l'intensita'. Arrotondata a 50 ml. Stima, non una regola. */
const WATER_H={low:400,mid:600,high:800};
function waterGoal(p,d,actOv){
  const act=actOv||d.act;
  const sw=(act==='P'||act==='PA')?(WATER_H[d.swimInt]||600)*(d.swimMin/60):0;
  const gy=(act==='A'||act==='PA')?(WATER_H[d.gymInt]||600)*(d.gymMin/60):0;
  return Math.round((30*p.weight+sw+gy)/50)*50;
}
function waterTotal(d){return (d.water||[]).reduce((a,w)=>a+(+w.ml||0),0);}

/* ---------- valori di riferimento giornalieri (adulti): vitamine e minerali = tabella NIH, il resto LARN ---------- */
/* type 'min' = quota da raggiungere, 'max' = tetto da non superare. m/f = uomo/donna. */
const REF=[
  {n:['fibre','fibra','fibre alimentari'],v:25,u:'g',type:'min'},
  {n:['zuccheri','zucchero','zuccheri semplici'],pctE:15,per:4,u:'g',type:'max'},
  {n:['grassi saturi','saturi','acidi grassi saturi'],pctE:10,per:9,u:'g',type:'max'},
  {n:['sale'],v:5,u:'g',type:'max'},
  {n:['sodio'],v:2000,u:'mg',type:'max'},
  {n:['vitamina a','retinolo'],m:900,f:700,u:'µg',type:'min'},
  {n:['vitamina b1','tiamina','vitamina b1 (tiamina)'],m:1.2,f:1.1,u:'mg',type:'min'},
  {n:['vitamina b2','riboflavina','vitamina b2 (riboflavina)'],m:1.3,f:1.1,u:'mg',type:'min'},
  {n:['vitamina b3','niacina','vitamina b3 (niacina)','vitamina pp'],m:16,f:14,u:'mg',type:'min'},
  {n:['vitamina b6','piridossina'],v:1.3,u:'mg',type:'min'},
  {n:['vitamina b9','folati','folato','acido folico'],v:400,u:'µg',type:'min'},
  {n:['vitamina b12','cobalamina'],v:2.4,u:'µg',type:'min'},
  {n:['vitamina c','acido ascorbico'],m:90,f:75,ym:75,u:'mg',type:'min'},
  {n:['vitamina d','colecalciferolo'],v:15,u:'µg',type:'min'},
  {n:['vitamina e','tocoferolo'],v:15,u:'mg',type:'min'},
  {n:['vitamina k'],m:120,f:90,ym:75,u:'µg',type:'min'},
  {n:['calcio'],v:1000,ym:1300,u:'mg',type:'min'},
  {n:['ferro'],m:8,f:18,ym:11,u:'mg',type:'min'},
  {n:['magnesio'],m:400,f:310,ym:410,u:'mg',type:'min'},
  {n:['fosforo'],v:550,u:'mg',type:'min'},
  {n:['potassio'],m:3400,f:2600,ym:3000,u:'mg',type:'min'},
  {n:['zinco'],m:11,f:8,u:'mg',type:'min'},
  {n:['selenio'],v:55,u:'µg',type:'min'},
  {n:['iodio'],v:150,u:'µg',type:'min'}
];
const REF_MAP=new Map();
REF.forEach(r=>r.n.forEach(n=>REF_MAP.set(norm(n),r)));
/* Ritorna {g: riferimento in grammi, type} oppure null se non c'e' un riferimento per quel nome. */
function refFor(name,p,target){
  const r=REF_MAP.get(norm(String(name).trim()));
  if(!r) return null;
  let v=r.v;
  if(r.m!==undefined) v=p.sex==='F'?r.f:r.m;
  if(r.ym!==undefined&&p.sex!=='F'&&p.age<19) v=r.ym;
  if(r.perKcal) v=r.perKcal*target/1000;
  if(r.pctE) v=r.pctE/100*target/r.per;
  return {g:v*TO_G[r.u],type:r.type};
}

/* ---------- storage ---------- */
const LS='yourfood.v1';
let dbCol=null, dbBroken=false;
function lsRead(){try{const raw=localStorage.getItem(LS);return raw?JSON.parse(raw):null;}catch(e){return null;}}
function lsWrite(){
  const json=JSON.stringify({profile:S.profile,days:S.days,weights:S.weights,foods:S.foods,dishes:S.dishes});
  try{localStorage.setItem(LS,json);}catch(e){}
  nativePost(json);
}
/* Ponte verso l'app Android (Flutter): ogni salvataggio viene copiato anche fuori dal browser.
   Nel browser normale window.YourFoodNative non esiste e questa parte non fa nulla. */
/* La copia verso Android e' la seconda copia (la prima e' il localStorage): la invio al massimo ogni 4 secondi
   e subito quando l'app va in secondo piano o si chiude, cosi' non rallenta i salvataggi mentre aggiungi cibo. */
let nativeTimer=null, nativePending=null;
function nativeFlush(){
  clearTimeout(nativeTimer); nativeTimer=null;
  if(nativePending===null) return;
  const j=nativePending; nativePending=null;
  try{
    if(window.YourFoodNative&&typeof window.YourFoodNative.postMessage==='function') window.YourFoodNative.postMessage(j);
  }catch(e){}
}
function nativePost(json){
  nativePending=json;
  if(!nativeTimer) nativeTimer=setTimeout(nativeFlush,4000);
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden') nativeFlush();});
window.addEventListener('pagehide',nativeFlush);
/* Chiamata da Flutter a pagina caricata: se il browser interno e' vuoto, rimette i dati salvati nativamente. */
window.yourfoodRestore=function(json){
  try{
    const data=JSON.parse(json);
    const has=d=>!!d&&((d.profile&&d.profile.touched)||(d.days&&Object.keys(d.days).length>0)||(d.weights&&d.weights.length>0)||(d.foods&&d.foods.length>0)||(d.dishes&&d.dishes.length>0));
    if(has(lsRead())||!has(data)) return;
    adopt(data);
    seedDishes();
    S.weights.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
    lsWrite();
    renderAll();
    setStatus('ready');
  }catch(e){}
};
function adopt(data){
  if(!data) return;
  if(data.profile) S.profile=normProfile(data.profile);
  if(data.days&&typeof data.days==='object') S.days=data.days;
  if(Array.isArray(data.weights)) S.weights=data.weights;
  if(Array.isArray(data.foods)) S.foods=normFoods(data.foods);
  if(Array.isArray(data.dishes)) S.dishes=normDishes(data.dishes);
}
function setStatus(kind){
  const el=$('#status');
  const online=dbCol&&!dbBroken;
  const map={
    loading:'Carico i tuoi dati',
    ready:online?'Salvataggio nel tuo account':'Salvataggio su questo dispositivo',
    saving:'Salvo',
    saved:online?'Salvato nel tuo account':'Salvato su questo dispositivo',
    local:'Salvato su questo dispositivo',
    error:'Non salvato, riprovo al prossimo cambio'
  };
  el.textContent=map[kind]||'';
  el.dataset.kind=kind==='local'?'saved':kind;
  clearTimeout(statusTimer);
  el.hidden=(kind==='loading'||kind==='ready');
  if(kind==='saved'||kind==='local') statusTimer=setTimeout(()=>{el.hidden=true;},2500);
}
let statusTimer=null;
const timers={}, chains={};
function dataFor(key){
  if(key==='profile') return clone(S.profile);
  if(key==='weights') return {list:clone(S.weights)};
  if(key==='foods') return {list:clone(S.foods)};
  if(key==='dishes') return {list:clone(S.dishes)};
  const day=S.days[key.slice(2)];
  return day?clone(day):null;
}
async function persist(key){
  const data=dataFor(key);
  if(!data) return;
  lsWrite();
  if(dbCol&&!dbBroken){
    try{
      await dbCol.doc(key).set(data);
    }catch(e){
      if(e&&e.code==='unavailable'){
        await new Promise(r=>setTimeout(r,400+Math.random()*600));
        await dbCol.doc(key).set(data);
      }else throw e;
    }
  }
}
function run(key){
  delete timers[key];
  const prev=chains[key]||Promise.resolve();
  chains[key]=prev.then(()=>persist(key)).then(()=>{
    if(!Object.keys(timers).length) setStatus('saved');
  }).catch(e=>{
    const hard=e&&['invalid_argument','revoked','not_granted','capability_disabled','capability_removed','quota_exceeded'].indexOf(e.code)>=0;
    if(hard) dbBroken=true;
    setStatus(hard?'local':'error');
  });
}
function queueSave(key){
  clearTimeout(timers[key]);
  setStatus('saving');
  timers[key]=setTimeout(()=>run(key),500);
}
function flushAll(){Object.keys(timers).forEach(k=>{clearTimeout(timers[k]);run(k);});}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden') flushAll();});
window.addEventListener('pagehide',flushAll);

/* ---------- rendering: Oggi ---------- */
function renderHeader(){
  const d=parse(S.date);
  const diff=daysBetween(TODAY,S.date);
  $('#dateTag').textContent=diff===0?'Oggi':diff===-1?'Ieri':diff===1?'Domani':'';
  const l=d.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});
  $('#dateLabel').textContent=l.charAt(0).toUpperCase()+l.slice(1);
  const n=$('#setupNote');
  if(!S.profile.touched){
    n.innerHTML='<div class="note"><span>Sto usando dati di esempio ('+esc(S.profile.height)+' cm, '+esc(S.profile.weight)+' kg). Inserisci i tuoi per avere numeri giusti.</span><button class="link" type="button" data-goto="obiettivi">Inserisci i miei dati</button></div>';
  }else n.innerHTML='';
}
function renderDayCard(){
  const d=getDay(S.date);
  const chips=ACTS.map(a=>'<button type="button" class="chip" data-act="'+a[0]+'" aria-pressed="'+(d.act===a[0])+'">'+a[1]+'</button>').join('');
  const hasP=d.act==='P'||d.act==='PA', hasA=d.act==='A'||d.act==='PA';
  const mins=(mk)=>[30,45,60,90,120].map(m=>'<button type="button" class="chip" data-fset="'+mk+'" data-fv="'+m+'" aria-pressed="'+(+d[mk]===m)+'">'+m+'</button>').join('');
  const ints=(ik)=>INT.map(i=>'<button type="button" class="chip" data-fset="'+ik+'" data-fv="'+i[0]+'" aria-pressed="'+(d[ik]===i[0])+'">'+i[1]+'</button>').join('');
  const row=(label,mk,ik)=>'<div class="train"><div class="train-name">'+label+'</div>'+
    '<div class="field"><span>Quanti minuti</span><div class="chips mins">'+mins(mk)+'</div>'+
    '<input type="number" inputmode="numeric" min="5" max="300" step="5" value="'+d[mk]+'" data-f="'+mk+'" aria-label="Minuti, altro valore"></div>'+
    '<div class="field"><span>Quanto è intenso</span><div class="chips eq">'+ints(ik)+'</div></div></div>';
  $('#dayCard').innerHTML='<h2 class="h">Attività del giorno</h2><p class="hint" style="margin-top:-4px;margin-bottom:12px">Cosa fai in questo giorno? La scelta vale solo per questo giorno.</p><div class="chips acts" role="group" aria-label="Tipo di giornata">'+chips+'</div>'+
    (hasP?row('Piscina','swimMin','swimInt'):'')+(hasA?row('Allenamento con pesi','gymMin','gymInt'):'');
}
/* ---------- serie di giorni (costanza) ---------- */
/* Giorno "rispettato": kcal tra 90% e 110% dell'obiettivo e proteine almeno al 90%. Senza cibo registrato = non rispettato. */
function dayState(date){
  const d=S.days[date];
  if(!d||!d.entries||!d.entries.length) return 'none';
  const c=calc(S.profile,d), t=totals(d);
  return (t.kcal>=0.9*c.target&&t.kcal<=1.1*c.target&&t.p>=0.9*c.prot)?'ok':'miss';
}
function streakInfo(){
  let cur=0, d=TODAY;
  if(dayState(d)!=='ok') d=addDays(d,-1);
  while(dayState(d)==='ok'){cur++;d=addDays(d,-1);}
  const dates=Object.keys(S.days).filter(k=>dayState(k)==='ok').sort();
  let best=0,run=0,prev=null;
  dates.forEach(k=>{run=(prev&&daysBetween(prev,k)===1)?run+1:1;if(run>best)best=run;prev=k;});
  const strip=[];
  for(let i=13;i>=0;i--){const k=addDays(TODAY,-i);strip.push({k:k,st:dayState(k),today:i===0});}
  const days30=[];for(let i=0;i<30;i++) days30.push(dayState(addDays(TODAY,-i)));
  return {cur:cur,best:Math.max(best,cur),strip:strip,ok30:days30.filter(x=>x==='ok').length};
}
function weekStart(date){const d=parse(date), w=(d.getDay()+6)%7; return addDays(date,-w);}
function weekHtml(){
  const ws=weekStart(S.date), we=addDays(ws,6), cur=weekStart(TODAY)===ws, sun=parse(TODAY).getDay()===0;
  const fm=k=>parse(k).toLocaleDateString('it-IT',{day:'numeric',month:'short'});
  const title=cur?(sun?'Riepilogo della settimana':'Questa settimana'):(weekStart(addDays(TODAY,-7))===ws?'Settimana scorsa':'Dal '+fm(ws)+' al '+fm(we));
  const head='<button type="button" class="sec-toggle'+(ui.week?' open':'')+'" data-toggle="week" aria-expanded="'+ui.week+'"><span>'+title+'</span><span class="sec-go" aria-hidden="true">▾</span></button>';
  if(!ui.week) return head;
  const nav='<div class="wk-nav"><button type="button" class="chip sm" data-wk="-7" aria-label="Settimana precedente">‹</button><span>'+fm(ws)+' – '+fm(we)+'</span><button type="button" class="chip sm" data-wk="7" aria-label="Settimana successiva"'+(cur?' disabled':'')+'>›</button></div>';
  const rows=[];
  for(let i=0;i<7;i++){
    const k=addDays(ws,i), d=S.days[k], has=!!(d&&d.entries&&d.entries.length), fut=k>TODAY;
    const c=calc(S.profile,getDay(k)), t=has?totals(d):{kcal:0,p:0};
    rows.push({k:k,has:has,fut:fut,kcal:t.kcal,p:t.p,tg:c.target,st:dayState(k),sel:k===S.date});
  }
  const used=rows.filter(r=>r.has);
  if(!used.length) return head+'<div class="week">'+nav+'<p class="hint" style="margin:0">'+(cur?'Registra qualche pasto e qui vedrai la settimana.':'Nessun pasto registrato in questa settimana.')+'</p></div>';
  const top=Math.max(1.15,...rows.map(r=>r.has&&r.tg?r.kcal/r.tg:0));
  const cols=rows.map(r=>{
    const h=r.has&&r.tg?Math.round(r.kcal/r.tg/top*100):0;
    const cls=!r.has?'none':r.st==='ok'?'ok':(r.kcal>r.tg*1.1?'over':'miss');
    const w=parse(r.k).toLocaleDateString('it-IT',{weekday:'short'}).slice(0,1).toUpperCase();
    return '<div class="wk-col'+(r.sel?' today':'')+(r.fut?' fut':'')+'" title="'+r.k+': '+fmt(r.kcal)+' kcal"><div class="wk-track"><i class="'+cls+'" style="height:'+h+'%"></i></div><em>'+w+'</em></div>';
  }).join('');
  const avgK=used.reduce((a,r)=>a+r.kcal,0)/used.length, avgP=used.reduce((a,r)=>a+r.p,0)/used.length;
  const okN=rows.filter(r=>r.st==='ok').length, past=rows.filter(r=>!r.fut).length;
  let wtxt='';
  const inW=S.weights.filter(w=>w.d>=ws&&w.d<=we).sort((a,b)=>a.d<b.d?-1:1);
  if(inW.length){
    const last=inW[inW.length-1];
    const before=S.weights.filter(w=>w.d<ws).sort((a,b)=>a.d<b.d?-1:1).pop();
    const base=before||(inW.length>1?inW[0]:null);
    if(base){const df=Math.round((last.kg-base.kg)*10)/10; wtxt='<li><span>Peso</span><b>'+(df>0?'+':df<0?'−':'')+nfL.format(Math.abs(df))+' kg</b></li>';}
  }
  const line=Math.round(1/top*100);
  return head+'<div class="week">'+nav+'<div class="wk-bars" style="--tl:'+line+'">'+cols+'<span class="wk-line" aria-hidden="true"></span></div>'+
    '<ul class="wk-stats"><li><span>Media calorie</span><b>'+fmt(avgK)+' kcal</b></li><li><span>Media proteine</span><b>'+fmt(avgP)+' g</b></li><li><span>Giorni centrati</span><b>'+okN+' su '+past+'</b></li>'+wtxt+'</ul>'+
    '<p class="hint" style="margin-bottom:0">Segue il giorno che stai guardando: cambia giorno o usa le frecce per vedere altre settimane. La linea tratteggiata è il tuo obiettivo.</p></div>';
}
function streakHtml(){
  const s=ui.streak?streakInfo():{cur:streakNow()};
  const head='<button type="button" class="sec-toggle'+(ui.streak?' open':'')+'" data-toggle="streak" aria-expanded="'+ui.streak+'"><span>Serie · '+pl(s.cur,'giorno','giorni')+' di fila</span><span class="sec-go" aria-hidden="true">▾</span></button>';
  if(!ui.streak) return head;
  const dots=s.strip.map(x=>{const w=parse(x.k).toLocaleDateString('it-IT',{weekday:'short'}).slice(0,1).toUpperCase();
    return '<span class="sd '+x.st+(x.today?' today':'')+'" title="'+x.k+'"><i></i><em>'+w+'</em></span>';}).join('');
  return head+'<div class="streak"><div class="st-big"><b>'+s.cur+'</b><span>'+(s.cur===1?'giorno':'giorni')+' di fila</span></div>'+
    '<div class="st-sub">Record: <b>'+s.best+'</b> · Ultimi 30 giorni: <b>'+s.ok30+'</b> su 30</div>'+
    '<div class="st-dots" role="img" aria-label="Ultimi 14 giorni">'+dots+'</div>'+
    '<p class="hint">Un giorno conta se mangi tra il 90% e il 110% delle calorie e raggiungi almeno il 90% delle proteine. Oggi entra nella serie solo quando lo raggiungi: se non l\'hai ancora fatto, la serie non si rompe.</p></div>';
}
const VIT=[['vitamina a','Vitamina A'],['vitamina c','Vitamina C'],['vitamina d','Vitamina D'],['vitamina e','Vitamina E'],['vitamina k','Vitamina K'],['vitamina b1','Vitamina B1 (tiamina)'],['vitamina b2','Vitamina B2 (riboflavina)'],['vitamina b3','Vitamina B3 (niacina)'],['vitamina b6','Vitamina B6'],['vitamina b12','Vitamina B12'],['vitamina b9','Folato (B9)'],['calcio','Calcio'],['ferro','Ferro'],['magnesio','Magnesio'],['zinco','Zinco'],['potassio','Potassio']];
const VIT_REFS=new Set(VIT.map(v=>REF_MAP.get(v[0])));
function vitHtml(d,c){
  const sum=new Map(), cnt=new Map();
  d.entries.forEach(e=>{
    const seen=new Set();
    (e.x||[]).forEach(x=>{const r=REF_MAP.get(norm(x.n));if(!r||!VIT_REFS.has(r)) return;sum.set(r,(sum.get(r)||0)+x.v*(TO_G[x.u]||1));seen.add(r);});
    seen.forEach(r=>cnt.set(r,(cnt.get(r)||0)+1));
  });
  const n=d.entries.length;
  const withData=VIT.filter(v=>cnt.get(REF_MAP.get(v[0]))).length;
  const head='<button type="button" class="sec-toggle'+(ui.vit?' open':'')+'" data-toggle="vit" aria-expanded="'+ui.vit+'"><span>Vitamine e minerali'+(n?' · '+withData+' di '+VIT.length+' con dati':'')+'</span><span class="sec-go" aria-hidden="true">▾</span></button>';
  if(!ui.vit) return head;
  const rows=VIT.map(v=>{
    const r=REF_MAP.get(v[0]), ref=refFor(v[0],S.profile,c.target), k=TO_G[r.u], known=cnt.get(r)||0, val=sum.get(r)||0;
    const pct=ref.g?val/ref.g*100:0;
    const right=(known?fmtX(val/k):'–')+' / '+fmtX(ref.g/k)+' '+r.u;
    const sub=!n?'':known?'dato in '+known+' su '+pl(n,'alimento','alimenti'):'nessun alimento ha questo dato';
    return '<li class="xi"><span>'+esc(v[1])+'</span><b>'+right+'</b><div class="bar thin" style="--bar:var('+(pct>=100?'--ok':'--accent')+')"><i style="width:'+Math.min(100,pct)+'%"></i></div>'+(sub?'<small class="xs">'+sub+'</small>':'')+'</li>';
  }).join('');
  return head+'<ul class="xlist vit">'+rows+'</ul><p class="hint">Conto solo gli alimenti che hanno il dato: se manca, il valore è sconosciuto, non zero. Riferimenti giornalieri NIH per la tua età e il tuo sesso (uomini 14-18 anni fino ai 18, poi adulti).</p>';
}
function renderNumbers(){
  renderQuote();
  const d=getDay(S.date), c=calc(S.profile,d), t=totals(d);
  const left=c.target-t.kcal;
  const over=t.kcal>c.target*1.05;
  const actLabel=ACTS.find(a=>a[0]===d.act)[1];
  const pct=c.target?Math.min(100,t.kcal/c.target*100):0;
  const mrow=(label,eaten,tg,col)=>'<div class="macro"><span class="m-name"><i style="background:var(--'+col+')"></i>'+label+'</span>'+
    '<div class="bar" style="--bar:var(--'+col+')"><i style="width:'+Math.min(100,tg?eaten/tg*100:0)+'%"></i></div>'+
    '<span class="m-val"><b>'+fmt(eaten)+'</b> / '+fmt(tg)+' g</span></div>';
  const xt=totalsExtra(d);
  const isFixed=n=>FIXED_X.some(a=>norm(a[0])===norm(n));
  const xitem=x=>{
    const r=refFor(x.n,S.profile,c.target), k=TO_G[x.u]||1;
    if(!r) return '<li class="xi"><span>'+esc(x.n)+'</span><b>'+fmtX(x.v)+' '+x.u+'</b></li>';
    const pct=r.g?x.v*k/r.g*100:0;
    const col=r.type==='max'?(pct>100?'--warn':'--accent'):(pct>=100?'--ok':'--accent');
    return '<li class="xi"><span>'+esc(x.n)+'</span><b>'+fmtX(x.v)+' / '+(r.type==='max'?'max ':'')+fmtX(r.g/k)+' '+x.u+'</b>'+
      '<div class="bar thin" style="--bar:var('+col+')"><i style="width:'+Math.min(100,pct)+'%"></i></div></li>';
  };
  const group=(title,list)=>list.length?'<div class="eyebrow sec2">'+title+'</div><ul class="xlist">'+list.map(xitem).join('')+'</ul>':'';
  const xlist2=xt.filter(x=>isFixed(x.n)||!VIT_REFS.has(REF_MAP.get(norm(x.n))));
  const xhtml=xlist2.length?'<details class="xdet"'+(xOpen?' open':'')+'><summary>Altri valori di oggi</summary>'+
    group('Fibre, zuccheri, grassi saturi e sale',xt.filter(x=>isFixed(x.n)))+group('Altri valori',xt.filter(x=>!isFixed(x.n)&&!VIT_REFS.has(REF_MAP.get(norm(x.n)))))+
    '<p class="hint">Riferimenti per adulti (NIH e LARN). Fibre, vitamine e minerali sono quote da raggiungere. Zuccheri, grassi saturi, sale e sodio sono un massimo.</p></details>':'';
  const wGoal=waterGoal(S.profile,d), wTot=waterTotal(d);
  const wrow='<div class="macro"><span class="m-name"><i style="background:var(--accent)"></i>Acqua</span>'+
    '<div class="bar" style="--bar:var(--accent)"><i style="width:'+Math.min(100,wGoal?wTot/wGoal*100:0)+'%"></i></div>'+
    '<span class="m-val"><b>'+nfL.format(wTot/1000)+'</b> / '+nfL.format(wGoal/1000)+' L</span></div>';
  $('#numbers').innerHTML=
    '<div class="hero-label">Obiettivo del giorno <span class="pill">'+actLabel+'</span><button class="chip sm" type="button" data-sub-go="attivita">Cambia attività</button></div>'+
    '<div class="hero-num">'+fmt(c.target)+'<small>kcal</small></div>'+
    '<div class="kcalrow"><span><b>'+fmt(t.kcal)+'</b> kcal mangiate</span><span>'+(left>=0?'ne restano <b>'+fmt(left)+'</b>':'<b>'+fmt(-left)+'</b> oltre')+'</span></div>'+
    '<div class="bar lane" style="--bar:var('+(over?'--warn':'--accent')+')"><i style="width:'+pct+'%"></i></div>'+
    '<div class="macros">'+mrow('Proteine',t.p,c.prot,'p')+mrow('Carboidrati',t.c,c.carb,'c')+mrow('Grassi',t.f,c.fat,'f')+wrow+'</div>'+
    '<div class="form-actions quick"><button class="btn" type="button" data-sub-go="aggiungi">Aggiungi cibo</button><button class="btn alt" type="button" data-sub-go="acqua">Segna acqua</button></div>'+weekHtml()+streakHtml()+vitHtml(d,c)+xhtml;
  renderMini();
  renderWater();
}
function renderMini(){
  const d=getDay(S.date), c=calc(S.profile,d), t=totals(d);
  const left=c.target-t.kcal, over=t.kcal>c.target*1.05;
  const pct=c.target?Math.min(100,t.kcal/c.target*100):0;
  const mm=(l,e,tg,col)=>'<span class="mm"><i style="background:var(--'+col+')"></i>'+l+' <b>'+fmt(e)+'</b>/'+fmt(tg)+' g</span>';
  $('#miniNumbers').innerHTML='<div class="kcalrow"><span><b>'+fmt(t.kcal)+'</b> / '+fmt(c.target)+' kcal</span><span>'+(left>=0?'ne restano <b>'+fmt(left)+'</b>':'<b>'+fmt(-left)+'</b> oltre')+'</span></div>'+
    '<div class="bar lane" style="--bar:var('+(over?'--warn':'--accent')+')"><i style="width:'+pct+'%"></i></div>'+
    '<div class="mm-row">'+mm('Proteine',t.p,c.prot,'p')+mm('Carboidrati',t.c,c.carb,'c')+mm('Grassi',t.f,c.fat,'f')+'</div>';
}
function renderMeals(){
  const d=getDay(S.date);
  $('#meals').innerHTML=MEALS.map(m=>{
    const es=d.entries.filter(e=>e.meal===m[0]);
    const sum=es.reduce((a,e)=>a+e.kcal,0);
    const rows=es.length?es.map(e=>'<li class="row"><div class="row-main"><span class="row-name">'+esc(e.name)+'</span><span class="row-sub">'+(e.g?fmt(e.g)+' '+(e.un||'g')+' · ':'')+'P '+f1(e.p)+' · C '+f1(e.c)+' · G '+f1(e.f)+'</span></div>'+
      '<span class="row-kcal">'+fmt(e.kcal)+'</span><button type="button" class="x" data-del="'+esc(e.id)+'" aria-label="Elimina '+esc(e.name)+'">&times;</button></li>').join(''):'<li class="empty">Ancora niente</li>';
    let foot='';
    if(es.length){
      foot=S.dishFor===m[0]?
        '<div class="dishsave"><input type="text" maxlength="60" placeholder="Nome del piatto" data-dname aria-label="Nome del piatto"><div class="form-actions"><button class="btn" type="button" data-dsave-ok="'+m[0]+'">Salva piatto</button><button class="link" type="button" data-dsave-cancel>Annulla</button></div></div>'
        :'<button class="btn alt" type="button" data-dsave="'+m[0]+'" style="margin-top:10px">Salva come piatto</button>';
    }
    return '<section class="card"><div class="meal-head"><h3 class="h3">'+m[1]+'</h3><span class="meal-kcal">'+fmt(sum)+' kcal</span></div><ul class="list">'+rows+'</ul>'+foot+'</section>';
  }).join('');
  if(S.dishFor){const i=$('[data-dname]');if(i) i.focus();}
}
function renderMealChips(){
  const html=MEALS.map(m=>'<button type="button" class="chip" data-meal="'+m[0]+'" aria-pressed="'+(S.meal===m[0])+'">'+m[1]+'</button>').join('');
  $$('.mealchips').forEach(el=>{el.innerHTML=html;});
  const lab='Aggiungi a '+MEALS.find(m=>m[0]===S.meal)[1];
  $('#pickAdd').textContent=lab; $('#dishAdd').textContent=lab;
}

/* ---------- food search and add ---------- */
let pick=null;
function foodById(id){return S.foods.find(f=>f.id===id)||null;}
function listNames(){
  const set=new Set(S.foods.map(f=>f.list).filter(Boolean));
  return Array.from(set).sort((a,b)=>a.localeCompare(b,'it'));
}
function canonList(name){
  name=String(name||'').trim().slice(0,30);
  if(!name) return '';
  return listNames().find(l=>norm(l)===norm(name))||name;
}
function renderListChips(){
  const names=listNames(), el=$('#listChips');
  $('#dlLists').innerHTML=names.map(n=>'<option value="'+esc(n)+'">').join('');
  if(S.listFilter&&names.indexOf(S.listFilter)<0) S.listFilter='';
  if(!names.length){el.hidden=true;el.innerHTML='';return;}
  el.hidden=false;
  el.innerHTML=[''].concat(names).map(n=>'<button type="button" class="chip" data-lf="'+esc(n)+'" aria-pressed="'+(S.listFilter===n)+'">'+(n?esc(n):'Tutti')+'</button>').join('');
}
function searchFoods(q){
  q=norm(q.trim());
  const byUse=(a,b)=>(b.u||0)-(a.u||0)||a.n.localeCompare(b.n,'it');
  let pool=S.foods;
  if(S.listFilter) pool=pool.filter(f=>f.list===S.listFilter);
  if(!q) return pool.slice().sort(byUse).slice(0,S.listFilter?30:8);
  const words=q.split(/\s+/);
  return pool.filter(f=>{const n=norm(f.n);return words.every(w=>n.indexOf(w)>=0);}).sort(byUse).slice(0,10);
}
function commonMatch(q,max){
  q=norm(q.trim()); if(!q) return [];
  const ws=q.split(/\s+/);
  const hit=COMMON.filter(f=>{const n=norm(f.n+' '+f.cat+' '+(f.al||'')+' '+f.v.map(v=>v.cut).join(' '));return ws.every(w=>n.indexOf(w)>=0);});
  const st=f=>norm(f.n).indexOf(ws[0])===0?0:1;
  return hit.sort((a,b)=>(isFav('c:'+b.n)-isFav('c:'+a.n))||st(a)-st(b)).slice(0,max||12);
}
function commonSub(f){
  const cuts=new Set(f.v.map(v=>v.cut).filter(Boolean)).size, hows=new Set(f.v.map(v=>v.how).filter(Boolean)).size;
  return (cuts>1?cuts+' parti':'')+(cuts>1&&hows>1?' · ':'')+(hows>1?hows+' cotture':'');
}
function renderResults(){
  renderListChips();
  const q=$('#foodSearch').value.trim(), list=searchFoods(q), el=$('#foodResults');
  if(q){
    const mine=list.slice().sort((a,b)=>isFav('f:'+b.id)-isFav('f:'+a.id)).map(f=>
      '<li class="resrow"><button type="button" class="res" data-food="'+esc(f.id)+'"><span class="res-name">'+(isFav('f:'+f.id)?'<span class="fav-star">&#9733;</span>':'')+esc(f.n)+'</span><span class="res-sub">P '+f1(f.p)+' · C '+f1(f.c)+' · G '+f1(f.f)+' ogni 100 '+(f.un||'g')+'</span><span class="res-kcal">'+fmt(f.k)+'<small> kcal</small></span></button>'+
      '<button type="button" class="x" data-fdel="'+esc(f.id)+'" aria-label="Rimuovi '+esc(f.n)+' dall\'elenco">&times;</button></li>').join('');
    const com=commonMatch(q,12).map(f=>
      '<li class="resrow"><button type="button" class="res" data-cfood="'+f.id+'"><span class="res-name">'+(isFav('c:'+f.n)?'<span class="fav-star">&#9733;</span>':'')+esc(f.n)+'</span><span class="res-cat">Comune'+(commonSub(f)?' · '+esc(commonSub(f)):'')+'</span><span class="res-go" aria-hidden="true">›</span></button></li>').join('');
    el.innerHTML=((mine||com)?'<ul class="list">'+mine+com+'</ul>':'<p class="muted">Nessun risultato.</p>')+
      '<button type="button" class="link" data-newname="'+esc(q)+'" style="margin-top:10px">+ Crea &laquo;'+esc(q)+'&raquo; come nuovo alimento</button>';
    return;
  }
  const fv=favFoods();
  const favHtml=fv.length?'<div class="eyebrow sec" style="margin-top:14px">Preferiti</div><ul class="list">'+fv.map(o=>o.m?
    '<li class="resrow"><button type="button" class="res" data-food="'+esc(o.m.id)+'"><span class="res-name"><span class="fav-star">&#9733;</span>'+esc(o.m.n)+'</span><span class="res-sub">P '+f1(o.m.p)+' · C '+f1(o.m.c)+' · G '+f1(o.m.f)+' ogni 100 '+(o.m.un||'g')+'</span><span class="res-kcal">'+fmt(o.m.k)+'<small> kcal</small></span></button></li>':
    '<li class="resrow"><button type="button" class="res" data-cfood="'+o.c.id+'"><span class="res-name"><span class="fav-star">&#9733;</span>'+esc(o.c.n)+'</span><span class="res-cat">Comune</span><span class="res-go" aria-hidden="true">›</span></button></li>').join('')+'</ul>':'';
  if(!S.foods.length){
    el.innerHTML=favHtml+'<p class="muted">Il tuo elenco è vuoto. Cerca un alimento qui sopra o creane uno nuovo.</p>';
    return;
  }
  if(!list.length){
    el.innerHTML=favHtml+'<p class="muted">Nessun alimento in questa lista.</p>';
    return;
  }
  const head='<button type="button" class="sec-toggle'+(ui.recent?' open':'')+'" data-toggle="recent" aria-expanded="'+ui.recent+'"><span>'+(S.listFilter?esc(S.listFilter):'Usati di recente')+'</span><span class="sec-go" aria-hidden="true">▾</span></button>';
  if(!ui.recent){el.innerHTML=favHtml+head;return;}
  el.innerHTML=favHtml+head+'<ul class="list">'+list.map(f=>
    '<li class="resrow"><button type="button" class="res" data-food="'+esc(f.id)+'"><span class="res-name">'+esc(f.n)+'</span><span class="res-sub">P '+f1(f.p)+' · C '+f1(f.c)+' · G '+f1(f.f)+' ogni 100 '+(f.un||'g')+'</span><span class="res-kcal">'+fmt(f.k)+'<small> kcal</small></span></button>'+
    '<button type="button" class="x" data-fdel="'+esc(f.id)+'" aria-label="Rimuovi '+esc(f.n)+' dall\'elenco">&times;</button></li>').join('')+'</ul>';
}
/* ---------- alimenti comuni (catalogo in foods.js) ---------- */

/* ---------- frasi motivazionali (in alto a destra) ---------- */
const QUOTES={
 it:['Un pasto alla volta.','La costanza batte l\'intensità.','Oggi costruisci la persona di domani.','Piccoli passi, ogni giorno.','Il progresso conta più della perfezione.','Mangiare bene è prendersi cura di sé.','Un giorno storto non cancella un mese buono.','Bevi un bicchiere d\'acqua adesso.','Le proteine costruiscono, il riposo completa.','Non serve essere perfetti, serve tornare.','Pesare oggi per capire domani.','Il corpo segue le abitudini.','Fai la scelta di cui sarai fiero stasera.','Costanza: la parte noiosa che funziona.','Se è facile da ripetere, funziona.','Ogni registrazione è un passo avanti.','Allenati oggi, ringrazierai domani.','Meno scuse, più piatti in ordine.','La disciplina è una forma di rispetto.','Parti da dove sei, con quello che hai.','Dormire bene fa parte del piano.','Una buona abitudine alla volta.','Più verdure, più energia.','Mira ai prossimi sette giorni.','Mantieni la rotta, anche piano.','Il tuo futuro mangia quello che scegli oggi.','Ricomincia sempre, non arrenderti mai.','Un po\' di movimento cambia la giornata.','Registra con calma, senza giudicarti.','Oggi è un buon giorno per ricominciare.'],
 es:['Una comida a la vez.','La constancia le gana a la intensidad.','Hoy construyes a quien serás mañana.','Pequeños pasos, cada día.','El progreso importa más que la perfección.','Comer bien es cuidarse.','Un mal día no borra un buen mes.','Toma un vaso de agua ahora.','Las proteínas construyen, el descanso completa.','No hace falta ser perfecto, hay que volver.','Pesarte hoy para entender mañana.','El cuerpo sigue los hábitos.','Elige lo que te enorgullezca esta noche.','Constancia: la parte aburrida que funciona.','Si es fácil de repetir, funciona.','Cada registro es un paso adelante.','Entrena hoy, mañana lo vas a agradecer.','Menos excusas, más platos ordenados.','La disciplina es una forma de respeto.','Empieza donde estás, con lo que tienes.','Dormir bien es parte del plan.','Un buen hábito a la vez.','Más verduras, más energía.','Apunta a los próximos siete días.','Mantén el rumbo, aunque sea despacio.','Tu futuro come lo que eliges hoy.','Vuelve a empezar, nunca te rindas.','Un poco de movimiento cambia el día.','Registra con calma, sin juzgarte.','Hoy es un buen día para empezar de nuevo.']
};
function streakNow(){let n=0,d=TODAY; if(dayState(d)!=='ok') d=addDays(d,-1); while(dayState(d)==='ok'){n++;d=addDays(d,-1);} return n;}
function quoteText(){
  const es=ui.qlang==='es', st=dayState(TODAY);
  if(st!=='none'){
    const d=getDay(TODAY), c=calc(S.profile,d), t=totals(d);
    if(st==='ok') return es?'Hoy vas bien: calorías y proteínas en su punto.':'Oggi sei in linea: calorie e proteine ok.';
    const n=streakNow();
    if(n>=3) return es?'Racha de '+n+' días. ¡Sigue así!':'Serie di '+n+' giorni. Continua così!';
    if(t.p>=c.prot) return es?'¡Proteínas alcanzadas!':'Proteine raggiunte, ottimo!';
  }
  const list=QUOTES[es?'es':'it'], day=Math.floor(parse(TODAY).getTime()/86400000);
  return list[((day%list.length)+list.length)%list.length];
}
function renderQuote(){
  const el=$('#quote');
  if(!ui.quote||ui.qhide===TODAY){el.hidden=true;return;}
  $('#quoteText').textContent=quoteText(); el.hidden=false;
}
$('#quoteX').addEventListener('click',()=>{ui.qhide=TODAY;saveUi();renderQuote();});
function renderQuoteSettings(){$('#qMode').value=ui.quote?'on':'off';$('#qLang').value=ui.qlang;}
$('#qMode').addEventListener('change',()=>{ui.quote=$('#qMode').value==='on';if(ui.quote)ui.qhide='';saveUi();renderQuote();});
$('#qLang').addEventListener('change',()=>{ui.qlang=$('#qLang').value==='es'?'es':'it';saveUi();renderQuote();});

/* ---------- impostazioni: zucchero ---------- */
const SUGARS={w:{n:'Zucchero',k:387,p:0,c:100,f:0},b:{n:'Zucchero di canna',k:380,p:0,c:98,f:0}};
function renderSugarSettings(){
  const s=S.profile.sugar, el=$('#sgSrc');
  el.innerHTML='<option value="w">Zucchero bianco (standard)</option><option value="b">Zucchero di canna</option>'+
    S.foods.filter(f=>f.un!=='ml').sort((a,b)=>a.n.localeCompare(b.n,'it')).map(f=>'<option value="f:'+esc(f.id)+'">'+esc(f.n)+' (mio alimento)</option>').join('');
  el.value=s.src||'w'; if(el.value!==(s.src||'w')) el.value='w';
  $('#sgTsp').value=s.tsp; $('#sgTbsp').value=s.tbsp;
}
$('#sgSrc').addEventListener('change',()=>{
  const v=$('#sgSrc').value, s=S.profile.sugar;
  let src=SUGARS[v];
  if(v.indexOf('f:')===0){const f=foodById(v.slice(2)); if(f) src={n:f.n,k:f.k,p:f.p,c:f.c,f:f.f};}
  if(!src) src=SUGARS.w;
  Object.assign(s,src,{src:v}); queueSave('profile');
});
['sgTsp','sgTbsp'].forEach(id=>$('#'+id).addEventListener('change',()=>{
  const v=parseNum($('#'+id).value), s=S.profile.sugar;
  if(v>0){s[id==='sgTsp'?'tsp':'tbsp']=v; queueSave('profile');} else renderSugarSettings();
}));

/* ---------- temi ---------- */
const THEME_KEY='yourfood.theme';
const LIGHT_BASE={'--bg':'#ECF2F2','--surface':'#FFFFFF','--surface-2':'#E4EDED','--ink':'#0F2629','--ink-2':'#51696C','--line':'#CBDADB','--accent':'#0A7C85','--accent-ink':'#FFFFFF','--accent-soft':'#D2EEF0','--p':'#C0432C','--c':'#B67A05','--f':'#3A6DBF','--ok':'#26805A','--warn':'#A8700F','--bad':'#B93A2B'};
const DARK_BASE={'--bg':'#0B1416','--surface':'#122024','--surface-2':'#192B30','--ink':'#E4F0F0','--ink-2':'#8FACAF','--line':'#243A3F','--accent':'#45C3CD','--accent-ink':'#04252A','--accent-soft':'#12373C','--p':'#F0806A','--c':'#E6B04A','--f':'#7FA8EE','--ok':'#4CC38A','--warn':'#E3A13A','--bad':'#EF6A5B'};
const THEME_KEYS=Object.keys(LIGHT_BASE);
const TH=(id,n,mode,v)=>({id:id,n:n,mode:mode,v:v||{}});
const THEMES=[
  TH('auto','Automatico (originale)','auto'),
  TH('light','Chiaro','light'),
  TH('dark','Scuro','dark'),
  TH('foresta','Foresta','light',{'--bg':'#EEF3EC','--surface':'#FFFFFF','--surface-2':'#E3EBE0','--ink':'#14261A','--ink-2':'#536656','--line':'#CDD9CB','--accent':'#2E7D32','--accent-ink':'#FFFFFF','--accent-soft':'#D5EBD3'}),
  TH('arancio','Arancio','light',{'--bg':'#F6F0EA','--surface':'#FFFFFF','--surface-2':'#EFE6DC','--ink':'#2A1A10','--ink-2':'#75604F','--line':'#DFD0C2','--accent':'#C2570C','--accent-ink':'#FFFFFF','--accent-soft':'#FBE1CC'}),
  TH('viola','Viola','light',{'--bg':'#F1EEF6','--surface':'#FFFFFF','--surface-2':'#E8E3F0','--ink':'#1E1530','--ink-2':'#62597A','--line':'#D6CEE4','--accent':'#6D3FC0','--accent-ink':'#FFFFFF','--accent-soft':'#E4D9F7'}),
  TH('oceano','Oceano','dark',{'--bg':'#0A1220','--surface':'#111C30','--surface-2':'#18273F','--ink':'#E2ECFA','--ink-2':'#8CA3C4','--line':'#223555','--accent':'#5AA2F5','--accent-ink':'#04152B','--accent-soft':'#15305A'}),
  TH('carbone','Carbone','dark',{'--bg':'#111111','--surface':'#1B1B1B','--surface-2':'#252525','--ink':'#EDEDED','--ink-2':'#9A9A9A','--line':'#333333','--accent':'#8BD17C','--accent-ink':'#0C1F08','--accent-soft':'#1F3A1B'}),
  TH('tramonto','Tramonto','dark',{'--bg':'#1A0F14','--surface':'#26161D','--surface-2':'#331E27','--ink':'#F6E8EC','--ink-2':'#BC98A3','--line':'#4A2C38','--accent':'#F28B6B','--accent-ink':'#2B0E05','--accent-soft':'#4A2418'})
];
function themeById(id){return THEMES.find(t=>t.id===id)||THEMES[0];}
function themeVars(t){
  const dark=t.mode==='dark'||(t.mode==='auto'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);
  return Object.assign({},dark?DARK_BASE:LIGHT_BASE,t.v);
}
function cssOf(vars){return Object.keys(vars).map(k=>k+':'+vars[k]).join(';');}
function applyTheme(id){
  const root=document.documentElement, t=themeById(id);
  THEME_KEYS.forEach(k=>root.style.removeProperty(k));
  if(t.mode==='auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme',t.mode);
  Object.keys(t.v).forEach(k=>root.style.setProperty(k,t.v[k]));
}
let themeApplied=(function(){let id='auto';try{id=localStorage.getItem(THEME_KEY)||'auto';}catch(e){}return themeById(id).id;})();
let themeSel=themeApplied;
applyTheme(themeApplied);
function renderThemes(){
  $('#themeGrid').innerHTML=THEMES.map(t=>{
    const v=themeVars(t);
    return '<button type="button" class="theme-tile" data-theme-pick="'+t.id+'" aria-pressed="'+(t.id===themeSel)+'" style="'+cssOf(v)+'"><span class="tt-dots"><i style="background:var(--bg)"></i><i style="background:var(--surface-2)"></i><i style="background:var(--accent)"></i></span><b>'+esc(t.n)+'</b>'+(t.id===themeApplied?'<small>In uso</small>':'')+'</button>';
  }).join('');
  const t=themeById(themeSel), v=themeVars(t);
  $('#themePreview').innerHTML='<div class="eyebrow sec">Anteprima: '+esc(t.n)+'</div><div class="tmock" style="'+cssOf(v)+'"><div class="tm-top"><b>YourFood</b><span>Oggi</span></div><div class="tm-card"><div class="tm-k"><b>1.850</b> / 2.600 kcal</div><div class="tm-bar"><i></i></div><div class="tm-mm"><span style="color:var(--p)">Proteine 120</span><span style="color:var(--c)">Carbo 210</span><span style="color:var(--f)">Grassi 55</span></div><div class="tm-row"><span class="tm-chip on">Pranzo</span><span class="tm-chip">Cena</span></div><div class="tm-btn">Aggiungi a Pranzo</div></div></div>';
  const b=$('#themeApply'); b.disabled=themeSel===themeApplied; b.textContent=themeSel===themeApplied?'Tema in uso':'Applica questo tema';
}
function setTheme(id){
  themeApplied=themeSel=id; applyTheme(id);
  try{if(id==='auto') localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY,id);}catch(e){}
  renderThemes();
}
let cmn=null;
const UI_KEY='yourfood.ui';
const ui=(function(){let u={recent:true,common:false,vit:false,streak:true,quote:true,qlang:'it',qhide:'',week:true,cel:{d:'',ok:false,prot:false,water:false}};try{const r=JSON.parse(localStorage.getItem(UI_KEY)||'null');if(r&&typeof r==='object'){if(typeof r.recent==='boolean')u.recent=r.recent;if(typeof r.common==='boolean')u.common=r.common;if(typeof r.vit==='boolean')u.vit=r.vit;if(typeof r.streak==='boolean')u.streak=r.streak;if(typeof r.quote==='boolean')u.quote=r.quote;if(r.qlang==='es')u.qlang='es';if(typeof r.qhide==='string')u.qhide=r.qhide;if(typeof r.week==='boolean')u.week=r.week;if(r.cel&&typeof r.cel==='object'&&typeof r.cel.d==='string')u.cel={d:r.cel.d,ok:!!r.cel.ok,prot:!!r.cel.prot,water:!!r.cel.water};}}catch(e){}return u;})();
function saveUi(){try{localStorage.setItem(UI_KEY,JSON.stringify(ui));}catch(e){}}
function syncToggles(){}
function renderCommon(){}
function openCommon(id){
  const f=COMMON.find(x=>x.id===id); if(!f) return;
  cmn={f:f,cut:f.v[0].cut,how:f.v[0].how,defG:null};
  renderVariants(); pickCommon();
}
function renderVariants(){
  const f=cmn.f, cuts=Array.from(new Set(f.v.map(v=>v.cut)));
  if(cuts.indexOf(cmn.cut)<0) cmn.cut=cuts[0];
  const hows=Array.from(new Set(f.v.filter(v=>v.cut===cmn.cut).map(v=>v.how)));
  if(hows.indexOf(cmn.how)<0) cmn.how=hows[0];
  const chips=(arr,sel,attr,empty)=>arr.map(x=>'<button type="button" class="chip" data-'+attr+'="'+esc(x)+'" aria-pressed="'+(x===sel)+'">'+esc(x||empty)+'</button>').join('');
  $('#varCut').innerHTML=chips(cuts,cmn.cut,'vcut','Intero'); $('#varCutField').hidden=cuts.length<2;
  $('#varHow').innerHTML=chips(hows,cmn.how,'vhow','Così com\'è'); $('#varHowField').hidden=hows.length<2;
  $('#varBox').hidden=false;
}
function weighKind(f,v){
  const n=f.n, cut=v.cut||'', how=v.how||'';
  if(/\(secc|da crudo/i.test(n)) return 'dry';
  if(/^(Riso|Pasta)/.test(n)||/^Fiocchi d/.test(n)){ if(/crudo/.test(how)) return 'dry'; if(/bollit|cott/.test(how)) return 'cooked'; }
  if(/^(Ceci|Lenticchie|Fagioli)/.test(n)){ if(/secch/.test(cut)) return 'dry'; if(/^cott/.test(cut)) return 'cooked'; }
  return '';
}
const WARN={dry:'Attenzione: pesa PRIMA di cuocere (peso da secco).',cooked:'Attenzione: pesa DOPO la cottura (peso da cotto).'};
function pickCommon(keep){
  const f=cmn.f, v=f.v.find(x=>x.cut===cmn.cut&&x.how===cmn.how)||f.v[0];
  const name=[f.n,v.cut,v.how].filter(Boolean).join(', ');
  const note=v.est?'Valore stimato, controllalo.':'';
  const g=v.g||100, edited=!!keep&&cmn.defG!==null&&parseFloat($('#pickG').value)!==cmn.defG;
  cmn.defG=g;
  openPick({id:'cmn:'+f.id+':'+v.cut+':'+v.how,n:name,k:v.k,p:v.p,c:v.c,f:v.f,g:g,u:0,un:f.un,list:'',x:(v.fib?[{n:'Fibre',v:v.fib,u:'g'}]:[]).concat(v.x||[]),note:note.trim(),warn:WARN[weighKind(f,v)]||'',common:true,favKey:'c:'+f.n},edited);
}
function pickTotal(){return (parseFloat($('#pickG').value)||0)*(parseNum($('#pickN').value)||0);}
function updatePreview(){
  const g=pickTotal(), el=$('#pickPreview');
  if(!pick||!(g>0)){el.textContent='';return;}
  const k=g/100, n=parseNum($('#pickN').value)||1;
  el.innerHTML='<b>'+fmt(pick.k*k)+'</b> kcal · P '+f1(pick.p*k)+' · C '+f1(pick.c*k)+' · G '+f1(pick.f*k)+(n!==1?'<br><span class="muted">'+fmt(g)+' '+(pick.un||'g')+' in tutto</span>':'');
}
/* zucchero nelle bevande leggere (caffe', te', latte) */
let sug={u:'',n:1};
function sugarOK(f){return !!f&&f.un==='ml'&&f.c<8&&f.k<70&&!/birra|vino/i.test(f.n);}
function sugarGrams(){const s=S.profile.sugar;return sug.u?sug.n*(sug.u==='tsp'?s.tsp:s.tbsp):0;}
function renderSugar(){
  const box=$('#sugarBox');
  if(!pick||!sugarOK(pick)){box.hidden=true;return;}
  box.hidden=false;
  const s=S.profile.sugar;
  $('#sugarU').innerHTML=[['','Senza'],['tsp','Cucchiaino'],['tbsp','Cucchiaio']].map(a=>'<button type="button" class="chip" data-su="'+a[0]+'" aria-pressed="'+(sug.u===a[0])+'">'+a[1]+'</button>').join('');
  $('#sugarN').innerHTML=sug.u?[0.5,1,2,3].map(n=>'<button type="button" class="chip" data-sn="'+n+'" aria-pressed="'+(sug.n===n)+'">'+(n===0.5?'½':n)+'</button>').join(''):'';
  const gr=sugarGrams();
  $('#sugarInfo').textContent=gr?fmt(gr)+' g di '+s.n.toLowerCase()+' · '+fmt(s.k*gr/100)+' kcal':'';
}
function openPick(f,keepG){
  const prevG=$('#pickG').value;
  pick=f; pick.favKey=f.favKey||('f:'+f.id);
  renderStar();
  $('#pickEdit').textContent=f.common?'Salva tra i miei':'Modifica';
  $('#foodPick').hidden=false;
  $('#pickName').textContent=f.n;
  $('#pickNote').textContent=f.note||'';
  const w=$('#pickWarn'); w.textContent=f.warn||''; w.hidden=!f.warn;
  if(f.warn) $('#pickNote').textContent='';
  $('#pickGLabel').textContent='Una porzione ('+(f.un||'g')+')';
  $('#pickG').value=(keepG&&prevG)?prevG:(f.g||100);
  if(!keepG) $('#pickN').value='1';
  if(!keepG){const m=(S.profile.sugarMem||{})[f.n]; sug=m?{u:m.u,n:m.n}:{u:'',n:1};}
  $('#pickWhen').textContent=whenLabel(S.meal);
  updatePreview(); renderSugar(); syncSheet();
}
function isFav(k){return (S.profile.favs||[]).indexOf(k)>=0;}
function renderStar(){
  const b=$('#pickStar'); if(!pick) return;
  const on=isFav(pick.favKey);
  b.setAttribute('aria-pressed',String(on)); b.innerHTML=on?'&#9733;':'&#9734;';
  b.setAttribute('aria-label',on?'Togli dai preferiti':'Aggiungi ai preferiti');
}
function toggleFav(){
  if(!pick) return;
  const fv=S.profile.favs||(S.profile.favs=[]), i=fv.indexOf(pick.favKey);
  if(i>=0) fv.splice(i,1); else fv.push(pick.favKey);
  queueSave('profile'); renderStar(); renderResults();
}
function favFoods(){
  return (S.profile.favs||[]).map(k=>k.indexOf('f:')===0?{m:foodById(k.slice(2))}:{c:COMMON.find(f=>f.n===k.slice(2))}).filter(o=>o.m||o.c);
}
/* ripeti un pasto passato */
function dayKcalLabel(date){
  const diff=daysBetween(TODAY,date);
  return diff===0?'Oggi':diff===-1?'Ieri':parse(date).toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});
}
function openRep(){
  const dates=Object.keys(S.days).filter(k=>S.days[k].entries&&S.days[k].entries.length).sort().reverse().slice(0,30);
  const el=$('#repDay');
  if(!dates.length){toast('Non hai ancora pasti registrati da ripetere');return;}
  el.innerHTML=dates.map(k=>'<option value="'+k+'">'+esc(dayKcalLabel(k))+'</option>').join('');
  const y=addDays(TODAY,-1); if(dates.indexOf(y)>=0) el.value=y;
  $('#repSheet').hidden=false; renderRep(); syncSheet();
}
function closeRep(){$('#repSheet').hidden=true;syncSheet();}
function renderRep(){
  $('#repWhen').textContent=whenLabel(S.meal);
  const d=S.days[$('#repDay').value]; if(!d){$('#repList').innerHTML='';return;}
  $('#repList').innerHTML=MEALS.map(m=>{
    const es=d.entries.filter(e=>e.meal===m[0]); if(!es.length) return '';
    const k=es.reduce((a,e)=>a+e.kcal,0);
    return '<button type="button" class="rep-row" data-rep="'+m[0]+'"><b>'+m[1]+' · '+fmt(k)+' kcal</b><small>'+esc(es.map(e=>e.name).join(', '))+'</small></button>';
  }).join('')||'<p class="muted">Nessun pasto in questo giorno.</p>';
}
function repeatMeal(meal){
  const src=S.days[$('#repDay').value]; if(!src) return;
  const es=src.entries.filter(e=>e.meal===meal); if(!es.length) return;
  const d=editDay(S.date);
  es.forEach(e=>d.entries.push(Object.assign(clone(e),{id:uid(),meal:S.meal})));
  queueSave('d-'+S.date); renderNumbers(); renderMeals();
  closeRep();
  toast(es.length===1?'Aggiunto a '+MEALS.find(x=>x[0]===S.meal)[1]:es.length+' alimenti aggiunti a '+MEALS.find(x=>x[0]===S.meal)[1]);
}
function closePick(){pick=null;cmn=null;$('#foodPick').hidden=true;$('#varBox').hidden=true;syncSheet();}
function whenLabel(meal){
  const m=MEALS.find(x=>x[0]===meal), diff=daysBetween(TODAY,S.date);
  const day=diff===0?'oggi':diff===-1?'ieri':diff===1?'domani':parse(S.date).toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});
  return 'Si aggiunge a '+(m?m[1]:'')+' · '+day;
}
function syncSheet(){
  const open=!$('#foodPick').hidden||!$('#dishPick').hidden||!$('#newFood').hidden||!$('#ingPick').hidden||!$('#repSheet').hidden;
  $('#sheetBack').hidden=!open; document.body.classList.toggle('has-sheet',open);
}
let toastTimer=null;
function toast(text,ms){
  const t=$('#toast'); t.textContent=text; t.hidden=false;
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>{t.hidden=true;},ms||2200);
}
let msgTimer=null;
function flash(id,text,ms){
  const el=$(id); el.textContent=text;
  clearTimeout(msgTimer); msgTimer=setTimeout(()=>{el.textContent='';},ms||2500);
}
function goalsNow(){
  const d=getDay(TODAY), c=calc(S.profile,d), t=totals(d);
  return {ok:dayState(TODAY)==='ok',prot:t.p>0&&t.p>=c.prot,water:waterTotal(d)>0&&waterTotal(d)>=waterGoal(S.profile,d)};
}
const CEL={it:{ok:'Giornata centrata!',prot:'Proteine raggiunte!',water:'Obiettivo acqua raggiunto!'},es:{ok:'¡Día en su punto!',prot:'¡Proteínas alcanzadas!',water:'¡Objetivo de agua logrado!'}};
function celebrateCheck(s0){
  if(S.date!==TODAY) return;
  const s1=goalsNow();
  if(ui.cel.d!==TODAY) ui.cel={d:TODAY,ok:false,prot:false,water:false};
  let hit=null;
  ['ok','prot','water'].forEach(g=>{ if(!s0[g]&&s1[g]&&!ui.cel[g]){ui.cel[g]=true; if(!hit) hit=g;} });
  s1.ok&&(ui.cel.ok=true); 
  if(!hit){saveUi();return;}
  saveUi(); celebrate(CEL[ui.qlang==='es'?'es':'it'][hit]);
}
function celebrate(msg){
  const el=document.createElement('div'); el.className='cele'; el.setAttribute('role','status');
  el.innerHTML='<span>'+esc(msg)+'</span>';
  if(!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
    const cols=['--accent','--p','--c','--f','--ok'];
    for(let i=0;i<22;i++){const p=document.createElement('i');p.style.left=(5+Math.random()*90)+'%';p.style.background='var('+cols[i%cols.length]+')';p.style.animationDelay=(Math.random()*0.35)+'s';p.style.setProperty('--dx',(Math.random()*80-40)+'px');el.appendChild(p);}
  }
  document.body.appendChild(el);
  setTimeout(()=>{el.remove();},2600);
}
function addEntry(e){
  const s0=goalsNow();
  const d=editDay(S.date);
  d.entries.push(Object.assign({id:uid()},e));
  queueSave('d-'+S.date);
  renderNumbers(); renderMeals();
  flash('#addMsg','Aggiunto a '+MEALS.find(m=>m[0]===e.meal)[1]+'.');
  celebrateCheck(s0);
}

/* ---------- rendering: Obiettivi ---------- */
function syncProfileForm(){
  const p=S.profile;
  $$('[data-p]').forEach(el=>{el.value=p[el.dataset.p];});
  $$('[data-sex]').forEach(b=>b.setAttribute('aria-pressed',String(p.sex===b.dataset.sex)));
  $$('[data-pk]').forEach(b=>b.setAttribute('aria-pressed',String(String(p[b.dataset.pk])===b.dataset.pv)));
}
function renderWaterTable(){
  const p=S.profile;
  const base={swimMin:p.swimMin,swimInt:p.swimInt,gymMin:p.gymMin,gymInt:p.gymInt};
  const rows=ACTS.map(a=>{const ml=waterGoal(p,base,a[0]);
    return '<tr><th scope="row">'+a[1]+'</th><td class="k">'+fmtL(ml)+'</td><td>'+Math.round(ml/(p.glassMl||200))+'</td></tr>';}).join('');
  $('#waterTable').innerHTML='<table class="tbl"><thead><tr><th>Giornata</th><th>Acqua</th><th>Bicchieri</th></tr></thead><tbody>'+rows+'</tbody></table>';
}

/* ---------- rendering: Peso ---------- */
function getTrend(){
  const list=S.weights;
  if(list.length<2) return null;
  const last=list[list.length-1].d;
  const win=list.filter(e=>daysBetween(e.d,last)<=21);
  if(win.length<2) return null;
  const first=win[0].d;
  const span=daysBetween(first,last);
  if(span<6) return null;
  const xs=win.map(e=>daysBetween(first,e.d)), ys=win.map(e=>e.kg);
  const mx=xs.reduce((a,b)=>a+b,0)/xs.length, my=ys.reduce((a,b)=>a+b,0)/ys.length;
  let num=0,den=0;
  xs.forEach((x,i)=>{num+=(x-mx)*(ys[i]-my);den+=(x-mx)*(x-mx);});
  const slope=den?num/den:0;
  return {kgWeek:slope*7,pct:slope*7/my*100,span};
}
function adviceFor(tr){
  if(!tr) return {tone:'info',text:'Servono pesate distribuite su almeno una settimana per capire la tendenza.'};
  if(tr.pct<0) return {tone:'warn',text:'Il peso scende. Per costruire muscolo servono più calorie. Prova ad aggiungere circa 150-200 kcal al giorno (surplus più alto) e controlla di mangiare tutto il piano nei giorni di sport.'};
  if(tr.pct<0.15) return {tone:'warn',text:'Il peso è quasi fermo. Aggiungi circa 150 kcal al giorno e riguarda tra una settimana.'};
  if(tr.pct<=0.5) return {tone:'ok',text:'Ritmo giusto. A questa velocità è più probabile che tu stia prendendo muscolo che grasso.'};
  return {tone:'warn',text:'Il peso sale troppo in fretta. Una parte sarà grasso, pancia compresa. Togli circa 150-200 kcal al giorno (surplus più basso).'};
}
function chartSVG(list){
  const pts=list.slice(-30).map(e=>({t:parse(e.d).getTime(),kg:e.kg,d:e.d}));
  if(pts.length<2) return '';
  const W=320,H=150,L=40,R=12,T=22,B=24;
  const t0=pts[0].t,t1=pts[pts.length-1].t;
  let lo=Math.min.apply(null,pts.map(p=>p.kg)), hi=Math.max.apply(null,pts.map(p=>p.kg));
  lo=Math.floor((lo-0.3)*2)/2; hi=Math.ceil((hi+0.3)*2)/2;
  if(hi-lo<1) hi=lo+1;
  const x=t=>L+(t1===t0?0.5:(t-t0)/(t1-t0))*(W-L-R);
  const y=v=>T+(1-(v-lo)/(hi-lo))*(H-T-B);
  const ticks=[lo,(lo+hi)/2,hi];
  let g='';
  ticks.forEach(v=>{g+='<line class="grid-line" x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v).toFixed(1)+'" y2="'+y(v).toFixed(1)+'"/><text class="axis" x="'+(L-6)+'" y="'+(y(v)+4).toFixed(1)+'" text-anchor="end">'+f1(v)+'</text>';});
  const path=pts.map((p,i)=>(i?'L':'M')+x(p.t).toFixed(1)+' '+y(p.kg).toFixed(1)).join(' ');
  const area=path+' L'+x(t1).toFixed(1)+' '+y(lo).toFixed(1)+' L'+x(t0).toFixed(1)+' '+y(lo).toFixed(1)+' Z';
  const dots=pts.slice(0,-1).map(p=>'<circle class="pt" cx="'+x(p.t).toFixed(1)+'" cy="'+y(p.kg).toFixed(1)+'" r="3"/>').join('');
  const lp=pts[pts.length-1];
  const sd=s=>parse(s).toLocaleDateString('it-IT',{day:'numeric',month:'short'});
  return '<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Andamento del peso">'+g+
    '<path class="area" d="'+area+'"/><path class="line" d="'+path+'"/>'+dots+
    '<circle class="pt-end" cx="'+x(lp.t).toFixed(1)+'" cy="'+y(lp.kg).toFixed(1)+'" r="4.5"/>'+
    '<text class="val" x="'+x(lp.t).toFixed(1)+'" y="'+(y(lp.kg)-10).toFixed(1)+'" text-anchor="end">'+f1(lp.kg)+'</text>'+
    '<text class="axis" x="'+L+'" y="'+(H-6)+'" text-anchor="start">'+sd(pts[0].d)+'</text>'+
    '<text class="axis" x="'+(W-R)+'" y="'+(H-6)+'" text-anchor="end">'+sd(lp.d)+'</text></svg>';
}
function renderWeight(){
  const list=S.weights, tc=$('#trendCard'), wl=$('#weightList');
  if(!list.length){
    tc.innerHTML='<h2 class="h">Tendenza</h2><p class="muted">Registra il peso almeno una volta a settimana. Dopo una settimana di pesate ti dico se le calorie vanno bene per crescere senza mettere pancia.</p>';
    wl.innerHTML='';
    return;
  }
  const last=list[list.length-1], tr=getTrend(), ad=adviceFor(tr);
  let top='<div><div class="eyebrow">Ultimo peso</div><div class="big">'+f1(last.kg)+'<small>kg</small></div></div>';
  if(tr) top+='<div><div class="eyebrow">Tendenza</div><div class="big">'+(tr.kgWeek>=0?'+':'')+f1(r1(tr.kgWeek))+'<small>kg/sett. ('+(tr.pct>=0?'+':'')+f1(r1(tr.pct))+'%)</small></div></div>';
  tc.innerHTML='<h2 class="h">Tendenza</h2><div class="trend-top">'+top+'</div>'+
    '<div class="tone" data-tone="'+ad.tone+'">'+esc(ad.text)+'</div>'+chartSVG(list);
  const rows=list.slice().reverse().slice(0,12).map(e=>'<li class="row"><div class="row-main"><span class="row-name">'+f1(e.kg)+' kg</span><span class="row-sub">'+
    parse(e.d).toLocaleDateString('it-IT',{day:'numeric',month:'short',year:'numeric'})+'</span></div><span></span>'+
    '<button type="button" class="x" data-wdel="'+e.d+'" aria-label="Elimina la pesata">&times;</button></li>').join('');
  wl.innerHTML='<h2 class="h">Ultime pesate</h2><ul class="list">'+rows+'</ul>';
}

/* ---------- navigation ---------- */
function showSub(tab,name){
  S.sub[tab]=name;
  $$('#tab-'+tab+' [data-sec]').forEach(el=>{el.hidden=el.dataset.sec!==name;});
  $$('#tab-'+tab+' .subnav [data-sub]').forEach(b=>{
    b.setAttribute('aria-pressed',String(b.dataset.sub===name));
  });
  if(tab==='oggi') $('#miniNumbers').hidden=(name==='riepilogo');
  window.scrollTo(0,0);
}
let prevTab='oggi';
function showTab(name){
  if(name==='obiettivi'){const cur=['oggi','peso'].find(t=>!$('#tab-'+t).hidden);if(cur) prevTab=cur;}
  ['oggi','obiettivi','peso'].forEach(t=>{$('#tab-'+t).hidden=(t!==name);});
  $$('nav.tabs [data-tab]').forEach(b=>{if(b.dataset.tab===name) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current');});
  if(name==='obiettivi'){syncProfileForm();renderWaterTable();themeSel=themeApplied;renderThemes();}
  if(name==='peso'){renderWeight();}
  showSub(name,S.sub[name]);
}
function renderAll(){
  renderHeader(); renderDayCard(); renderNumbers(); renderMeals(); renderMealChips();
  renderResults(); renderCommon(); renderDishes(); renderWaterForm(); syncProfileForm(); renderWaterTable(); renderWeight(); renderSugarSettings(); renderQuoteSettings(); renderQuote();
}
function onProfileChanged(){
  S.profile.touched=true;
  queueSave('profile');
  renderHeader(); renderDayCard(); renderNumbers(); renderWaterTable();
}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('button');
  if(!t) return;
  if(t.dataset.back!==undefined){showTab(prevTab);return;}
  if(t.dataset.tab){showTab(t.dataset.tab);return;}
  if(t.dataset.goto){showTab(t.dataset.goto);showSub(t.dataset.goto,'dati');return;}
  if(t.dataset.sub){const sec=t.closest('section');if(sec) showSub(sec.id.replace('tab-',''),t.dataset.sub);return;}
  if(t.dataset.subGo){showSub('oggi',t.dataset.subGo);return;}
  if(t.dataset.wk){let nd=addDays(S.date,+t.dataset.wk); if(nd>TODAY) nd=TODAY; S.date=nd;S.dishFor=null;renderHeader();renderDayCard();renderNumbers();renderMeals();return;}
  if(t.dataset.nav){S.date=addDays(S.date,+t.dataset.nav);S.dishFor=null;renderHeader();renderDayCard();renderNumbers();renderMeals();return;}
  if(t.dataset.act){setDayAct(S.date,t.dataset.act);renderDayCard();renderNumbers();renderWaterTable();return;}
  if(t.dataset.fset){const d=editDay(S.date),v=t.dataset.fv;d[t.dataset.fset]=/^\d+$/.test(v)?+v:v;queueSave('d-'+S.date);renderDayCard();renderNumbers();return;}
  if(t.dataset.pk){const v=t.dataset.pv;S.profile[t.dataset.pk]=/^[\d.]+$/.test(v)?parseFloat(v):v;syncProfileForm();onProfileChanged();return;}
  if(t.dataset.themePick){themeSel=t.dataset.themePick;renderThemes();return;}
  if(t.dataset.themeApply!==undefined){if(themeSel!==themeApplied){setTheme(themeSel);toast('Tema applicato');}return;}
  if(t.dataset.themeReset!==undefined){setTheme('auto');toast('Tema originale ripristinato');return;}
  if(t.dataset.ing){addIngredient(t.dataset.ing);return;}
  if(t.dataset.dmode!==undefined){const n=+t.dataset.dmode;S.dishX[n]=!S.dishX[n];renderDishItems();return;}
  if(t.dataset.toggle){ui[t.dataset.toggle]=!ui[t.dataset.toggle];saveUi();if(t.dataset.toggle==='vit'||t.dataset.toggle==='streak'||t.dataset.toggle==='week'){renderNumbers();return;}renderResults();syncToggles();return;}
  if(t.dataset.vcut!==undefined){if(cmn){cmn.cut=t.dataset.vcut;renderVariants();pickCommon(true);}return;}
  if(t.dataset.vhow!==undefined){if(cmn){cmn.how=t.dataset.vhow;renderVariants();pickCommon(true);}return;}
  if(t.dataset.adj){
    const inp=$('#'+t.dataset.adj); if(!inp) return;
    const stp=parseFloat(inp.step)||1, d=t.dataset.d==='s'?stp:t.dataset.d==='-s'?-stp:parseFloat(t.dataset.d);
    const cur=parseNum(inp.value)||0, min=parseFloat(inp.min)||0;
    inp.value=String(Math.max(min||0.25,Math.round((cur+d)*100)/100));
    inp.dispatchEvent(new Event('input',{bubbles:true}));
    return;
  }
  if(t.dataset.rep!==undefined){repeatMeal(t.dataset.rep);return;}
  if(t.dataset.su!==undefined){sug.u=t.dataset.su;renderSugar();return;}
  if(t.dataset.sn!==undefined){sug.n=parseFloat(t.dataset.sn);renderSugar();return;}
  if(t.dataset.wunit){S.wUnit=t.dataset.wunit;$('#wq').value=WUNITS[S.wUnit].def;renderWaterForm();return;}
  if(t.dataset.wquick){$('#wq').value=t.dataset.wquick;updateWaterPreview();return;}
  if(t.dataset.wtdel){const d=editDay(S.date);d.water=(d.water||[]).filter(x=>x.id!==t.dataset.wtdel);queueSave('d-'+S.date);renderNumbers();return;}
  if(t.dataset.dish){openDish(t.dataset.dish);return;}
  if(t.dataset.ditem!==undefined){toggleDishItem(+t.dataset.ditem);return;}
  if(t.dataset.dsave){S.dishFor=t.dataset.dsave;renderMeals();return;}
  if(t.dataset.dsaveCancel!==undefined){S.dishFor=null;renderMeals();return;}
  if(t.dataset.dsaveOk){doSaveDish(t.dataset.dsaveOk);return;}
  if(t.dataset.meal){S.meal=t.dataset.meal;renderMealChips();renderDishes();return;}
  if(t.dataset.dm){const d=dishById(S.dishSel); if(d){d.m=t.dataset.dm; renderDishMeal(); if(S.dishSel!=='__new'){queueSave('dishes'); renderDishes();}} return;}
  if(t.dataset.lf!==undefined){S.listFilter=t.dataset.lf;renderResults();return;}
  if(t.dataset.xdel!==undefined){t.closest('.xrow').remove();return;}
  if(t.dataset.ccat!==undefined){S.cat=S.cat===t.dataset.ccat?'':t.dataset.ccat;renderCommon();return;}
  if(t.dataset.cfood!==undefined){openCommon(t.dataset.cfood);return;}
  if(t.dataset.newname!==undefined){resetForm();$('#cName').value=t.dataset.newname;openNew();setTimeout(()=>$('#cK').focus(),50);return;}
  if(t.dataset.food!==undefined){const f=foodById(t.dataset.food);if(f) openPick(f);return;}
  if(t.dataset.fdel){
    S.foods=S.foods.filter(x=>x.id!==t.dataset.fdel);
    if(pick&&pick.id===t.dataset.fdel) closePick();
    queueSave('foods');renderResults();return;
  }
  if(t.dataset.del){const d=editDay(S.date);d.entries=d.entries.filter(x=>x.id!==t.dataset.del);queueSave('d-'+S.date);renderNumbers();renderMeals();return;}
  if(t.dataset.sex){S.profile.sex=t.dataset.sex;syncProfileForm();onProfileChanged();return;}
  if(t.dataset.wdel){
    S.weights=S.weights.filter(x=>x.d!==t.dataset.wdel);
    queueSave('weights');renderWeight();return;
  }
});
$('#dayCard').addEventListener('input',e=>{
  const el=e.target, f=el.dataset.f;
  if(!f) return;
  if(el.tagName==='SELECT'){editDay(S.date)[f]=el.value;}
  else{
    const v=parseFloat(el.value);
    if(!(v>=5&&v<=300)){el.setAttribute('aria-invalid','true');return;}
    el.setAttribute('aria-invalid','false');
    editDay(S.date)[f]=v;
  }
  queueSave('d-'+S.date);
  renderNumbers();
});
$('#profileForm').addEventListener('input',handleProfileInput);
$('#waterSet').addEventListener('input',handleProfileInput);
function handleProfileInput(e){
  const el=e.target, k=el.dataset.p;
  if(!k) return;
  if(el.dataset.type==='str'){S.profile[k]=el.value;onProfileChanged();return;}
  const v=parseFloat(String(el.value).replace(',','.'));
  let ok=isFinite(v);
  if(ok&&el.tagName==='INPUT') ok=v>=+el.min&&v<=+el.max;
  el.setAttribute('aria-invalid',ok?'false':'true');
  if(!ok) return;
  S.profile[k]=v;
  if(k==='glassMl'||k==='bottleMl'){queueSave('profile');renderWaterTable();renderWaterForm();return;}
  onProfileChanged();
}
$('#foodSearch').addEventListener('input',()=>{renderResults();renderCommon();});
$('#pickG').addEventListener('input',updatePreview);
$('#pickN').addEventListener('input',updatePreview);
$('#pickCancel').addEventListener('click',closePick);
$('#pickStar').addEventListener('click',toggleFav);
$('#repBtn').addEventListener('click',openRep);
$('#repClose').addEventListener('click',closeRep);
$('#repDay').addEventListener('change',renderRep);
$('#pickAdd').addEventListener('click',()=>{
  const g=pickTotal();
  if(!pick||!(g>0)){$('#pickG').setAttribute('aria-invalid','true');return;}
  $('#pickG').setAttribute('aria-invalid','false');
  const k=g/100, p=pick, meal=S.meal, sugarOn=sugarOK(p), gr=sugarOn?sugarGrams():0, su=sug.u, sn=sug.n;
  const main={meal:meal,name:p.n,g:r1(g),un:p.un||'g',kcal:r1(p.k*k),p:r1(p.p*k),c:r1(p.c*k),f:r1(p.f*k),x:scaleExtras(p,k)};
  p.u=Date.now();
  const added=p.n, label=MEALS.find(x=>x[0]===meal)[1];
  closePick();                       /* prima chiudo la finestra: il tocco risponde subito */
  toast(added+' aggiunto a '+label);
  $('#foodSearch').value='';
  setTimeout(()=>{                   /* poi faccio il lavoro pesante (calcoli, salvataggio, ridisegno) */
    addEntry(main);
    if(sugarOn){
      const sg=S.profile.sugar, mem=S.profile.sugarMem||(S.profile.sugarMem={});
      if(gr>0){
        const q=gr/100;
        addEntry({meal:meal,name:sg.n,g:r1(gr),un:'g',kcal:r1(sg.k*q),p:r1(sg.p*q),c:r1(sg.c*q),f:r1(sg.f*q),x:[]});
        mem[p.n]={u:su,n:sn};
      } else delete mem[p.n];
      queueSave('profile');
    }
    queueSave('foods');
    renderResults(); renderCommon();
  },30);
});
function addExtraRow(n,v,u){
  const row=document.createElement('div');
  row.className='xrow';
  row.innerHTML='<input type="text" list="dlNutrients" data-xn maxlength="40" placeholder="Es. Vitamina C" aria-label="Nome del valore">'+
    '<input type="number" inputmode="decimal" min="0" step="any" data-xv placeholder="0" aria-label="Quantità ogni 100 g">'+
    '<select data-xu aria-label="Unità">'+['g','mg','µg'].map(x=>'<option>'+x+'</option>').join('')+'</select>'+
    '<button type="button" class="x" data-xdel aria-label="Togli riga">&times;</button>';
  row.querySelector('[data-xn]').value=n||'';
  row.querySelector('[data-xv]').value=(v===undefined||v===null)?'':v;
  row.querySelector('[data-xu]').value=u||'mg';
  $('#cExtra').appendChild(row);
  return row;
}
function unitLabels(un){
  $('#cRefLabel').textContent='Valori riferiti a ('+un+')';
}
$('#cUn').addEventListener('change',()=>unitLabels($('#cUn').value));
function openNew(){$('#newFood').hidden=false;syncSheet();}
function closeNew(){$('#newFood').hidden=true;if(S.editId) resetForm();syncSheet();}
function resetForm(){
  S.editId=null;
  $('#cUn').value='g'; unitLabels('g');
  ['#cName','#cList','#cG','#cRef','#cK','#cP','#cC','#cF','#cFib','#cSug','#cSat','#cSalt'].forEach(id=>{$(id).value='';});
  $('#cExtra').innerHTML='';
  $('#newFoodTitle').textContent='Nuovo alimento';
  $('#cAdd').textContent='Salva nei miei alimenti';
  $('#cCancelEdit').hidden=true;
  $('#cMore').open=false;
}
function startEdit(food){
  resetForm();
  S.editId=food.id;
  openNew();
  $('#newFoodTitle').textContent='Modifica alimento';
  $('#cAdd').textContent='Salva modifiche';
  $('#cCancelEdit').hidden=false;
  $('#cUn').value=food.un||'g'; unitLabels(food.un||'g');
  $('#cName').value=food.n; $('#cList').value=food.list||''; $('#cG').value=food.g||'';
  $('#cK').value=food.k; $('#cP').value=food.p; $('#cC').value=food.c; $('#cF').value=food.f;
  if((food.x&&food.x.length)||food.list) $('#cMore').open=true;
  (food.x||[]).forEach(e=>{
    const fx=FIXED_X.find(a=>norm(a[0])===norm(e.n)&&e.u==='g');
    if(fx) $(fx[1]).value=e.v; else addExtraRow(e.n,e.v,e.u);
  });
}
function readExtras(){
  const map=new Map();
  const add=(n,v,u)=>{n=String(n||'').trim();if(n&&isFinite(v)&&v>0) map.set(norm(n)+'|'+u,{n:n,v:r3(v),u:u});};
  FIXED_X.forEach(a=>add(a[0],parseNum($(a[1]).value),'g'));
  $$('#cExtra .xrow').forEach(r=>add(r.querySelector('[data-xn]').value,parseNum(r.querySelector('[data-xv]').value),r.querySelector('[data-xu]').value));
  return Array.from(map.values());
}
$('#cAddRow').addEventListener('click',()=>{const r=addExtraRow('','','mg');r.querySelector('[data-xn]').focus();});
$('#cCancelEdit').addEventListener('click',()=>{resetForm();closeNew();});
$('#newFoodBtn').addEventListener('click',()=>{resetForm();openNew();});
$('#newFoodClose').addEventListener('click',closeNew);
$('#pickEdit').addEventListener('click',()=>{if(pick){const f=pick;closePick();startEdit(f);}});
$('#cExtra').addEventListener('change',e=>{
  const el=e.target;
  if(el.matches('[data-xn]')){const u=DEFAULT_U[norm(el.value.trim())];if(u) el.closest('.xrow').querySelector('[data-xu]').value=u;}
});
$('#cAdd').addEventListener('click',()=>{
  const num=id=>{const v=parseNum($(id).value);return v>=0?v:0;};
  const name=$('#cName').value.trim();
  const p=num('#cP')*(100/(num('#cRef')||100)),c=num('#cC')*(100/(num('#cRef')||100)),f=num('#cF')*(100/(num('#cRef')||100));
  let k=num('#cK');
  const kGiven=k>0;
  const ref=num('#cRef')||100, fac=100/ref;
  if(!name){toast('Scrivi il nome dell\'alimento.');return;}
  if(!kGiven) k=4*p+4*c+9*f;
  k*=fac;
  if(!(k>0)){toast('Inserisci almeno le calorie o i macro.');return;}
  const key=norm(name);
  let food=S.editId?foodById(S.editId):S.foods.find(x=>norm(x.n)===key);
  const clash=S.foods.find(x=>norm(x.n)===key&&(!food||x.id!==food.id));
  if(clash){toast('Esiste già un alimento con questo nome.');return;}
  if(!food){food={id:uid()};S.foods.push(food);}
  const est=4*p+4*c+9*f;
  const warn=kGiven&&Math.abs(k-est)>Math.max(30,0.2*k)?' Controlla i valori: le calorie non tornano con proteine, carboidrati e grassi (sarebbero circa '+fmt(est)+').':'';
  Object.assign(food,{n:name,un:$('#cUn').value==='ml'?'ml':'g',list:canonList($('#cList').value),k:r1(k),p:r1(p),c:r1(c),f:r1(f),g:num('#cG')||ref,u:Date.now(),x:readExtras().map(e=>({n:e.n,v:r3(e.v*fac),u:e.u}))});
  queueSave('foods');
  resetForm(); closeNew();
  S.listFilter='';
  $('#foodSearch').value='';
  renderResults();renderCommon();
  openPick(food);
  toast('Salvato nei tuoi alimenti.'+warn,warn?9000:2500);
});
$('#weightForm').addEventListener('submit',e=>{
  e.preventDefault();
  const kg=parseFloat($('#wKg').value);
  const d=$('#wDate').value||TODAY;
  if(!(kg>=30&&kg<=250)){flash('#wMsg','Inserisci un peso tra 30 e 250 kg.');return;}
  const entry={d:d,kg:r1(kg)};
  S.weights=S.weights.filter(x=>x.d!==d);
  S.weights.push(entry);
  S.weights.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
  queueSave('weights');
  const latest=S.weights[S.weights.length-1];
  if(latest.d===d){S.profile.weight=entry.kg;S.profile.touched=true;queueSave('profile');renderHeader();renderDayCard();renderNumbers();renderWaterTable();}
  renderWeight();
  $('#wKg').value='';
  showSub('peso','andamento');
});

/* ---------- acqua: registro di oggi ---------- */
const WUNITS={
  glass:{name:'Bicchiere',label:'Quanti bicchieri',step:0.5,def:1},
  bottle:{name:'Borraccia',label:'Quante borracce',step:0.25,def:1},
  eye:{name:"All'occhio",label:'Quanti ml, circa',step:10,def:200}
};
const WQUICK=[['Un sorso',50],['Qualche sorso',150],['Una bella bevuta',300],['Tanta',500]];
function wMl(kind){return kind==='glass'?S.profile.glassMl:kind==='bottle'?S.profile.bottleMl:1;}
function renderWaterForm(){
  const u=WUNITS[S.wUnit];
  $('#waterUnits').innerHTML=Object.keys(WUNITS).map(k=>'<button type="button" class="chip" data-wunit="'+k+'" aria-pressed="'+(S.wUnit===k)+'">'+WUNITS[k].name+'</button>').join('');
  $('#wqLabel').textContent=u.label;
  $('#wq').step=u.step;
  const qk=$('#wqQuick');
  qk.hidden=S.wUnit!=='eye';
  qk.innerHTML=WQUICK.map(q=>'<button type="button" class="chip" data-wquick="'+q[1]+'">'+q[0]+' · '+q[1]+' ml</button>').join('');
  updateWaterPreview();
}
function updateWaterPreview(){
  const q=parseNum($('#wq').value), el=$('#wqPreview');
  el.innerHTML=q>0?'<b>'+fmt(q*wMl(S.wUnit))+'</b> ml':'';
}
function renderWater(){
  const d=getDay(S.date), goal=waterGoal(S.profile,d), tot=waterTotal(d), left=goal-tot;
  const actLabel=ACTS.find(a=>a[0]===d.act)[1];
  const pct=goal?Math.min(100,tot/goal*100):0;
  $('#waterHero').innerHTML=
    '<div class="hero-label">Acqua di oggi <span class="pill">'+actLabel+'</span></div>'+
    '<div class="hero-num">'+nfL.format(tot/1000)+'<small>L su '+nfL.format(goal/1000)+'</small></div>'+
    '<div class="kcalrow"><span>consigliata <b>'+fmtL(goal)+'</b></span><span>'+(left>0?'ne mancano <b>'+fmtL(left)+'</b>':'obiettivo raggiunto')+'</span></div>'+
    '<div class="bar lane" style="--bar:var('+(left>0?'--accent':'--ok')+')"><i style="width:'+pct+'%"></i></div>';
  const list=(d.water||[]);
  $('#waterList').innerHTML=list.length?'<div class="eyebrow sec">Oggi</div><ul class="list">'+list.slice().reverse().map(w=>{
    const name=w.kind==='glass'?'Bicchiere × '+nfk.format(w.qty):w.kind==='bottle'?'Borraccia × '+nfk.format(w.qty):"All'occhio";
    return '<li class="row"><div class="row-main"><span class="row-name">'+name+'</span></div><span class="row-kcal">'+fmt(w.ml)+'<small> ml</small></span>'+
      '<button type="button" class="x" data-wtdel="'+esc(w.id)+'" aria-label="Togli questa bevuta">&times;</button></li>';
  }).join('')+'</ul>':'';
  updateWaterPreview();
}
function addWater(){
  const q=parseNum($('#wq').value), ml=Math.round(q*wMl(S.wUnit));
  if(!(q>0)||!(ml>0)||ml>5000){$('#wq').setAttribute('aria-invalid','true');return;}
  $('#wq').setAttribute('aria-invalid','false');
  const s0=goalsNow();
  const day=editDay(S.date);
  day.water=day.water||[];
  day.water.push({id:uid(),ml:ml,kind:S.wUnit,qty:q});
  queueSave('d-'+S.date);
  $('#wq').value=WUNITS[S.wUnit].def;
  renderNumbers();
  flash('#waterMsg','Aggiunti '+fmt(ml)+' ml.');
  celebrateCheck(s0);
}
$('#wAdd').addEventListener('click',addWater);
$('#wq').addEventListener('input',updateWaterPreview);
$('#wq').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();addWater();}});

/* ---------- attivita' del giorno ---------- */
/* Cambiare l'attivita' di un giorno vale solo per quel giorno. Ogni giorno nuovo parte da "Riposo". */
function setDayAct(date,act){
  const d=editDay(date);
  d.act=act;
  queueSave('d-'+date);
}

/* ---------- piatti salvati ---------- */
function dishById(id){return id==='__new'?S.draft:(S.dishes.find(d=>d.id===id)||null);}
function renderDishes(){
  const el=$('#dishList');
  if(S.dishSel&&!dishById(S.dishSel)) closeDish();
  if(!S.dishes.length){
    el.innerHTML='<p class="muted">Nessun piatto salvato. Premi "Crea piatto", oppure in Pasti oggi usa "Salva come piatto" sotto un pasto che mangi spesso.</p>';
    return;
  }
  const list=S.dishes.filter(d=>(d.m||'pranzo')===S.meal).sort((a,b)=>a.n.localeCompare(b.n,'it'));
  if(!list.length){el.innerHTML='<p class="muted">Nessun piatto per '+MEALS.find(x=>x[0]===S.meal)[1].toLowerCase()+'. Con "Crea piatto" scegli dove compare.</p>';return;}
  el.innerHTML='<ul class="list">'+list.map(d=>{
    const t=dishTotals(d);
    return '<li class="resrow"><button type="button" class="res" data-dish="'+esc(d.id)+'"><span class="res-name">'+esc(d.n)+'</span><span class="res-sub">'+pl(d.items.length,'alimento','alimenti')+' · P '+f1(t.p)+' · C '+f1(t.c)+' · G '+f1(t.f)+'</span><span class="res-kcal">'+fmt(t.kcal)+'<small> kcal</small></span></button></li>';
  }).join('')+'</ul>';
}
function r2d(v){return String(Math.round(v*100)/100);}
function scaleItem(i,f){return {name:i.name,g:r1(i.g*f),un:i.un,kcal:r1(i.kcal*f),p:r1(i.p*f),c:r1(i.c*f),f:r1(i.f*f),x:scaleX(i.x,f)};}
function dishFactors(){
  const d=dishById(S.dishSel); if(!d) return [];
  return d.items.map((i,n)=>S.dishOff.has(n)?0:(i.g>0?(S.dishQ[n]>0?S.dishQ[n]/i.g:0):(parseNum($('#dishMult').value)||0)));
}
function renderDishMeal(){
  const d=dishById(S.dishSel); if(!d) return;
  $('#dishMeal').innerHTML=MEALS.map(m=>'<button type="button" class="chip" data-dm="'+m[0]+'" aria-pressed="'+((d.m||'pranzo')===m[0])+'">'+m[1]+'</button>').join('');
}
function openDish(id){
  const d=dishById(id); if(!d) return;
  S.dishSel=id; S.dishConfirm=false; S.dishOff=new Set(); S.dishQ=d.items.map(i=>i.g||0); S.dishX=d.items.map(()=>false);
  $('#dishPick').hidden=false;
  $('#dishName').value=d.n;
  $('#dishMult').value='1';
  $('#dishDel').textContent='Elimina piatto';
  const nw=id==='__new';
  $('#dishAdd').hidden=nw; $('#dishDel').hidden=nw;
  $('#dishSaveQ').textContent=nw?'Salva piatto':'Salva queste quantità nel piatto';
  $('#dishWhen').textContent=nw?'Nuovo piatto: aggiungi gli ingredienti e salva.':whenLabel(S.meal);
  renderDishMeal(); renderDishItems(); updateDishPreview(); syncSheet();
}
function closeDish(){
  if(S.dishSel==='__new'){if(S.draft&&S.draft.items.length) toast('Piatto non salvato.');S.draft=null;}
  S.dishSel=null;S.dishConfirm=false;$('#dishPick').hidden=true;closeIng();syncSheet();
}
/* ---- ingredienti: i miei alimenti + alimenti comuni ---- */
let COMMON_FLAT=null;
function commonFlat(){
  if(!COMMON_FLAT) COMMON_FLAT=COMMON.reduce((a,f)=>a.concat(f.v.map(v=>({f:f,v:v,label:[f.n,v.cut,v.how].filter(Boolean).join(', ')}))),[]);
  return COMMON_FLAT;
}
function renderIng(){
  const q=norm($('#ingQ').value.trim()), words=q?q.split(/\s+/):[];
  const hit=n=>words.every(w=>norm(n).indexOf(w)>=0);
  const mine=S.foods.filter(f=>!q||hit(f.n)).sort((a,b)=>(isFav('f:'+b.id)-isFav('f:'+a.id))||(b.u||0)-(a.u||0)||a.n.localeCompare(b.n,'it')).slice(0,q?10:8);
  const com=q?commonFlat().map((x,i)=>({x:x,i:i})).filter(o=>hit(o.x.label+' '+(o.x.f.al||''))).sort((a,b)=>isFav('c:'+b.x.f.n)-isFav('c:'+a.x.f.n)).slice(0,25):[];
  let html='';
  if(mine.length) html+='<div class="eyebrow">I miei alimenti</div><ul class="list">'+mine.map(f=>'<li class="resrow"><button type="button" class="res" data-ing="m:'+esc(f.id)+'"><span class="res-name">'+(isFav('f:'+f.id)?'<span class="fav-star">&#9733;</span>':'')+esc(f.n)+'</span><span class="res-sub">'+fmt(f.k)+' kcal ogni 100 '+(f.un==='ml'?'ml':'g')+'</span></button></li>').join('')+'</ul>';
  if(com.length) html+='<div class="eyebrow">Alimenti comuni</div><ul class="list">'+com.map(o=>'<li class="resrow"><button type="button" class="res" data-ing="c:'+o.i+'"><span class="res-name">'+(isFav('c:'+o.x.f.n)?'<span class="fav-star">&#9733;</span>':'')+esc(o.x.label)+'</span><span class="res-sub">'+fmt(o.x.v.k)+' kcal ogni 100 '+(o.x.f.un==='ml'?'ml':'g')+'</span></button></li>').join('')+'</ul>';
  if(!q) html+='<p class="muted">Scrivi il nome per cercare anche tra gli alimenti comuni.</p>';
  else if(!mine.length&&!com.length) html='<p class="muted">Nessun alimento trovato.</p>';
  $('#ingList').innerHTML=html;
}
function openIng(){$('#ingQ').value='';$('#ingPick').hidden=false;document.body.classList.add('ing-open');renderIng();syncSheet();}
function closeIng(){$('#ingPick').hidden=true;document.body.classList.remove('ing-open');syncSheet();}
/* Piatti predefiniti (una sola volta): modificabili e cancellabili come gli altri. [piatto, [[alimento, parte, cottura, grammi],...]] */
const SEED_DISHES=[
 ['Ensalada rusa',[['Riso bianco','','bollito',120],['Pollo','petto, senza pelle','bollito',100],['Barbabietola','','cotto',80],['Patata','','bollito',100],['Carote','','cotto',50],['Piselli','','bollito',40],['Maionese','classica','',15]]],
 ['Arroz chaufa',[['Riso bianco','','bollito',200],['Uovo','intero','in padella con olio',50],['Würstel','di suino','cotto',50],['Pollo','petto, senza pelle','in padella con olio',80],['Salsa di soia','','',15],['Cipollotto','','crudo',20]]],
 ['Lomo saltado',[['Manzo','controfiletto','alla piastra',120],['Patata','','fritto impanato',150],['Cipolla','','cotto',60],['Pomodori','','',80],['Salsa di soia','','',15],['Olio extravergine d\'oliva','','',10]]],
 ['Lomo saltado de atún',[['Tonno','fresco','alla piastra',120],['Patata','','fritto impanato',150],['Cipolla','','cotto',60],['Pomodori','','',80],['Salsa di soia','','',15],['Olio extravergine d\'oliva','','',10]]],
 ['Arroz con pollo',[['Riso bianco','','bollito',200],['Pollo','petto, senza pelle','in padella con olio',120],['Piselli','','bollito',40],['Carote','','cotto',40]]],
 ['Tallarines saltados',[['Pasta di semola','','bollito',200],['Manzo','controfiletto','alla piastra',100],['Cipolla','','cotto',50],['Pomodori','','',80],['Salsa di soia','','',15],['Olio extravergine d\'oliva','','',10]]],
 ['Pollo a la brasa con papas',[['Pollo','coscia, con pelle','al forno',200],['Patata','','fritto impanato',150],['Insalata','','',50]]],
 ['Causa de pollo',[['Patata','','bollito',200],['Pollo','petto, senza pelle','bollito',80],['Maionese','classica','',20],['Avocado','','',50]]]
 ,['Purè di patate',[['Patata','','bollito',250],['Latte','intero','',50],['Burro','','',10]],2]
 ,['Olluquito con carne',[['Olluco','','',250],['Manzo','controfiletto','alla piastra',100],['Cipolla','','cotto',40],['Olio extravergine d\'oliva','','',10]],2]
 ,['Estofado de pollo',[['Pollo','coscia, senza pelle','al forno',150],['Patata','','bollito',150],['Carote','','cotto',50],['Piselli','','bollito',40],['Cipolla','','cotto',50],['Pomodori','','',60],['Olio extravergine d\'oliva','','',10]],2]
 ,['Arroz a la jardinera',[['Riso bianco','','bollito',200],['Carote','','cotto',40],['Piselli','','bollito',40],['Mais dolce','','cotto',40],['Cipolla','','cotto',20],['Olio extravergine d\'oliva','','',8]],2]
 ,['Arroz a la cubana',[['Riso bianco','','bollito',200],['Uovo','intero','in padella con olio',100],['Platano (banana da cuocere)','','in padella con olio',100],['Pomodori','','',80],['Olio extravergine d\'oliva','','',5]],2]
 ,['Bistec a lo pobre',[['Manzo','controfiletto','alla piastra',150],['Patata','','fritto impanato',150],['Uovo','intero','in padella con olio',50],['Platano (banana da cuocere)','','in padella con olio',100],['Cipolla','','cotto',40],['Riso bianco','','bollito',150]],2]
 ,['Arroz con atún',[['Riso bianco','','bollito',200],['Tonno','sott\'olio (sgocciolato)','',80],['Cipolla','','cotto',50],['Pomodori','','',50],['Olio extravergine d\'oliva','','',5]],2]
 ,['Lentejas guisadas',[['Lenticchie','cotte','',200],['Cipolla','','cotto',40],['Pomodori','','',40],['Olio extravergine d\'oliva','','',8]],2]
 ,['Frejol castilla guisado',[['Fagioli dell\'occhio (frejol castilla)','cotti','',200],['Cipolla','','cotto',40],['Pomodori','','',40],['Olio extravergine d\'oliva','','',8]],2]
 ,['Quinoa guisada',[['Quinoa','','cotto',200],['Cipolla','','cotto',40],['Pomodori','','',60],['Carote','','cotto',40],['Olio extravergine d\'oliva','','',8]],2]
 ,['Cau cau',[['Trippa (mondongo)','','cotto',200],['Patata','','bollito',200],['Piselli','','bollito',40],['Carote','','cotto',40],['Cipolla','','cotto',30],['Olio extravergine d\'oliva','','',15]],2]
];
function seedDishes(){
  const p=S.profile;
  if(p.seedV>=2) return;
  /* solo se ci sono gia' dei dati: su un telefono nuovo non devo coprire il ripristino dei dati salvati */
  if(!(p.touched||Object.keys(S.days).length||S.weights.length||S.foods.length||S.dishes.length)) return;
  const flat=commonFlat();
  SEED_DISHES.forEach(sd=>{
    if((sd[2]||1)<=(p.seedV||0)) return;
    if(S.dishes.some(d=>norm(d.n)===norm(sd[0]))) return;
    const items=[];
    sd[1].forEach(r=>{
      const o=flat.find(x=>x.f.n===r[0]&&(x.v.cut||'')===r[1]&&(x.v.how||'')===r[2]); if(!o) return;
      const v=o.v;
      items.push(scaleItem({name:o.label,g:100,un:o.f.un==='ml'?'ml':'g',kcal:v.k,p:v.p,c:v.c,f:v.f,x:(v.fib?[{n:'Fibre',v:v.fib,u:'g'}]:[]).concat(v.x||[])},r[3]/100));
    });
    if(items.length) S.dishes.push({id:uid(),n:sd[0],u:0,m:'pranzo',items:items.map(normItem)});
  });
  p.seedV=2; queueSave('dishes'); queueSave('profile');
}
function addIngredient(id){
  const d=dishById(S.dishSel); if(!d) return;
  let item=null;
  if(id.indexOf('m:')===0){
    const f=foodById(id.slice(2)); if(!f) return;
    const g=f.g||100;
    item=scaleItem({name:f.n,g:100,un:f.un==='ml'?'ml':'g',kcal:f.k,p:f.p,c:f.c,f:f.f,x:f.x},g/100);
  }else{
    const o=commonFlat()[+id.slice(2)]; if(!o) return;
    const v=o.v, g=v.g||100;
    item=scaleItem({name:o.label,g:100,un:o.f.un==='ml'?'ml':'g',kcal:v.k,p:v.p,c:v.c,f:v.f,x:(v.fib?[{n:'Fibre',v:v.fib,u:'g'}]:[]).concat(v.x||[])},g/100);
  }
  d.items.push(item); S.dishQ.push(item.g); S.dishX.push(false);
  if(S.dishSel!=='__new') queueSave('dishes');
  closeIng();
  toast(item.name+' aggiunto al piatto');
  setTimeout(()=>{renderDishItems(); updateDishPreview();},30);
}
function renderDishItems(){
  const d=dishById(S.dishSel); if(!d) return;
  const fs=dishFactors();
  $('#dishItems').innerHTML=d.items.map((i,n)=>{
    const off=S.dishOff.has(n), k=Math.round(i.kcal*fs[n]);
    const x=!!S.dishX[n];
    const qty=i.g>0?'<div class="dq"><input type="number" inputmode="decimal" min="'+(x?'0.25':'1')+'" step="'+(x?'0.5':'1')+'" value="'+(x?r2d(S.dishQ[n]/i.g):S.dishQ[n])+'" data-dq="'+n+'" aria-label="Quantità di '+esc(i.name)+'"'+(off?' disabled':'')+'><button type="button" class="dmode" data-dmode="'+n+'" aria-label="Cambia tra '+(x?'volte':'quantità')+'"'+(off?' disabled':'')+'>'+(x?'volte':esc(i.un||'g'))+' ⇄</button></div>':'';
    return '<li class="row dish-row'+(off?' off':'')+'"><div class="row-main"><span class="row-name">'+esc(i.name)+'</span><span class="row-sub" data-dk="'+n+'">'+(off?'Tolto da questa volta':fmt(k)+' kcal')+'</span></div>'+qty+
      '<button type="button" class="x" data-ditem="'+n+'" aria-label="'+(off?'Rimetti ':'Togli ')+esc(i.name)+'">'+(off?'+':'&times;')+'</button></li>';}).join('');
}
function updateDishPreview(){
  const d=dishById(S.dishSel), el=$('#dishPreview');
  if(!d){el.textContent='';return;}
  const fs=dishFactors();
  const t=d.items.reduce((a,i,n)=>({kcal:a.kcal+i.kcal*fs[n],p:a.p+i.p*fs[n],c:a.c+i.c*fs[n],f:a.f+i.f*fs[n]}),{kcal:0,p:0,c:0,f:0});
  el.innerHTML='<b>'+fmt(t.kcal)+'</b> kcal<br>P '+f1(t.p)+' · C '+f1(t.c)+' · G '+f1(t.f);
  d.items.forEach((i,n)=>{const e=$('[data-dk="'+n+'"]');if(e&&!S.dishOff.has(n)) e.textContent=fmt(Math.round(i.kcal*fs[n]))+' kcal';});
}
function toggleDishItem(n){
  const d=dishById(S.dishSel); if(!d) return;
  if(S.dishOff.has(n)) S.dishOff.delete(n);
  else{
    if(S.dishOff.size+1>=d.items.length){toast('Lascia almeno un alimento.');return;}
    S.dishOff.add(n);
  }
  renderDishItems(); updateDishPreview();
}
function doSaveDish(meal){
  const inp=$('[data-dname]');
  const name=(inp?inp.value:'').trim();
  const es=getDay(S.date).entries.filter(e=>e.meal===meal);
  if(!name){flash('#mealMsg','Scrivi il nome del piatto.');if(inp) inp.focus();return;}
  if(!es.length) return;
  const items=es.map(normItem);
  const ex=S.dishes.find(d=>norm(d.n)===norm(name));
  if(ex){ex.n=name;ex.items=items;ex.u=Date.now();}
  else S.dishes.push({id:uid(),n:name,u:Date.now(),m:meal,items});
  S.dishFor=null;
  queueSave('dishes');
  renderMeals(); renderDishes();
  flash('#mealMsg',(ex?'Piatto aggiornato: ':'Piatto salvato: ')+name+'. Lo trovi in Piatti.',3500);
}
$('#dishMult').addEventListener('input',()=>{
  const d=dishById(S.dishSel), m=parseNum($('#dishMult').value);
  if(d&&m>0){S.dishQ=d.items.map(i=>i.g>0?r1(i.g*m):0);d.items.forEach((i,n)=>{const e=$('[data-dq="'+n+'"]');if(e) e.value=S.dishX[n]?r2d(m):S.dishQ[n];});}
  updateDishPreview();
});
$('#dishItems').addEventListener('input',e=>{
  const t=e.target; if(t.dataset.dq===undefined) return;
  const n=+t.dataset.dq, it=dishById(S.dishSel).items[n], v=parseNum(t.value); S.dishQ[n]=v>0?(S.dishX[n]?r1(v*it.g):v):0;
  updateDishPreview();
});
$('#dishClose').addEventListener('click',closeDish);
$('#dishName').addEventListener('change',()=>{
  const d=dishById(S.dishSel); if(!d) return;
  const name=$('#dishName').value.trim();
  const clash=S.dishes.find(x=>x.id!==d.id&&norm(x.n)===norm(name));
  if(!name||clash){$('#dishName').value=d.n;toast(clash?'Esiste già un piatto con questo nome.':'Il nome non può essere vuoto.');return;}
  d.n=name; if(S.dishSel!=='__new'){queueSave('dishes'); renderDishes();}
});
$('#dishAdd').addEventListener('click',()=>{
  const d=dishById(S.dishSel); if(!d) return;
  const fs=dishFactors();
  if(d.items.some((i,n)=>!S.dishOff.has(n)&&!(fs[n]>0))){toast('Scrivi una quantità per ogni alimento.');return;}
  const day=editDay(S.date);
  d.items.forEach((i,n)=>{if(fs[n]>0) day.entries.push(Object.assign({id:uid(),meal:S.meal},scaleItem(i,fs[n])));});
  d.u=Date.now();
  queueSave('d-'+S.date); queueSave('dishes');
  const msg=d.n+' aggiunto a '+MEALS.find(x=>x[0]===S.meal)[1];
  closeDish();
  toast(msg);
  setTimeout(()=>{renderNumbers(); renderMeals(); renderDishes();},30);
});
$('#dishNewBtn').addEventListener('click',()=>{S.draft={id:'__new',n:'',u:0,m:S.meal,items:[]};openDish('__new');});
$('#dishAddIng').addEventListener('click',openIng);
$('#ingClose').addEventListener('click',closeIng);
$('#ingQ').addEventListener('input',renderIng);
$('#dishSaveQ').addEventListener('click',()=>{
  const d=dishById(S.dishSel); if(!d) return;
  const fs=dishFactors();
  if(S.dishSel==='__new'){
    const name=$('#dishName').value.trim();
    if(!name){toast('Scrivi il nome del piatto.');$('#dishName').focus();return;}
    if(S.dishes.find(x=>norm(x.n)===norm(name))){toast('Esiste già un piatto con questo nome.');return;}
    if(!d.items.some((i,n)=>fs[n]>0)){toast('Aggiungi almeno un ingrediente.');return;}
    if(d.items.some((i,n)=>!S.dishOff.has(n)&&!(fs[n]>0))){toast('Scrivi una quantità per ogni alimento.');return;}
    const items=d.items.map((i,n)=>fs[n]>0?scaleItem(i,fs[n]):null).filter(Boolean);
    const nd={id:uid(),n:name,u:Date.now(),m:d.m||S.meal,items:items};
    S.dishes.push(nd); S.draft=null; queueSave('dishes'); renderDishes();
    openDish(nd.id); toast('Piatto creato: '+name);
    return;
  }
  if(d.items.some((i,n)=>!S.dishOff.has(n)&&!(fs[n]>0))){toast('Scrivi una quantità per ogni alimento.');return;}
  d.items=d.items.map((i,n)=>fs[n]>0?Object.assign({},i,scaleItem(i,fs[n])):null).filter(Boolean);
  queueSave('dishes');
  S.dishOff=new Set(); S.dishQ=d.items.map(i=>i.g||0); $('#dishMult').value='1';
  renderDishItems(); updateDishPreview(); renderDishes();
  toast('Quantità salvate nel piatto');
});
let dishConfirmTimer=null;
$('#dishDel').addEventListener('click',()=>{
  const d=dishById(S.dishSel); if(!d) return;
  const b=$('#dishDel');
  if(!S.dishConfirm){
    S.dishConfirm=true; b.textContent='Conferma: elimina il piatto';
    clearTimeout(dishConfirmTimer);
    dishConfirmTimer=setTimeout(()=>{S.dishConfirm=false;b.textContent='Elimina piatto';},4000);
    return;
  }
  S.dishes=S.dishes.filter(x=>x.id!==d.id);
  closeDish(); queueSave('dishes'); renderDishes();
  toast('Piatto eliminato.');
});
$('#sheetBack').addEventListener('click',()=>{if(!$('#ingPick').hidden){closeIng();return;} if(!$('#repSheet').hidden){closeRep();return;} if(!$('#foodPick').hidden) closePick(); if(!$('#dishPick').hidden) closeDish(); if(!$('#newFood').hidden) closeNew();});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(!$('#ingPick').hidden){closeIng();return;} if(!$('#repSheet').hidden){closeRep();return;} if(!$('#foodPick').hidden) closePick(); if(!$('#dishPick').hidden) closeDish(); if(!$('#newFood').hidden) closeNew();}
  if(e.key==='Enter'&&e.target.matches&&e.target.matches('[data-dname]')){e.preventDefault();if(S.dishFor) doSaveDish(S.dishFor);}
});

/* ---------- backup: esporta / importa ---------- */
const BK_LAST='yourfood.lastbackup', BK_PREV='yourfood.prev';
let bkPending=null;
function bkData(){
  return {app:'yourfood',version:2,exported:new Date().toISOString(),profile:S.profile,days:S.days,weights:S.weights,foods:S.foods,dishes:S.dishes};
}
function bkText(){return JSON.stringify(bkData(),null,1);}
function bkStamp(){try{localStorage.setItem(BK_LAST,new Date().toISOString());}catch(e){} bkShowLast();}
function bkShowLast(){
  let v=null;try{v=localStorage.getItem(BK_LAST);}catch(e){}
  const el=$('#bkLast'); if(!el) return;
  el.textContent=v?'Ultimo backup su questo dispositivo: '+new Date(v).toLocaleString('it-IT',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):'Non hai ancora fatto nessun backup su questo dispositivo.';
}
function bkMsg(text,bad){
  const el=$('#bkMsg'); el.textContent=text; el.style.color=bad?'var(--bad)':'';
  clearTimeout(msgTimer); msgTimer=setTimeout(()=>{el.textContent='';},4000);
}
function bkDownload(){
  try{
    const blob=new Blob([bkText()],{type:'application/json'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='yourfood-backup-'+TODAY+'.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    bkStamp(); bkMsg('File scaricato. Se non compare, usa "Copia testo".');
  }catch(e){bkMsg('Download non riuscito. Usa "Copia testo".',true);}
}
async function bkCopy(){
  const text=bkText();
  try{
    await navigator.clipboard.writeText(text);
    bkStamp(); bkMsg('Copiato. Incollalo in un posto sicuro (email, note, messaggi a te stesso).');
  }catch(e){
    const ta=$('#bkText'); ta.value=text; ta.focus(); ta.select();
    bkStamp(); bkMsg('Testo messo nel riquadro qui sotto: selezionalo e copialo a mano.');
  }
}
/* Controlla il testo e lo trasforma in dati puliti; null se non valido. */
function bkParse(text){
  let o; try{o=JSON.parse(text);}catch(e){return null;}
  if(!o||typeof o!=='object') return null;
  const days={};
  if(o.days&&typeof o.days==='object'){
    Object.keys(o.days).forEach(k=>{
      const d=o.days[k];
      if(/^\d{4}-\d{2}-\d{2}$/.test(k)&&d&&typeof d==='object'&&Array.isArray(d.entries)) days[k]=d;
    });
  }
  const weights=(Array.isArray(o.weights)?o.weights:[]).filter(w=>w&&/^\d{4}-\d{2}-\d{2}$/.test(w.d)&&isFinite(+w.kg)&&+w.kg>0).map(w=>({d:w.d,kg:+w.kg}));
  const foods=normFoods(o.foods);
  const dishes=normDishes(o.dishes);
  const profile=o.profile&&typeof o.profile==='object'?o.profile:null;
  if(!profile&&!Object.keys(days).length&&!weights.length&&!foods.length&&!dishes.length) return null;
  return {profile,days,weights,foods,dishes};
}
function bkCheck(){
  const text=$('#bkText').value.trim();
  if(!text){bkMsg('Incolla prima il backup o scegli un file.',true);return;}
  const d=bkParse(text);
  if(!d){bkPending=null;$('#bkPreview').innerHTML='';bkMsg('Questo testo non è un backup di YourFood.',true);return;}
  bkPending=d;
  $('#bkPreview').innerHTML='<div class="note"><span>Nel backup: <b>'+pl(Object.keys(d.days).length,'giorno','giorni')+'</b>, <b>'+pl(d.foods.length,'alimento','alimenti')+'</b>, <b>'+pl(d.dishes.length,'piatto','piatti')+'</b>, <b>'+pl(d.weights.length,'peso','pesi')+'</b>'+(d.profile?', profilo':'')+'.</span></div>'+
    '<div class="form-actions"><button class="btn" type="button" id="bkMerge">Unisci ai dati attuali</button><button class="btn alt" type="button" id="bkReplace">Sostituisci tutto</button><button class="link" type="button" id="bkCancel">Annulla</button></div>'+
    '<p class="hint">Unisci tiene quello che hai già e aggiunge o aggiorna ciò che c\'è nel backup. Sostituisci cancella i dati attuali.</p>';
}
function bkApply(mode){
  const d=bkPending; if(!d) return;
  try{localStorage.setItem(BK_PREV,JSON.stringify({profile:S.profile,days:S.days,weights:S.weights,foods:S.foods,dishes:S.dishes}));}catch(e){}
  if(mode==='replace'){
    S.days={}; S.weights=[]; S.foods=[]; S.dishes=[];
  }
  if(d.profile) S.profile=normProfile(Object.assign({},mode==='merge'?S.profile:{},d.profile));
  Object.keys(d.days).forEach(k=>{S.days[k]=d.days[k];});
  const wm={}; S.weights.forEach(w=>{wm[w.d]=w;}); d.weights.forEach(w=>{wm[w.d]=w;});
  S.weights=Object.keys(wm).sort().map(k=>wm[k]);
  const fm={}; S.foods.forEach(f=>{fm[f.id]=f;}); d.foods.forEach(f=>{fm[f.id]=f;});
  S.foods=Object.keys(fm).map(k=>fm[k]);
  const dm={}; S.dishes.forEach(x=>{dm[x.id]=x;}); d.dishes.forEach(x=>{dm[x.id]=x;});
  S.dishes=Object.keys(dm).map(k=>dm[k]);
  lsWrite();
  ['profile','weights','foods','dishes'].concat(Object.keys(S.days).map(k=>'d-'+k)).forEach(queueSave);
  bkPending=null; $('#bkPreview').innerHTML=''; $('#bkText').value='';
  renderAll();
  bkMsg(mode==='replace'?'Dati sostituiti dal backup.':'Backup unito ai dati attuali.');
}
document.addEventListener('click',e=>{
  const id=e.target.closest('button')&&e.target.closest('button').id;
  if(id==='bkFile') bkDownload();
  else if(id==='bkCopy') bkCopy();
  else if(id==='bkCheck') bkCheck();
  else if(id==='bkMerge') bkApply('merge');
  else if(id==='bkReplace') bkApply('replace');
  else if(id==='bkCancel'){bkPending=null;$('#bkPreview').innerHTML='';}
});
document.addEventListener('change',e=>{
  if(e.target.id!=='bkPick') return;
  const f=e.target.files&&e.target.files[0]; if(!f) return;
  const r=new FileReader();
  r.onload=()=>{$('#bkText').value=String(r.result||'');e.target.value='';bkCheck();};
  r.onerror=()=>bkMsg('Non riesco a leggere il file.',true);
  r.readAsText(f);
});

/* ---------- boot ---------- */
async function boot(){
  const main=$('main');
  main.inert=true;
  $('#wDate').value=TODAY;
  let local=lsRead();
  try{
    if(window.claude&&typeof window.claude.use==='function'){
      const db=await window.claude.use('db');
      const user=await window.claude.use('user');
      const id=user?await user.id():null;
      if(db&&id) dbCol=db.collection('data/users/'+id);
    }
  }catch(e){dbCol=null;}
  let migrate=false;
  if(dbCol){
    try{
      const snap=await dbCol.limit(1000).get();
      let found=false;
      snap.docs.forEach(ds=>{
        if(!ds.exists) return;
        const id=ds.id, data=clone(ds.data());
        if(id==='profile'){S.profile=normProfile(data);found=true;}
        else if(id==='weights'){S.weights=Array.isArray(data.list)?data.list:[];found=true;}
        else if(id==='foods'){S.foods=normFoods(data.list);found=true;}
        else if(id==='dishes'){S.dishes=normDishes(data.list);found=true;}
        else if(id.indexOf('d-')===0){S.days[id.slice(2)]=data;found=true;}
      });
      if(!found&&local){adopt(local);migrate=true;}
    }catch(e){
      dbBroken=true;
      adopt(local);
    }
  }else adopt(local);
  S.weights.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
  seedDishes();
  main.inert=false;
  $('#app').setAttribute('aria-busy','false');
  S.sub.peso=S.weights.length?'andamento':'registra';
  renderAll();
  Object.keys(S.sub).forEach(t=>showSub(t,S.sub[t]));
  window.scrollTo(0,0);
  bkShowLast();
  setStatus('ready');
  if(migrate){['profile','weights','foods','dishes'].concat(Object.keys(S.days).map(k=>'d-'+k)).forEach(queueSave);}
}
boot();
})();
