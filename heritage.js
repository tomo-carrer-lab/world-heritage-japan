'use strict';
(() => {
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const format=d=>d?d.replaceAll('-','.'): '日付未設定';
const isDay=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
const clean=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s（）()・]/g,'');
const icons={
 kofun:'M9 13a6 6 0 1 1 6 0l4 8H5l4-8ZM12 6a2 2 0 1 0 .01 4A2 2 0 0 0 12 6Z',
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16',
 book:'M2 4q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1ZM12 5v15',
 stamp:'M4 20h16M3 16v-2q0-2 2-2h4q1-2-.2-4a3.7 3.7 0 1 1 6.4 0Q14 10 15 12h4q2 0 2 2v2Z',
 settings:'M9.5 3l.6-1h3.8l.6 2 1.8.9L19 4.2l2.2 3.5-1.6 2.1v3.9l1.6 2-2.2 3.6-2.5-.6-2 1.1-.6 2.2h-3.8l-.6-2.2-2-1.1-2.5.6-2.2-3.6 1.6-2V9.8L2.8 7.7 5 4.2l2.7.7L9.5 4zM15.5 12a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2.2 5.3L21 21',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M5 5l14 14M19 5 5 19',
 fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
 pin:'M20 10c0 5.6-8 12-8 12S4 15.6 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 down:'M5 9l7 7 7-7',check:'M4 12l5 5L20 6',
 flag:'M5 21V3q3-2 7 0t8 0v11q-3 2-8 0t-7 0',
 mark:'M5 4q0-2 2-2h10q2 0 2 2v18l-7-5-7 5z',
 pen:'M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM14 6l4 4',
 save:'M4 14v6h16v-6M12 3v13m-5-5 5 5 5-5',
 load:'M4 14v6h16v-6M12 16V3m-5 5 5-5 5 5',
 shrine:'M2 4Q12 7 22 4M3 9q9 1 18 0M7 6 6 21M17 6l1 15M12 6v4M4 21h4m8 0h4',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2zM8 3v4m8-4v4M3 10h18'
};
function icon(k){return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[k]||icons.pin}"/></svg>`}
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const pref=id=>prefectures[Number(id)-1];
const natural=[662,663,1193,1362,1574];
const profiles=typeof kofunProfiles==='undefined'?{}:kofunProfiles;
const guides=typeof spotGuides==='undefined'?{}:spotGuides;
const allSpots=new Map();
const sites=heritageData.map(([id,year,name,info,areas])=>{
 const ps=Object.keys(areas).map(Number);
 const primary={688:26,1142:29,734:21,1484:42,1632:1,1495:42}[id];
 if(primary)ps.unshift(...ps.splice(ps.indexOf(primary),1));
 const site={id,year,name,info,ps,type:natural.includes(id)?'自然遺産':'文化遺産'};
 site.spots=ps.flatMap(p=>{
  const items=typeof areas[p]==='string'?areas[p].split('|'):areas[p];
  return items.map((entry,n)=>{
   const [title,sub,,desc,query,extra]=Array.isArray(entry)?entry:[entry];
   const uid=`${id}-${p}-${n+1}`;
   const s={uid,site,p,title,sub:sub||pref(p).name,desc:desc||info,query:query||pref(p).name+' '+title};
   const [city,lat,lng,landmark]=heritagePoints[uid];
   const k=profiles[uid],guide=guides[uid];
   Object.assign(s,{city,lat,lng,landmark,guide,kofun:k});
   s.search=clean([title,sub,extra,query,name,pref(p).name,pref(p).kana,city,landmark,pref(p).name+city,k?.name,k?.reading,k?.aliases,guide?.lead,guide?.aliases,guide?.story,guide?.look].join(' '));
   allSpots.set(uid,s);return s;
  })
 });
 return site;
});
const spots=[...allSpots.values()];
const mounds=Object.keys(profiles).map(uid=>allSpots.get(uid)).filter(Boolean);
prefectures.forEach(p=>p.sites=sites.filter(site=>site.ps.includes(p.id)));
// 並べ替えは表示用の配列だけに適用する。同年の物件はユネスコ番号順。
// The overseas edition uses one record per UNESCO property, keyed separately from Japan's spots.
const worldAreas=[
 ['アジア',77,30,668],['ヨーロッパ',50,15,80],['アフリカ',54,58,86],
 ['北中米',19,31,75],['南米',31,73,274],['オセアニア',83,83,166]
];
let isWorld=false, area='', country='', worldType='すべて', worldQuery='', worldOrder='old';
const international=typeof worldHeritage==='undefined'?[]:worldHeritage.map(x=>({
 ...x,uid:'world-'+x.id,title:x.name,world:true,
 search:clean([x.name,x.place,x.country,x.region,x.info,x.photo.caption,x.wiki,x.aliases].join(' '))
}));
const overseasById=new Map(international.map(s=>[s.uid,s]));
const lookup=uid=>overseasById.get(uid)||allSpots.get(uid);
const byWorldId=id=>overseasById.get('world-'+id);
const countries=list=>[...new Set(list.flatMap(s=>s.country.split('・')))].sort((a,b)=>a.localeCompare(b,'ja'));
const withinArea=()=>international.filter(s=>!area||s.region===area);
const inCountry=s=>!country||s.country.split('・').includes(country);
function worldResults(){
 const q=clean(worldQuery);
 return ordered(withinArea().filter(s=>inCountry(s)&&s.search.includes(q)&&
   (worldType==='すべて'||worldType===s.type||worldType==='未訪問'&&!visited(s))),worldOrder);
}
function worldHash(){
 if(page==='journal')return '#world-journal';
 const base=page==='catalog'?'#world-list':'#world';
 const params=new URLSearchParams();
 if(area)params.set('region',area);
 if(country)params.set('country',country);
 return base+(params.size?'?'+params:'');
}
function setEdition(world){
 isWorld=world&&international.length>0;
 document.body.classList.toggle('overseas',isWorld);
 $('#editions').hidden=!international.length;
 $$('[data-edition]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.edition==='world')===isWorld)));
 $('#mapName').textContent=isWorld?'世界地図':'日本地図';
 $('#listName').textContent=isWorld?'海外の世界遺産':'日本の世界遺産';
 $('nav [data-kofun]').hidden=isWorld;
 $('.tools [data-action="search"]').setAttribute('aria-label',isWorld?'国名・世界遺産を検索':'都道府県・世界遺産・人物を検索');
 $('.brand').setAttribute('aria-label',isWorld?'世界地図に戻る':'日本地図に戻る');
 document.title='世界遺産手帖｜'+(isWorld?'世界版':'日本の世界遺産を巡る');
}
function switchEdition(world){
 if(world===isWorld)return;
 setEdition(world);
 // Retain the selected domestic prefecture and the current view during the switch.
 navigate(page);
}
function regionOptions(){
 return '<option value="">全地域</option>'+worldAreas.map(([a])=>'<option '+(area===a?'selected':'')+'>'+a+'</option>').join('');
}
function countryPicker(){
 return `<label class="areaOrder">${icon('pin')}<select aria-label="国で絞り込む" data-country-filter>
 <option value="">すべての国</option>${countries(withinArea()).map(c=>`<option ${country===c?'selected':''}>${esc(c)}</option>`).join('')}</select>${icon('down')}</label>`;
}
function worldMap(){
 const list=withinArea().filter(inCountry);
 const done=count(international);
 const selectedArea=worldAreas.find(([a])=>a===area);
 const cover=country?list[0].id:(selectedArea?.[3]||274);
 const panelTop=$('#worldPanel')?.scrollTop||0;
 $('#worldMap').innerHTML=`<div class="atlas globe">
 <div class="worldStats"><div><div class="scoreTitle">${icon('flag')}訪れた世界遺産</div>
 <div class="score"><strong>${done}</strong><span>/</span><b>${international.length}</b><small>件</small></div>
 <div class="meter"><i style="width:${100*done/international.length}%"></i></div></div>
 <button class="clearArea" data-area="" aria-pressed="${!area&&!country}">${icon('fit')}全地域</button></div>
 <div class="land" role="group" aria-label="地域を選ぶ">
 ${international.map(s=>`<i aria-hidden="true" class="dot${visited(s)?' done':''}${list.includes(s)?'':' muted'}" style="left:${(s.lng+180)/3.6}%;top:${(85-s.lat)/1.5}%"></i>`).join('')}
 ${worldAreas.map(([a,x,y])=>`<button data-area="${a}" style="left:${x}%;top:${y}%" aria-pressed="${a===area}">${a}<b>${international.filter(s=>s.region===a).length}</b></button>`).join('')}
 </div>
 <div class="mapHint">地域を選ぶと、その地域の世界遺産が開きます。</div></div>
 <section id="worldPanel" aria-label="地域の世界遺産">
 <header class="abroadCover" style="background-image:linear-gradient(90deg,#0d282ad9,transparent),url('world-${cover}.jpg')">
 <span>${icon('pin')}${country?area||list[0].region:'世界版 ・ '+(area||'全6地域')}</span>
 <h1>${esc(country||area||'海外の世界遺産')}</h1>
 <button data-go="catalog">${list.length}件を写真で見る ${icon('down')}</button></header>
 <div class="prefBody">
 <div class="areaBar">${countryPicker()}<span>訪問済み　${count(list)} / ${list.length}件</span></div>
 <div class="worldRows">${list.map(s=>`<button data-world="${s.id}" class="worldRow">
 ${thumb(s)}<span><small>${esc(s.country)} ・ ${s.year}年登録</small>
 <b>${esc(s.name)} ${visited(s)?icon('check'):record(s).want?icon('mark'):''}</b>
 <span class="spotLead">${esc(s.info.split('。')[0])}。</span></span>${icon('down')}</button>`).join('')}</div>
 <div class="prefFooter"><span>世界版は代表的な${international.length}件を掲載</span><button data-action="settings">数え方と出典</button></div></div></section>`;
 $('#worldPanel').scrollTop=panelTop;
}
function changeArea(next,where=''){
 area=next;country=where;
 if(page==='map'){
  worldMap();$('#worldPanel').scrollTop=0;
  if(mobile.matches)$('#worldPanel').scrollIntoView({block:'start'});
 }else worldCatalog();
 setRoute(worldHash());
}
function worldCatalog(){
 $('#catalog').innerHTML=`<div class="sheetInner">
 <div class="catalogHeading"><h1 id="catalogTitle">海外の世界遺産</h1><button data-go="map" class="plain">${icon('map')}世界地図</button></div>
 <p class="intro">6地域から選んだ${international.length}件。写真を選ぶと、見どころや訪問記録が開きます。</p>
 <div class="filterbar"><div class="seg">${['すべて','文化遺産','自然遺産','複合遺産','未訪問'].map(t=>`<button data-wtype="${t}" aria-pressed="${worldType===t}">${t}</button>`).join('')}</div>
 <label class="searchbox">${icon('search')}<input aria-label="国や遺産名で絞り込む" id="worldSearch" placeholder="国名・都市・世界遺産名" type="search" value="${esc(worldQuery)}"></label></div>
 <div class="worldFilters"><label class="areaOrder">${icon('map')}<select aria-label="地域で絞り込む" id="areaFilter">${regionOptions()}</select>${icon('down')}</label>${countryPicker()}</div>
 <div class="catalogMeta"><span id="matchCount" role="status"></span><div class="orderBox" role="group" aria-label="登録年の並び順"><span>登録年</span>
 ${[['old','古い順'],['new','最新順']].map(([v,t])=>`<button data-worder="${v}" aria-pressed="${worldOrder===v}">${t}</button>`).join('')}</div></div>
 <div id="catalogResults" class="catalogGrid"></div></div>`;
 $('#worldSearch').oninput=e=>{worldQuery=e.target.value;drawWorld()};
 drawWorld();
}
function drawWorld(){
 const list=worldResults();
 $('#matchCount').innerHTML=`<b>${list.length}件</b><span>全${international.length}件から表示</span>`;
 $('#catalogResults').innerHTML=list.map(s=>`<article class="entryCard">
 <button class="mainCard" data-world="${s.id}" aria-label="${esc(s.name)}の写真と見どころ">
 <span class="frame"><img src="world-${s.id}.jpg" alt="${esc(s.photo.caption)}" loading="lazy" decoding="async">
 ${visited(s)||record(s).want?`<span class="doneBadge">${visited(s)?icon('check')+'訪問済み':icon('mark')+'行きたい'}</span>`:''}<span class="photoLabel">${esc(s.photo.caption)}</span></span>
 <span class="cardContents"><span class="eyebrow">${chip(s)}${s.year}年登録<span class="inspect">詳しく見る ${icon('down')}</span></span>
 <b>${esc(s.name)}</b><span class="synopsis">${esc(s.info)}</span></span></button>
 <div class="prefLinks">${icon('pin')}<span>${esc(s.country)} ・ ${esc(s.place)}</span></div></article>`).join('')||
 '<div class="empty">条件に合う世界遺産はありません。<br><button data-action="clearWorld" class="light">条件をクリア</button></div>';
}
function worldDetail(s){
 if(!s)return;
 const photo=spotPhoto(s), list=page==='catalog'?worldResults():withinArea().filter(inCountry);
 const at=list.indexOf(s),r=record(s);
 const pager=page!=='journal'&&at>=0&&list.length>1?`<div class="turnPage"><button data-world="${list[(at-1+list.length)%list.length].id}">${icon('down')} 前の遺産</button><span>${at+1} / ${list.length}</span><button data-world="${list[(at+1)%list.length].id}">次の遺産 ${icon('down')}</button></div>`:'';
 showModal(`<figure class="scene"><a href="${photo.file}" target="_blank" rel="noopener" aria-label="${esc(photo.caption)}の写真を拡大"><img src="${photo.file}" alt="${esc(photo.caption)}"></a>
 <figcaption><b>${esc(photo.caption)}</b><span>${photoCredit(photo)}</span></figcaption></figure>
 <div class="guideText"><div class="eyebrow">${chip(s)}${s.year}年登録${r.visited?'<em>訪問済み</em>':''}</div>
 <h2 id="modalTitle">${esc(s.name)}</h2>
 <p class="locationNote">${esc(s.country)} ・ ${esc(s.place)}</p>
 <p>${esc(s.info)}</p>
 <div class="official">${ext('https://www.google.com/maps/search/?api=1&query='+s.lat+','+s.lng,'Google マップ')}${ext('https://whc.unesco.org/en/list/'+s.id+'/','ユネスコ登録情報')}${ext('https://whc.unesco.org/en/list/'+s.id+'/gallery/','公式写真')}</div>
 ${pager}${recordForm(s)}</div>`,'guide');
 bindRecord(s);
 setRoute('#world-'+s.id);
}

const orderKey='tomolab.heritage.registrationOrder.v1';
let catOrder='old',areaOrder='default';
try{
 const saved=JSON.parse(localStorage.getItem(orderKey));
 if(saved?.catalog==='new')catOrder='new';
 if(['old','new'].includes(saved?.area))areaOrder=saved.area;
}catch{/* 閲覧設定は記憶できない環境でも切り替えられる */}
function saveOrder(){
 try{localStorage.setItem(orderKey,JSON.stringify({catalog:catOrder,area:areaOrder}))}catch{}
}
function ordered(list,order){
 if(order==='default')return list;
 const direction=order==='new'?-1:1;
 return [...list].sort((a,b)=>direction*(a.year-b.year)||a.id-b.id);
}
const areaSites=p=>ordered(p.sites,areaOrder);
const byId=id=>sites.find(s=>s.id===Number(id));
const key='tomolab.heritage.v1';
let state={records:{},receipts:[],pref:29};
const record=s=>(s.world?state.overseas:state.records)?.[s.uid]||{};
const visited=s=>!!record(s).visited;
const count=list=>list.filter(visited).length;
const progress=()=>sites.filter(s=>s.spots.some(visited)).length;
const visitedPrefs=()=>new Set(spots.filter(visited).map(s=>s.p));
const valid=r=>r&&typeof r==='object'&&!Array.isArray(r)&&typeof r.visited==='boolean'&&typeof r.want==='boolean'&&typeof r.note==='string'&&r.note.length<=600&&(r.day===''||isDay(r.day));
function checkFile(data){
 if(!data||typeof data.records!=='object'||!data.records||Array.isArray(data.records)||!Array.isArray(data.receipts)||!data.receipts.every(v=>typeof v==='string'&&v.length<50)||!Number.isInteger(data.pref)||!pref(data.pref))throw Error();
 if(Object.entries(data.records).some(([id,r])=>!allSpots.has(id)||!valid(r)))throw Error();
 if(data.overseas!==undefined&&(!data.overseas||typeof data.overseas!=='object'||Array.isArray(data.overseas)||Object.entries(data.overseas).some(([id,r])=>!/^world-\d+$/.test(id)||!valid(r))))throw Error();
 return data;
}
let blocked=false;
function warnStorage(){
 $('#storageNotice').hidden=false;
 $('#storageNotice').textContent='ブラウザに保存できません。閉じる前に設定から記録を書き出してください。';
}
try{const raw=localStorage.getItem(key);if(raw)state=checkFile(JSON.parse(raw))}
catch{blocked=true;warnStorage()}
function persist(){
 try{if(blocked)throw Error();localStorage.setItem(key,JSON.stringify(state))}
 catch{warnStorage()}
}
let page='map', selected=state.pref,openSites=new Set(),catType='すべて',catQuery='',journalTab='訪問済み';
const modal=$('#modal'),panel=$('#prefPanel'), mobile=window.matchMedia('(max-width: 830px)');
let local=false,town='',focusId='';
const localMap=createHeritageMap({selectTown,detail,spotPhoto,icon,visited,esc});
const inArea=s=>s.p===selected&&(!town||s.city===town);
const groupsHere=()=>areaSites(pref(selected)).filter(site=>site.spots.some(inArea));
const inPref=()=>spots.filter(s=>s.p===selected);
function address(s){
 const sub=s.sub.startsWith(s.city+'・')?s.sub.slice(s.city.length+1):s.sub;
 const extra=s.landmark||(![s.city,pref(s.p).name].includes(sub)?sub:'');
 return s.city+(extra?' ・ '+extra:'');
}
function spotPhoto(s){
 if(s.world)return {...s.photo,file:'world-'+s.id+'.jpg'};
 const photo=spotPhotos[s.uid];
 if(typeof photo==='number')return {...photos[photo],file:'jp-'+photo+'.jpg'};
 return {caption:s.title,...photo,file:'spots/'+s.uid+'.webp'};
}
function thumb(s,large=false){
 const {caption,file}=spotPhoto(s);
 return `<span class="thumb${large?' big':''}"><img src="${file}" alt="" title="${esc(caption)}" loading="${large?'eager':'lazy'}" decoding="async"></span>`;
}
function areaPicker(){
 return `<label class="areaOrder">${icon('list')}<select id="areaOrder" aria-label="都道府県内の遺産の並び順">
 ${[['default','標準の順'],['old','登録年が古い順'],['new','登録年が新しい順']].map(([v,t])=>`<option value="${v}" ${areaOrder===v?'selected':''}>${t}</option>`).join('')}
 </select>${icon('down')}</label>`;
}
const seal=`<span class="seal" aria-hidden="true">${icon('shrine')}<b>訪問済</b></span>`;
let toastTimer;
function toast(msg,undo){
 clearTimeout(toastTimer);const el=$('#toast');
 el.innerHTML=esc(msg)+(undo?'<button type="button">元に戻す</button>':'');el.hidden=false;
 if(undo)el.querySelector('button').onclick=()=>{el.hidden=true;undo()};
 toastTimer=setTimeout(()=>el.hidden=true,undo?5300:2700);
}
function storeRecord(s,r){
 const records=s.world?(state.overseas??={}):state.records;
 if(r.visited||r.want||r.note)records[s.uid]=r;
 else delete records[s.uid];
 persist();repaint();
}
function changeRecord(s,r,msg){
 const old=record(s);storeRecord(s,r);
 toast(msg,()=>{storeRecord(s,old||{});toast('変更を元に戻しました')});
}
function setVisit(s){
 const old=record(s),on=!old.visited;
 changeRecord(s,{note:old.note||'',want:false,visited:on,day:on?today():''},on?s.title+'を訪問済みにしました':s.title+' の訪問を取り消しました');
}
function fromLink(){
 // URLのフラグメントはブラウザでだけ扱う。読み込み済みのリンクで編集・取消を上書きしない。
 const q=new URLSearchParams(location.hash.slice(1));
 const s=allSpots.get(q.get('stamp')),day=q.get('day')||'';
 const area=Number(q.get('pref'));
 if(!s&&(!Number.isInteger(area)||!pref(area)))return;
 if(s&&(day===''||isDay(day))){
  const receipt=s.uid+'@'+day;
  if(!state.receipts.includes(receipt)){
   if(!visited(s)){
    state.records[s.uid]={visited:true,day,want:false,note:record(s).note||''};
   }
   state.receipts.push(receipt);
  }
 }
 selected=state.pref=s?s.p:area;persist();
 openSites=new Set([s?.site.id||areaSites(pref(selected))[0]?.id]);
 history.replaceState(null,'',location.pathname+location.search);
}
openSites.add(areaSites(pref(selected))[0]?.id);

// Interactive map. Keep a fixed coordinate space for taps, zooming, panning and the smaller island insets.
const svg=$('#atlasSvg'),sea=$('#sea'),tip=$('#mapTip');
let zoom=1,cx=465,cy=400,drag,swallow=false;
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
function initMap(){
 $('#land').innerHTML=prefectures.map(p=>`<path class="area" id="area${p.id}" role="button" data-p="${p.id}" tabindex="0" d="${p.d}"/>`).join('');
 const outline=prefectures.map(p=>p.d).join('');
 $('#shore').innerHTML=`<path d="${outline}" stroke="#f6fcfa" stroke-width="13" opacity=".44"/><path d="${outline}" stroke="#aed2d2" stroke-width="6" opacity=".5"/><path d="${outline}" stroke="#f8fdfa" stroke-width="3"/>`;
 svg.addEventListener('keydown',e=>{const p=Number(e.target.dataset.p);if(!p)return;
  if(e.key==='Enter'||e.key===' '){e.preventDefault();selectPref(p)}
 });
 svg.addEventListener('focusin',e=>{const p=pref(e.target.dataset.p);if(!p||!e.target.matches(':focus-visible'))return;
  if(zoom>1){cx=p.x;cy=p.y;view()}
  const box=sea.getBoundingClientRect(),m=svg.getScreenCTM(),pt=new DOMPoint(p.x,p.y).matrixTransform(m);
  showTip(p,pt.x-box.x,pt.y-box.y)
 });
 svg.addEventListener('focusout',hideTip);
 svg.addEventListener('pointerleave',hideTip);
 svg.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return;
  const p=e.target.closest('[data-p]');
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx,cy,scale:svg.getScreenCTM().a,moved:false,p:p?.dataset.p};
  swallow=false;
 });
 svg.addEventListener('pointermove',e=>{
  if(drag&&e.pointerId===drag.id){
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(Math.hypot(dx,dy)>7){
    drag.moved=true;hideTip();swallow=true;
    if(zoom>1){svg.setPointerCapture(e.pointerId);cx=drag.cx-dx/drag.scale;cy=drag.cy-dy/drag.scale;view(true)}
   }
   return;
  }
  if(e.pointerType==='touch')return;
  const p=pref(e.target.closest('[data-p]')?.dataset.p);
  if(!p){hideTip();return}
  const b=sea.getBoundingClientRect();showTip(p,e.clientX-b.x,e.clientY-b.y);
 });
 function release(){drag=null;setTimeout(()=>swallow=false,250)}
 svg.addEventListener('pointerup',release);svg.addEventListener('pointercancel',release);
 svg.addEventListener('click',e=>{
  const p=e.target.closest('[data-p]')?.dataset.p;
  if(!swallow&&p)selectPref(Number(p));
 });
 $('#zoomIn').onclick=()=>{if(zoom===1){cx=pref(selected).x;cy=pref(selected).y}zoom=Math.min(5,zoom*(mobile.matches?2:1.65));view()};
 $('#zoomOut').onclick=()=>{zoom=zoom===5?(mobile.matches?4:4.492125):Math.max(1,zoom/(mobile.matches?2:1.65));if(zoom<1.01)zoom=1;view()};
 $('#zoomFit').onclick=()=>{zoom=1;view()};
 new ResizeObserver(()=>{hideTip();view()}).observe(sea);
}
function showTip(p,x,y){
 tip.textContent=p.name+'　'+(p.sites.length?p.sites.length+'件':'登録なし');
 tip.hidden=false;tip.style.left=clamp(x-tip.offsetWidth/2,5,sea.clientWidth-tip.offsetWidth-5)+'px';
 tip.style.top=(y<55?y+20:y-50)+'px';
}
function hideTip(){tip.hidden=true}
function view(panning=false){
 const w=930/zoom,h=800/zoom;
 cx=clamp(cx,w/2,930-w/2);cy=clamp(cy,h/2,800-h/2);
 svg.setAttribute('viewBox',[cx-w/2,cy-h/2,w,h].join(' '));
 sea.classList.toggle('zoomed',zoom>1);
 $('#zoomIn').disabled=zoom>=5;$('#zoomOut').disabled=zoom===1;
 if(!panning)drawMarkers();
}
function drawMarkers(){
 const pixel=svg.getScreenCTM()?.a||1;
 const p=pref(selected);
 const k=Math.min(mobile.matches?1.85:1.24,(mobile.matches ? .82 : 1)/Math.max(.2,pixel));
 const marker=$('#marker');
 if(zoom===1)marker.dataset.p=selected;else delete marker.dataset.p;
 marker.setAttribute('transform',`translate(${p.x} ${p.y}) scale(${k})`);
 const nearTop=(p.y-(cy-400/zoom))*pixel<82,nearRight=(cx+465/zoom-p.x)*pixel<95;
 const side=nearRight?-1:1;
 const width=20+p.name.length*15;
 const line=nearTop?27:-52;
 marker.innerHTML=`<circle r="10" fill="#c2482c" opacity=".23"/><circle r="4.5" fill="#b93c22" stroke="white" stroke-width="2"/>
 <g transform="scale(1 ${nearTop?-1:1})"><path fill="#c9472b" stroke="#fffef7" stroke-width="2" d="M0 -3C-6 -13 -17 -23 -17 -34A17 17 0 1 1 17 -34C17 -23 6 -13 0 -3Z"/><circle cy="-34" r="6" fill="#fffef7"/></g>
 <g transform="translate(${side>0?21:-21-width} ${line})"><rect width="${width}" height="32" rx="7" fill="#fffef8" stroke="#e6dccb"/><text font-size="15" font-weight="700" x="${width/2}" text-anchor="middle" y="21.5" fill="#913422">${p.name}</text></g>`;
 const showAll=zoom>1;
 if(showAll){
  const shift=8/Math.max(.3,pixel);
  marker.innerHTML=`<circle r="${shift}" opacity=".24" fill="#b63d2b"/>`;
 }
 const labels=$('#labels');
 labels.innerHTML=showAll?prefectures.map(a=>{
  const small=[11,13,14,17,24,25,26,27,29,30,37,41,42].includes(a.id);
  if(pixel<.89&&small&&a.id!==selected)return '';
  const sz=Math.min(small?10.8:15,(mobile.matches?12:14)/Math.max(.4,pixel));
  return `<text x="${a.x}" y="${a.y+sz*.36}" font-size="${sz}" class="tiny${a.id===selected?' chosen':''}" data-p="${a.id}">${a.short}</text>`
 }).join(''):
 [[1,722,119,'北海道'],[0,721,300,'東北'],[0,682,452,'関東'],[0,447,384,'中部'],[0,330,435,'中国'],[0,277,636,'四国'],[0,112,548,'九州'],[0,411,614,'近畿'],[47,152,351,'沖縄']].map(([id,x,y,name])=>{
  if(id===selected||Math.abs(x-p.x)<94&&Math.abs(y-p.y)<57)return '';
  return `<text x="${x}" y="${y}" ${id?'data-p="'+id+'"':''} font-size="${mobile.matches?23:17}">${name}</text>`
 }).join('');
}
function paintMap(){
 const done=visitedPrefs(),num=progress();
 for(const p of prefectures){
  const el=$('#area'+p.id),active=p.id===selected;
  el.setAttribute('class','area '+(done.has(p.id)?'done':p.sites.length?'has':'none')+(active?' active':''));
  el.setAttribute('aria-label',p.name+'、世界遺産'+p.sites.length+'件'+(done.has(p.id)?'、訪問済み':''));
  el.setAttribute('aria-pressed',String(active));
 }
 $('#progress').innerHTML=`<div class="scoreTitle">${icon('flag')} 訪れた世界遺産</div>
 <div class="score"><strong>${num}</strong><span>/</span><b>${sites.length}</b><small>件</small></div>
 <div class="meter"><i style="width:${num/sites.length*100}%"></i></div>
 <div class="totals"><span><b>${done.size}</b>都道府県</span><span><b>${count(spots)}</b>スポット</span></div>`;
 view();
}
function regionalHash(){
 return focusId?'#spot='+focusId:'#pref='+selected+(town?'&city='+encodeURIComponent(town):'');
}
function showJapan(){
 local=false;town=focusId='';zoom=1;
 openSites=new Set([areaSites(pref(selected))[0]?.id]);
 navigate('map');panel.scrollTop=0;
}
function selectTown(city){
 selectPref(selected,null,true,city);
}
function locate(s){
 selectPref(s.p,s.site.id,true,s.city,s.uid);
}
function selectPref(id,siteId,scroll=true,city='',uid='',push=true){
 const p=pref(id);
 if(!p)return;
 selected=state.pref=id;
 localMap.reset();
 local=p.sites.length>0;
 town=city&&inPref().some(s=>s.city===city)?city:'';
 focusId=uid&&allSpots.get(uid)?.city===town?uid:'';
 const list=groupsHere();
 const first=list.find(s=>s.id===siteId)||list[0];
 openSites=new Set(town?list.map(s=>s.id):[first?.id]);
 persist();hideTip();zoom=1;
 if(local&&push&&location.hash!==regionalHash()){
  history.pushState(null,'',location.pathname+location.search+regionalHash());
 }
 navigate('map',false);panel.scrollTop=0;
 if(!local&&scroll&&mobile.matches)panel.scrollIntoView({block:'start'});
 else window.scrollTo(0,0);
 if(local&&!mobile.matches){
  const target=focusId?panel.querySelector('[data-row="'+focusId+'"]'):siteId&&first!==list[0]?$('#group-'+siteId):null;
  if(target)target.scrollIntoView({block:'nearest'});
 }
}
function paintLocal(){
 const p=pref(selected);
 $('#national').hidden=local;
 $('#regional').hidden=!local;
 if(!local)return;
 const back=focusId?'一覧':town?p.name:'全国';
 $('#breadcrumbs').innerHTML=`<button class="whereBack" data-action="${focusId?'district':town?'region':'japan'}">${icon('down')}${back}</button>
 <strong>${town||p.name}</strong>
 <button class="whereSelect" data-action="pref">${icon('list')}都道府県</button>`;
 localMap.show(p,inPref(),town,focusId);
}
function geoFilter(p){
 const counts=new Map();
 for(const s of inPref())counts.set(s.city,(counts.get(s.city)||0)+1);
 const choices=[...counts].sort((a,b)=>b[1]-a[1]);
 return `<label class="placeFilter">${icon('pin')}<select id="townSelect" aria-label="市区町村で絞り込む">
 <option value="">${p.name}全体</option>${choices.map(([name,n])=>`<option value="${name}" ${town===name?'selected':''}>${name}（${n}）</option>`).join('')}</select>${icon('down')}</label>`;
}
function regionalHead(p,list){
 const active=inPref().filter(inArea);
 const n=new Set(active.map(s=>s.city)).size;
 const label=active.some(s=>s.city.endsWith('区'))?'市区町村':'市町村';
 return `<header class="areaHead"><div class="townBar">${geoFilter(p)}
 <span>${list.length}件の世界遺産 <i>／</i> <b>${active.length}</b>スポット</span></div>
 <div class="areaHint">${town?`<button data-action="${focusId?'district':'region'}">${icon('map')}${focusId?town+'の全スポット':p.name+'全体'}を表示</button>`:`<span>${n}${label} ・ 数字はスポット数</span>`}${list.length>1?areaPicker():''}</div>
 </header>`;
}
function ext(url,label){return `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)}</a>`}
function chip(s){return `<span class="chip ${s.type==='自然遺産'?'natural':s.type==='複合遺産'?'mixed':''}">${s.type}</span>`}
function row(s,mode='map'){
 const r=record(s);
 return `<div class="spot ${r.visited?'been':''}" data-row="${s.uid}" ${mode==='map'&&focusId===s.uid?'aria-current="location"':''}>
 <button class="spotInfo" data-detail="${s.uid}">${thumb(s)}
  <span class="rowText"><b>${s.title}${r.want?icon('mark'):''}</b><small>${esc(s.world?s.country+' ・ '+s.place:mode==='journal'?pref(s.p).name+' '+s.city+' ・ '+s.site.name:address(s))}</small>${spotSummary(s)}
  ${mode==='journal'&&r.note?'<span class="previewNote">'+esc(r.note)+'</span>':''}</span>
 </button>
 ${mode==='map'?`<button class="locate" data-locate="${s.uid}" title="${s.title}の位置" aria-label="${s.title}を地図で見る">${icon('pin')}</button>`:''}
 <button class="toggler" data-toggle="${s.uid}" aria-label="${s.title}${r.visited?'の訪問記録を編集':'を訪問済みにする'}" title="${r.visited?'訪問記録を編集':'訪問済みにする'}">${r.visited?seal:'<span class="uncheck">'+icon('check')+'</span>'}</button></div>`
}
function renderPanel(){
 const p=pref(selected),list=groupsHere();
 const n=list.filter(site=>site.spots.some(s=>inArea(s)&&visited(s))).length;
 panel.innerHTML=(local?regionalHead(p,list):`<header class="prefHero ${selected===29?'nara':'landscape'}">
 <div><span class="region">${icon('pin')}${p.region}${p.id===1||p.region.includes('・')?'':'地方'}</span>
 <h1><button data-action="pref">${p.name}${icon('down')}</button></h1>
 ${list.length>1?`<button data-action="localSites" class="localTally">世界遺産 <b>${list.length}</b> 件 ${icon('list')}</button>`:`<div class="localTally">世界遺産 <b>${list.length}</b> 件</div>`}</div>
 ${list.length?`<button class="explore" data-region="${selected}">${icon('map')}${p.name}の地図${icon('down')}</button>`:''}
 </header>`)+`
 <div class="prefBody">${!local&&list.length>1?`<div class="areaBar"><span>${p.name}の世界遺産</span>${areaPicker()}</div>`:""}${list.length?list.map(site=>{
  const l=site.spots.filter(inArea),c=count(l),open=openSites.has(site.id);
  return `<article class="group ${open?'expanded':''}" id="group-${site.id}">
  <h2><button class="groupTitle" data-group="${site.id}" aria-expanded="${open}" aria-controls="items-${site.id}">
  <span class="thumb groupPhoto">${cardPhoto(site)}</span>
  <span class="groupCopy"><span class="eyebrow">${chip(site)}<span>${site.year}年登録</span></span><strong>${site.name}</strong></span>
  <span class="fraction"><b>${c}</b><span> / </span>${l.length}</span>${icon('down')}</button></h2>
  <div id="items-${site.id}" class="groupBody" ${open?'':'hidden'}>
  <div class="thinMeter"><i style="width:${100*c/l.length}%"></i></div>
  <button class="readGuide" data-view="${site.id}" aria-label="${site.name}の写真と見どころ">${icon('book')}<span>写真と見どころ</span>${icon('down')}</button>
  ${l.map(s=>row(s)).join('')}
  <div class="footnote"><span>${town?town+'の':site.ps.length>1?'県内の':'掲載'}スポット ${l.length}か所</span>${ext('https://whc.unesco.org/en/list/'+site.id+'/','ユネスコの登録情報')}</div>
  </div></article>`
 }).join(''):`<div class="empty"><h2>登録されている世界遺産はありません</h2><p>地図の緑色の都道府県から、次の旅先を選べます。</p><button class="light" data-action="pref">都道府県を選ぶ</button></div>`}
 <div class="prefFooter">${list.length?`<span>${town||p.name}で訪れた世界遺産　${n} / ${list.length}件</span>`:''}<button data-action="settings">数え方と出典</button></div>
 </div>`;
}

function showModal(body,kind=''){
 modal.className=kind;
 modal.innerHTML=`<button class="iconbtn dismiss" aria-label="閉じる" data-action="close">${icon('close')}</button>${body}`;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
 modal.querySelector('.dismiss').focus({preventScroll:true});
}
// 一覧にも推定の根拠の区分を添え、人物名だけが独り歩きしないようにする。
function spotSummary(s){
 const lead=s.guide?.lead;
 return (lead?`<span class="spotLead">${esc(lead)}</span>`:'')+kofunLine(s);
}
function guideStory(s){
 const g=s.guide;
 if(!g)return `<p class="desc">${esc(s.desc)}</p>`;
 const body=g.story||s.desc;
 return `<section class="spotStory">
  <h3>${esc(g.lead)}</h3>
  <p>${esc(body)}</p>
  ${g.look?`<p><b>見どころ</b> ${esc(g.look)}</p>`:''}
  ${g.url?ext(g.url,'解説の出典 ↗'):''}
 </section>`;
}
function kofunLine(s){
 const k=s.kofun;
 return k?`<span class="kofunLine">${esc(k.name)} <span>（${esc(k.status)}）</span></span>`:'';
}
function kofunStory(s){
 const k=s.kofun;
 return `<section class="kofunStory" aria-labelledby="whoTitle">
  ${s.guide?`<strong class="moundLead">${esc(s.guide.lead)}</strong>`:''}
  <div class="kofunHeading"><h3 id="whoTitle">${icon('kofun')}誰のお墓？</h3><span class="kofunStatus">${esc(k.status)}</span></div>
  <div class="kofunName">${esc(k.name)}</div>
  ${k.reading?`<div class="kofunKana">${esc(k.reading)}</div>`:''}
  <p>${esc(k.bio)}</p>
  <h4>墓の主を知る手がかり</h4>
  <p>${esc(k.basis)}${s.desc!==s.site.info?esc(s.desc):''}</p>
  <div class="kofunMore"><details><summary>解説の出典</summary>
   <div>${k.sources.map(([label,url])=>ext(url,label)).join('')}</div></details>
   <button data-kofun="${s.uid}">${icon('list')}古墳と人物の一覧</button>
  </div>
 </section>`;
}
function kofunIndex(current){
 if(!mounds.length)return;
 const areas=[...new Set(mounds.map(s=>s.p))];
 const groups=areas.map(p=>{
  const list=mounds.filter(s=>s.p===p);
  return `<section><h3>${pref(p).name}<small>${list.length}か所</small></h3>
   ${list.map(s=>`<button data-detail="${s.uid}" class="result">${thumb(s)}
    <span><b>${esc(s.title)}</b>${kofunLine(s)}<small>${esc(s.city)}</small></span>${icon('down')}</button>`).join('')}
   </section>`;
 }).join('');
 showModal(`<h2 id="modalTitle">古墳と人物</h2>
  <p>手帖に掲載した${mounds.length}か所の古墳を選ぶと、どんな人の墓と考えられているか、その根拠とともに読めます。</p>
  <div class="kofunNote">「治定」は宮内庁が誰の陵墓かを定めたものです。「陵墓参考地」は皇族の墓の可能性がある場所です。どちらも実際に葬られた人の名前は、考古学的に確定していない場合があります。</div>
  ${groups}<button class="light wide" data-action="close">閉じる</button>`,'kofunIndex');
 if(page==='catalog')setRoute('#kofun');
 if(current){
  const item=modal.querySelector(`[data-detail="${current}"]`);
  item?.focus({preventScroll:true});item?.scrollIntoView({block:'center'});
 }
}
function detail(s){
 if(s.world)return worldDetail(s);
 if(s.kofun&&page==='catalog')setRoute('#kofun='+s.uid);
 else if(s.guide&&page==='catalog')setRoute('#guide='+s.uid);
 const photo=spotPhoto(s);
 showModal(`<div class="placeHead"><a class="photoLink" href="${photo.file}" target="_blank" rel="noopener" aria-label="${esc(photo.caption)}の写真を拡大">${thumb(s,true)}${icon('plus')}</a>
 <div><small>${pref(s.p).name} ${s.city} ・ ${s.site.year}年登録</small><h2 id="modalTitle">${s.title}</h2>
 <div>${esc(s.landmark?'代表地点 · '+s.landmark:s.sub===pref(s.p).name||s.sub===s.city?s.site.type:s.sub)}</div></div></div>
 <div class="spotCredit"><b>${esc(photo.caption)}</b><span>${photoCredit(photo)}</span></div>
 <div class="detailBody">
 <h3><button class="backGuide" data-view="${s.site.id}">${icon('book')}<span>${s.site.name}の写真と見どころ</span>${icon('down')}</button></h3>
 ${s.kofun?kofunStory(s):guideStory(s)}
 <div class="linkrow"><button class="miniLocation" data-locate="${s.uid}">${icon('pin')}地図で見る</button>${ext('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.landmark?s.lat+','+s.lng:s.query),'Google マップ')}${ext('https://whc.unesco.org/en/list/'+s.site.id+'/','ユネスコ')}</div>
 ${recordForm(s)}</div>`,'detail');
 bindRecord(s);
}
function recordForm(s){
 const r=record(s),done=!!r.visited;
 return `<form id="edit">
 <fieldset class="status"><legend>訪問ステータス</legend>
 ${[['none','未訪問'],['want','行きたい'],['visited','訪問済み']].map(([val,name])=>`<label><input type="radio" name="status" value="${val}" ${val===(done?'visited':r.want?'want':'none')?'checked':''}><span>${name}</span></label>`).join('')}</fieldset>
 <label class="entry" id="dayLabel" ${done?'':'hidden'}>訪問日 <small>任意</small>
 <input type="date" name="day" value="${done?r.day:today()}" max="${[today(),r.day||''].sort().pop()}"></label>
 <label class="entry">旅のメモ <small>任意</small><textarea name="note" rows="3" maxlength="600" placeholder="印象に残ったことや、次に見たいもの">${esc(r.note)}</textarea></label>
 <button type="submit" class="primary wide">${icon('check')}記録を保存</button>
 </form>`;
}
function bindRecord(s){
 const form=$('#edit');
 form.onchange=()=>{$('#dayLabel').hidden=form.elements.status.value!=='visited';form.elements.day.disabled=$('#dayLabel').hidden};
 form.onchange();
 form.onsubmit=e=>{
  e.preventDefault();const f=form.elements,mode=f.status.value;
  const next={visited:mode==='visited',want:mode==='want',day:mode==='visited'?f.day.value:'',note:f.note.value.trim()};
  modal.close();changeRecord(s,next,'記録を保存しました');
 };
}
function showPrefs(searchMode=false){
 showModal(`<h2 id="modalTitle">${searchMode?'旅先を検索':'都道府県を選ぶ'}</h2>
 <label class="searchbox">${icon('search')}<input id="finder" type="search" aria-label="都道府県・市区町村・遺産・スポット名・人物名" placeholder="地名・世界遺産・スポット・人物名" autocomplete="off"></label>
 <div id="found"></div>`,'finder');
 const input=$('#finder');
 function draw(){
  const term=clean(input.value),ps=prefectures.filter(p=>clean(p.name+p.kana).includes(term));
  const results=term?spots.filter(s=>s.search.includes(term)):[];
  const towns=new Map();
  if(term)for(const s of spots)if(clean(s.city).includes(term)||clean(pref(s.p).name+s.city)===term)towns.set(s.p+'-'+s.city,s);
  const regs=[...new Set(ps.map(p=>p.region))];
  $('#found').innerHTML=regs.map(reg=>`<h3>${reg}</h3><div class="prefGrid">${ps.filter(p=>p.region===reg).map(p=>`<button data-pref="${p.id}" class="${p.id===selected?'current':p.sites.length?'':'dim'}">${p.short}<small>${p.sites.length||'–'}</small></button>`).join('')}</div>`).join('')+
   (towns.size?`<h3>市区町村</h3><div class="townResults">${[...towns.values()].map(s=>`<button data-municipal="${s.uid}">${icon('pin')}${pref(s.p).name} ${s.city}</button>`).join('')}</div>`:'')+
   (results.length?`<h3>スポット（${results.length}）</h3>${results.map(s=>`<button class="result" ${s.kofun||s.guide?'data-detail':'data-jump'}="${s.uid}">${thumb(s)}<span><b>${s.title}</b><small>${pref(s.p).name} ${s.city} ・ ${s.site.name}</small>${spotSummary(s)}</span></button>`).join('')}`:term&&!ps.length?'<p class="empty">該当する旅先が見つかりませんでした。</p>':'');
 }
 draw();input.oninput=draw;if(searchMode)input.focus();
}
function photoCredit(photo){
 if(photo.source)return ext(photo.source,'国土地理院「全国最新写真」を加工')+' · '+ext('https://www.gsi.go.jp/kikakuchousei/kikakuchousei40182.html','利用規約');
 const {title,who,lic}=photo;
 const src='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(title.replaceAll(' ','_'));
 const link=lic.startsWith('CC BY')?'https://creativecommons.org/licenses/'+(lic.includes('-SA')?'by-sa/':'by/')+lic.split(' ').slice(2).join('/')+'/':lic==='FAL'?'https://artlibre.org/licence/lal/en/':lic.startsWith('CC0')?'https://creativecommons.org/publicdomain/zero/1.0/':src+'#Licensing';
 const credit=ext(src,who)+' · '+ext(photo.licenseUrl||link,lic);
 return lic==='国土交通省'?credit+'<br>Made based on '+ext('https://service.gsi.go.jp/map-photos/','National Land Image Information (Color Aerial Photographs)')+', Ministry of Land, Infrastructure, Transport and Tourism.':credit;
}
function cardPhoto(s,cls=''){
 return `<img src="jp-${s.id}.jpg" class="${cls}" alt="${esc(photos[s.id].caption)}" loading="lazy" decoding="async">`;
}
function overview(site){
 if(!site)return;
 const {id,name,info,ps}=site;
 const done=count(site.spots);
 const list=page==='catalog'?filteredSites():groupsHere();
 const at=list.indexOf(site);
 const pager=at>=0&&list.length>1?`<div class="turnPage"><button data-view="${list[(at-1+list.length)%list.length].id}">${icon('down')} 前の遺産</button><span>${at+1} / ${list.length}</span><button data-view="${list[(at+1)%list.length].id}">次の遺産 ${icon('down')}</button></div>`:'';
 const parts=ps.map(p=>`<section class="locationGroup"><h3><button data-pref="${p}" data-site="${id}">${icon('pin')}${pref(p).name}<span>地図で見る ${icon('map')}</span></button></h3>
 <div class="placeList">${site.spots.filter(s=>s.p===p).map(s=>`<button data-detail="${s.uid}">${thumb(s)}<span class="placeName">${s.title}<small>${s.city}</small>${spotSummary(s)}</span>${visited(s)?'<span class="spotDone" aria-label="訪問済み">'+icon('check')+'</span>':''}${icon('down')}</button>`).join('')}</div></section>`).join('');
 showModal(`<figure class="scene"><a href="jp-${id}.jpg" target="_blank" rel="noopener" aria-label="${esc(photos[id].caption)}の写真を拡大"><img src="jp-${id}.jpg" alt="${esc(photos[id].caption)}"></a>
 <figcaption><b>${esc(photos[id].caption)}</b><span>${photoCredit(photos[id])}</span></figcaption></figure>
 <div class="guideText"><div class="eyebrow">${chip(site)}${site.year}年登録${done?'<em>訪問済み</em>':''}</div>
 <h2 id="modalTitle">${name}</h2>
 <p class="locationNote">${ps.map(p=>pref(p).name).join('・')}</p>
 <p>${info}</p>
 <div class="official">${ext('https://whc.unesco.org/en/list/'+id+'/gallery/','公式写真をもっと見る')}${ext('https://whc.unesco.org/en/list/'+id+'/','ユネスコ登録情報')}</div>
 ${pager}
 <div class="placeCount"><b>訪問スポット</b><span>${done} / ${site.spots.length} か所</span></div>
 ${parts}
 <button data-action="close" class="light wide">閉じる</button></div>`,'guide');
 if(page==='catalog')setRoute('#heritage-'+id);
}
function catalog(){
 $('#catalog').innerHTML=`<div class="sheetInner">
 <div class="catalogHeading"><h1 id="catalogTitle">日本の世界遺産</h1>${mounds.length?`<button data-kofun="">${icon('kofun')}古墳と人物</button>`:''}</div><p class="intro">全国27件の文化遺産と自然遺産。写真を選ぶと、見どころと訪問スポットが開きます。</p>
 <div class="filterbar"><div class="seg">${['すべて','文化遺産','自然遺産','未訪問'].map(t=>`<button data-type="${t}" aria-pressed="${catType===t}">${t}</button>`).join('')}</div>
 <label class="searchbox">${icon('search')}<input aria-label="遺産や人物名で絞り込む" id="catalogSearch" placeholder="地名・世界遺産・スポット・人物名" type="search" value="${esc(catQuery)}"></label></div>
 <div class="catalogMeta"><span id="matchCount" role="status"></span><div class="orderBox" role="group" aria-label="登録年の並び順"><span>登録年</span>
 ${[['old','古い順'],['new','最新順']].map(([v,t])=>`<button data-order="${v}" aria-pressed="${catOrder===v}">${t}</button>`).join('')}</div></div>
 <div id="catalogResults" class="catalogGrid"></div></div>`;
 $('#catalogSearch').oninput=e=>{catQuery=e.target.value;drawCatalog()};drawCatalog();
}
function filteredSites(){
 const q=clean(catQuery);
 return ordered(sites.filter(s=>(catType==='すべて'||catType===s.type||catType==='未訪問'&&!s.spots.some(visited))&&(clean(photos[s.id].caption).includes(q)||s.spots.some(p=>p.search.includes(q)))),catOrder);
}
function drawCatalog(){
 const arr=filteredSites(),num=arr.filter(s=>s.type==='自然遺産').length;
 $('#matchCount').innerHTML=`<b>${arr.length}件</b><span>文化遺産 ${arr.length-num}件 ・ 自然遺産 ${num}件</span>`;
 $('#catalogResults').innerHTML=arr.map(s=>{
  const n=count(s.spots);
  return `<article class="entryCard">
  <button class="mainCard" data-view="${s.id}" aria-label="${s.name}の写真と見どころ">
  <span class="frame${s.id===1593?' aerial':''}">${cardPhoto(s)}${n?'<span class="doneBadge">'+icon('check')+'訪問済み</span>':''}<span class="photoLabel">${esc(photos[s.id].caption)}</span></span>
  <span class="cardContents"><span class="eyebrow">${chip(s)}${s.year}年登録<span class="inspect">詳しく見る ${icon('down')}</span></span>
  <b>${s.name}</b><span class="synopsis">${s.info}</span></span></button>
  <div class="prefLinks">${icon('pin')}${s.ps.map(id=>`<button data-pref="${id}" data-site="${s.id}">${pref(id).name}</button>`).join('')}</div></article>`
 }).join('')||'<div class="empty">条件に合う世界遺産はありません。<br><button data-action="clearFilter" class="light">条件をクリア</button></div>';
}
function journal(){
 const list=(isWorld?international:spots).filter(s=>({訪問済み:visited(s),行きたい:record(s).want,メモ:record(s).note})[journalTab]).sort((a,b)=>(record(b).day||'').localeCompare(record(a).day||''));
 let last='';
 $('#journal').innerHTML=`<div class="sheetInner"><h1 id="journalTitle">旅の記録</h1>
 <p class="intro">${isWorld?`世界版　訪問済み ${count(international)} / ${international.length} 件`:`日本版　世界遺産 ${progress()} / 27 件　·　${visitedPrefs().size} 都道府県　·　${count(spots)} スポット`}</p>
 <div class="filterbar"><div class="seg">${['訪問済み','行きたい','メモ'].map(t=>`<button data-tab="${t}" aria-pressed="${journalTab===t}">${t}</button>`).join('')}</div>
 <button class="plain" data-action="settings">${icon('settings')}データ管理</button></div>
 <div class="recordList">${list.map(s=>{
  const date=format(record(s).day),show=journalTab==='訪問済み'&&date!==last;
  last=date;return (show?`<h3>${icon('calendar')}${date}</h3>`:'')+row(s,'journal')
 }).join('')||`<div class="empty">${icon('book')}<h2>${journalTab==='行きたい'?'行きたい場所はまだありません':journalTab==='メモ'?'メモはまだありません':'訪問の記録はまだありません'}</h2>
 <p>${isWorld?'海外の遺産':'スポット名'}を押すと、訪問日や行きたい場所、メモを残せます。</p><button class="primary" data-go="map">${isWorld?'世界':'日本'}地図を開く</button></div>`}</div>
 <p class="storageInfo">このブラウザに保存されています。別の端末で使うときはデータ管理から書き出してください。</p></div>`;
}
function settings(){
 showModal(`<h2 id="modalTitle">設定とデータ管理</h2>
 <h3>旅の記録</h3><p>訪問日・行きたい場所・メモは、このブラウザ内に保存します。日本版と世界版の記録をまとめて書き出し・読み込みできます。端末間の自動同期はありません。機種変更やブラウザのデータ消去の前に、記録をファイルに書き出してください。</p>
 <div class="pair"><button class="light" data-action="export">${icon('save')}書き出す</button><button class="light" data-action="import">${icon('load')}読み込む</button></div>
 <h3>世界版</h3><p>海外の代表的な${international.length}件を6地域に分けて掲載しています。遺産ごとに1件として記録し、日本版とは別に集計します。登録年には初回の年を、地図には代表地点を表示しています。</p>
 <div class="sources">${ext('https://github.com/tomo-carrer-lab/world-heritage-japan/blob/main/WORLD.md','海外の世界遺産の出典と写真の利用条件')}</div>
 <h3>日本版の数え方</h3><p>1スポットでも訪れると、その世界遺産を訪問済みとして数えます。複数の都道府県にまたがる世界遺産は全国で1件です。地図の色は、実際に訪問を記録した都道府県だけに付きます。</p>
 <p>各遺産の分数は、表示中の都道府県で訪れたスポット数です。複数の見学先や代表的な場所を掲載しているため、公式の構成資産数とは異なる場合があります。公開範囲や拝観の条件は現地の案内をご確認ください。</p>
 <h3>地図の使い方</h3><p>都道府県を選ぶと市区町村ごとのスポット数が表示されます。地名を押すと各スポットの位置と写真が開きます。山地や道などは代表地点で表示します。地図上の点はおおよその位置です。入口や公開範囲は現地の案内をご確認ください。チェックで今日の訪問を記録できます。名前や訪問印を押すと日付の編集や取り消しができます。拡大中は地図をドラッグできます。</p>
 <h3>出典・クレジット</h3><div class="sources">
 ${ext('https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-2026.html','国土交通省「国土数値情報（行政区域データ）」2026年版を加工・簡略化')}
 ${ext('https://creativecommons.org/licenses/by/4.0/deed.ja','行政区域データの利用条件（CC BY 4.0）')}
 ${ext('https://maps.gsi.go.jp/development/ichiran.html','国土地理院「地理院タイル」淡色地図')}
 ${ext('https://leafletjs.com/','地図表示ライブラリ Leaflet')}
 ${ext('https://github.com/tomo-carrer-lab/world-heritage-japan/blob/main/MAP.md','位置情報の出典と地図の見方')}
 ${ext('https://github.com/tomo-carrer-lab/world-heritage-japan/blob/main/PHOTOS.md','世界遺産27件と訪問スポット219か所の写真の出典・利用条件')}
 ${ext('https://www.bunka.go.jp/seisaku/bunkazai/shokai/sekai_isan/ichiran/index.html','文化庁｜日本の世界遺産一覧（2026年登録分まで）')}
 ${ext('https://whc.unesco.org/en/statesparties/jp/','UNESCO World Heritage Centre｜Japan')}
 ${ext('https://www.city.nara.lg.jp/site/world-heritage/3482.html','奈良市｜古都奈良の文化財')}
 ${ext('https://www.pref.nara.lg.jp/ikasu-nara/sekai/index.html','奈良県｜奈良県の世界遺産')}
 ${ext('https://www.kashikoken.jp/asukafujiwara/','奈良県立橿原考古学研究所｜飛鳥・藤原の宮都')}
 ${ext('https://jomon-japan.jp/learn/jomon-sites','縄文遺跡群世界遺産本部｜構成資産一覧')}
 </div><p>地図は ${ext('https://www.naturalearthdata.com/','Natural Earth')} と ${ext('https://github.com/miruky/nihonmap','nihonmap')}（MIT）をもとに加工しました。南西諸島を移動し、一部の離島を省略しています。世界遺産と訪問スポットの写真には Wikimedia Commons と国土地理院の空中写真等を使用しています。奈良県の見出しの挿絵はAIによるイメージです。</p>`,'settings');
}
function exportData(){
 const url=URL.createObjectURL(new Blob([JSON.stringify({format:'heritage-jp/1',...state},null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='世界遺産手帖_'+today()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
let pending;
$('#dataFile').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return;
 try{
  if(file.size>2e6)throw Error();
  const data=JSON.parse(await file.text());
  if(data.format!=='heritage-jp/1')throw Error();
  pending=checkFile(data);
  const ids=[...Object.keys(pending.records),...Object.keys(pending.overseas||{})],overlap=ids.filter(i=>state.records[i]||state.overseas?.[i]).length;
  showModal(`<h2 id="modalTitle">記録の読み込み</h2><p>${ids.length}スポットの記録を追加します。同じ場所の記録（${overlap}件）はファイルの内容で更新されます。ほかの場所の記録は残ります。</p><div class="pair"><button data-action="settings" class="light">キャンセル</button><button data-action="confirmImport" class="primary">読み込む</button></div>`,'settings');
 }catch{pending=null;showModal('<h2 id="modalTitle">ファイルを読み込めません</h2><p>世界遺産手帖で書き出したJSONファイルを選んでください。</p><button class="light" data-action="settings">戻る</button>','settings')}
};
function repaint(){
 if(isWorld){if(page==='map')worldMap();else if(page==='catalog')worldCatalog();else journal();return}
 if(page==='map'){paintLocal();if(!local)paintMap();renderPanel()}else if(page==='catalog')catalog();else journal();
}
function setRoute(hash){
 if(location.hash!==hash)history.replaceState(null,'',location.pathname+location.search+hash);
}
function navigate(to,scroll=true){
 if(modal.open)modal.close();
 page=to;setRoute(isWorld?worldHash():to==='catalog'?'#japan':to==='journal'?'#journal':local?regionalHash():'');
 const active=isWorld&&page==='map'?'worldMap':page;
 for(const el of $$('main>section'))el.hidden=el.id!==active;
 $$('nav button').forEach(b=>b.dataset.go===page?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 repaint();hideTip();
 if(scroll){window.scrollTo(0,0);$('#'+active).scrollTop=0;if(isWorld&&page==='map')$('#worldPanel').scrollTop=0}
}
function localSites(){
 const p=pref(selected);
 showModal(`<h2 id="modalTitle">${p.name}の世界遺産</h2><div class="localSites">${areaSites(p).map(site=>{
  const group=site.spots.filter(inArea);
  return `<button class="result" data-pref="${selected}" data-site="${site.id}"><span class="thumb">${cardPhoto(site)}</span><span><b>${site.name}</b><small>${site.year}年登録 ・ 訪問 ${count(group)} / ${group.length}か所</small></span></button>`
 }).join('')}</div>`,'finder')
}
const actions={japan:showJapan,district:()=>selectTown(town),region:()=>selectTown(''),localSites,clearWorld:()=>{worldType='すべて';worldQuery='';changeArea('')},
 search:()=>{
  if(!isWorld)return showPrefs(true);
  area=country=worldQuery='';worldType='すべて';navigate('catalog');$('#worldSearch').focus();
 },pref:()=>showPrefs(),close:()=>modal.close(),settings,export:exportData,import:()=>$('#dataFile').click(),
 confirmImport:()=>{
  if(!pending)return;
  state={pref:selected,records:{...state.records,...pending.records},overseas:{...state.overseas,...pending.overseas},receipts:[...new Set([...state.receipts,...pending.receipts])]};
  pending=null;modal.close();persist();repaint();toast('記録を読み込みました');
 },
 clearFilter:()=>{catType='すべて';catQuery='';catalog()}
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.edition)switchEdition(d.edition==='world');
 else if(d.go){
  if(isWorld){
   if(d.go==='catalog'&&page==='map'){worldQuery='';worldType='すべて'}
   if(d.go==='map'&&page==='map')area=country='';
   navigate(d.go);
  }else if(d.go==='map')showJapan();else navigate(d.go);
 }
 else if(d.area!==undefined)changeArea(d.area);
 else if(d.world)worldDetail(byWorldId(d.world));
 else if(d.wtype){worldType=d.wtype;worldCatalog()}
 else if(d.worder){worldOrder=d.worder;worldCatalog()}
 else if(d.region)selectPref(Number(d.region));
 else if(d.municipal){const s=allSpots.get(d.municipal);selectPref(s.p,null,true,s.city)}
 else if(d.locate)locate(allSpots.get(d.locate));
 else if(d.action)actions[d.action]();
 else if(d.kofun!==undefined)kofunIndex(d.kofun);
 else if(d.view)overview(byId(d.view));
 else if(d.pref)selectPref(Number(d.pref),Number(d.site));
 else if(d.group){
  const id=Number(d.group),open=!openSites.has(id);
  if(open)openSites.add(id);else openSites.delete(id);
  b.setAttribute('aria-expanded',String(open));
  $('#group-'+id).classList.toggle('expanded',open);
  $('#items-'+id).hidden=!open;
  if(open)b.scrollIntoView({block:'nearest'});
 }
 else if(d.jump)locate(allSpots.get(d.jump));
 else if(d.detail)detail(lookup(d.detail));
 else if(d.toggle){const s=lookup(d.toggle);if(visited(s))detail(s);else setVisit(s)}
 else if(d.order){
  catOrder=d.order;saveOrder();
  $$('.orderBox button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.order===catOrder)));
  drawCatalog();
 }
 else if(d.type){catType=d.type;catalog()}
 else if(d.tab){journalTab=d.tab;journal()}
});
document.addEventListener('change',e=>{
 if(e.target.id==='areaFilter')changeArea(e.target.value);
 else if(e.target.hasAttribute('data-country-filter'))changeArea(area,e.target.value);
});
panel.addEventListener('change',e=>{
 if(e.target.id==='townSelect'){selectTown(e.target.value);return}
 if(e.target.id!=='areaOrder')return;
 areaOrder=e.target.value;saveOrder();
 const list=groupsHere();
 openSites=new Set(town?list.map(s=>s.id):[list[0]?.id]);
 renderPanel();
 $('#areaOrder')?.focus({preventScroll:true});
});
modal.addEventListener('click',e=>{if(e.target===modal){
 const rect=modal.getBoundingClientRect();
 if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)modal.close();
}});
function openRoute(){
 const hash=location.hash,site=byId(hash.match(/^#heritage-(\d+)$/)?.[1]);
 const [route,params]=hash.split('?'),worldSite=byWorldId(route.match(/^#world-(\d+)$/)?.[1]);
 if(international.length&&(['#world','#world-list','#world-journal'].includes(route)||worldSite)){
  setEdition(true);
  const filters=new URLSearchParams(params);
  area=worldAreas.find(([a])=>a===filters.get('region'))?.[0]||'';
  country=countries(withinArea()).find(c=>c===filters.get('country'))||'';
  worldQuery='';worldType='すべて';
  navigate(route==='#world'?'map':route==='#world-journal'?'journal':'catalog');
  if(worldSite)worldDetail(worldSite);
  return;
 }
 setEdition(false);
 const query=new URLSearchParams(hash.slice(1)),s=allSpots.get(query.get('spot'));
 const id=Number(query.get('pref'));
 if(s){selectPref(s.p,s.site.id,true,s.city,s.uid,false);return}
 if(pref(id)&&!query.has('stamp')){selectPref(id,null,true,query.get('city')||'','',false);return}
 local=false;town=focusId='';
 const mound=allSpots.get(query.get('kofun')),guide=allSpots.get(query.get('guide'));
 if(hash==='#japan'||site||hash==='#kofun'||mound?.kofun||guide?.guide){
  catQuery='';catType='すべて';navigate('catalog');
  if(site)overview(site);
  else if(mound?.kofun)detail(mound);
  else if(guide?.guide)detail(guide);
  else if(hash==='#kofun')kofunIndex();
 }else if(hash==='#journal')navigate('journal');
 else{openSites=new Set([areaSites(pref(selected))[0]?.id]);fromLink();navigate('map')}
}
modal.addEventListener('close',()=>{
 if(modal.open)return;
 if(isWorld)setRoute(worldHash());
 else if(page==='catalog')setRoute('#japan');
});
window.addEventListener('hashchange',openRoute);
window.addEventListener('storage',e=>{
 if(e.key!==key||!e.newValue)return;
 try{state=checkFile(JSON.parse(e.newValue));state.pref=selected;repaint()}catch{warnStorage()}
});
initMap();openRoute();
})();
