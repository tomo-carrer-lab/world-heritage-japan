'use strict';
// The base layer is optional. The silhouettes, point coordinates and photos ship with the app.
function createHeritageMap({selectTown,detail,spotPhoto,visited,esc}){
 const box=document.getElementById('cityCanvas');
 const overlay=document.getElementById('callouts');
 const controls=document.querySelector('.localControls');
 let map,districts,tiles,region,places,city,focus,groups,bounds,markers=[],lastView='',preview;
 let raf=0;
 function decode(line){
  let n=0,shift=0;const deltas=[];
  for(let i=0;i<line.length;i++){
   const v=line.charCodeAt(i)-63;
   n|=(v&31)<<shift;
   if(v>=32){shift+=5;continue}
   deltas.push(n&1?~(n>>1):n>>1);n=shift=0;
  }
  return deltas;
 }
 function init(){
  map=L.map(box,{zoomControl:false,attributionControl:false,preferCanvas:true,
   zoomSnap:.1,zoomDelta:1,minZoom:4,maxZoom:18,zoomAnimation:false,fadeAnimation:false,
   maxBounds:[[15,116],[52,160]],maxBoundsViscosity:.8,scrollWheelZoom:'center',wheelPxPerZoomLevel:110});
  tiles=L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png',{
   noWrap:true,minZoom:4,maxZoom:18,updateWhenIdle:true,keepBuffer:1,
   attribution:'国土地理院「地理院タイル」'
  }).addTo(map);
  const retry=document.createElement('button');
  retry.id='tileNotice';retry.textContent='背景地図を再読込';retry.hidden=true;
  box.parentElement.append(retry);
  tiles.on('load',()=>{retry.hidden=!!box.querySelector('img.leaflet-tile-loaded')});
  tiles.on('tileload',()=>{retry.hidden=true});
  retry.onclick=()=>{retry.hidden=true;tiles.redraw()};
  districts=L.layerGroup().addTo(map);
  L.control.scale({metric:true,imperial:false,maxWidth:75,position:'bottomleft'}).addTo(map);
  map.on('move',()=>{if(!raf)raf=requestAnimationFrame(position)});
  map.on('moveend',position);
  controls.addEventListener('click',e=>{
   const action=e.target.closest('button')?.dataset.local;
   if(action==='in')map.zoomIn();
   if(action==='out')map.zoomOut();
   if(action==='fit')fit(true);
  });
  new ResizeObserver(()=>{
   if(!box.clientWidth)return;
   map.invalidateSize({pan:false,animate:false});
   fit();
  }).observe(box);
 }
 function drawDistricts(){
  districts.clearLayers();
  bounds=L.latLngBounds([]);
  const isWide=[1,13,46,47].includes(region.id);
  for(const [name,rings] of Object.entries(areaRings[region.id])){
   const polygons=rings.map(line=>{
    const coords=decode(line);
    const path=[];let y=0,x=0;
    for(let i=0;i<coords.length;i+=2){
     y+=coords[i];x+=coords[i+1];path.push([y/1e5,x/1e5]);
    }
    const b=L.latLngBounds(path);
    if(!isWide||region.id===1&&b.getEast()<146||b.getSouth()>35.45&&region.id===13||
       groups.has(name)&&groups.get(name).some(s=>b.pad(.05).contains([s.lat,s.lng])))bounds.extend(b);
    return [path];
   });
   const active=city?name===city:groups.has(name);
   const layer=L.polygon(polygons,{
    weight:active?1.45:.75,smoothFactor:.6,
    color:active?'#317763':'#7ba195',opacity:city ? .46 : .82,
    fillColor:active?'#6db798':'#dde9d9',fillOpacity:city ? (active ? .09 : .32) : (active ? .74 : .79),
    interactive:!city&&active
   }).addTo(districts);
   if(!city&&active){
    layer.on('click',()=>selectTown(name));
    layer.on('mouseover',()=>layer.setStyle({fillOpacity:.94}));
    layer.on('mouseout',()=>layer.setStyle({fillOpacity:.74}));
   }
  }
  places.forEach(s=>bounds.extend([s.lat,s.lng]));
 }
 function fit(clear=false){
  if(!region||!box.clientWidth)return;
  if(clear)preview=null;
  const w=box.clientWidth,compact=w<575;
  const area=city?L.latLngBounds(markers.map(m=>m.ll)):bounds;
  const x=city?Math.min(w*.312,175):Math.min(w*.278,135);
  const top=compact?23:54,bottom=compact?68:92;
  if(preview){
   map.setView([preview.lat,preview.lng],16,{animate:false});
  }else{
   map.fitBounds(area,{paddingTopLeft:[x,top],paddingBottomRight:[x,bottom],maxZoom:city?15.3:11.5,animate:false});
  }
  position();
 }
 function addLabels(){
  overlay.replaceChildren();
  const connectors=document.createElementNS('http://www.w3.org/2000/svg','svg');
  connectors.setAttribute('aria-hidden','true');
  overlay.append(connectors);
  markers=[];
  function add(s,group){
   const label=group?s.city:s.title;
   const number=group?group.length:0;
   const key=group?s.city:s.uid;
   const btn=document.createElement('button');
   btn.className=group?'cityPoint':'sitePoint';
   if(group)btn.dataset.city=key;else btn.dataset.place=key;
   const done=group?group.every(visited):visited(s);
   if(done)btn.classList.add('recorded');
   if(!group&&s.uid===focus)btn.setAttribute('aria-current','location');
   btn.setAttribute('aria-label',group?label+'の'+number+'スポットを表示':s.title+'の詳細を開く');
   btn.title=label;
   btn.innerHTML=group?`<span>${label}</span><b>${number}</b>`:
    `<img src="${spotPhoto(s).file}" alt=""><span>${esc(label)}</span>`;
   btn.onclick=()=>group?selectTown(s.city):detail(s);
   const g=document.createElementNS('http://www.w3.org/2000/svg','g');
   g.innerHTML='<path class="under"/><path class="line"/><circle r="5"/>';
   connectors.append(g);
   g.querySelector('circle').onclick=btn.onclick;
   btn.onfocus=btn.onmouseenter=()=>g.classList.add('lit');
   btn.onblur=btn.onmouseleave=()=>g.classList.remove('lit');
   if(!group&&s.uid===focus)g.classList.add('selectedPoint');
   overlay.append(btn);
   markers.push({ll:L.latLng(s.lat,s.lng),btn,g,paths:g.querySelectorAll('path'),dot:g.querySelector('circle')});
  }
  if(city){for(const s of groups.get(city))add(s)}
  else for(const list of groups.values()){
   // Anchor the municipality at a real stop near the centre of its group, not in open water.
   const centre=L.latLngBounds(list.map(s=>[s.lat,s.lng])).getCenter();
   const distance=s=>centre.distanceTo([s.lat,s.lng]);
   add(list.reduce((a,b)=>distance(a)<distance(b)?a:b),list);
  }
 }
 function position(){
  if(raf)cancelAnimationFrame(raf);
  raf=0;
  const w=box.clientWidth,h=box.clientHeight;
  if(!w||!h||!region)return;
  const visible=[];
  for(const m of markers){
   const p=map.latLngToContainerPoint(m.ll);
   m.x=p.x;m.y=p.y;
   const show=m.x>=0&&m.x<=w&&m.y>=0&&m.y<=h;
   m.btn.hidden=!show;m.g.style.display=show?'':'none';
   if(show)visible.push(m);
  }
  // Keep both columns in geographic order. Leader lines terminate at the exact map point.
  visible.sort((a,b)=>a.x-b.x||a.y-b.y);
  const n=visible.length;
  const maxPerSide=Math.max(Math.floor((h-60)/43),Math.ceil(n/2));
  const ideal=visible.filter(m=>m.x<w*.5).length;
  const left=n>=2?Math.min(n-Math.ceil(n*.39),Math.max(Math.ceil(n*.39),ideal)):ideal;
  const cut=Math.max(n-maxPerSide,Math.min(left,maxPerSide));
  const sides=[visible.slice(0,cut),visible.slice(cut)];
  const step=Math.min(w<500?45:54,(h-57)/Math.max(...sides.map(a=>a.length),1));
  overlay.classList.toggle('packed',step<41);
  for(const m of visible){m.bw=m.btn.offsetWidth;m.bh=m.btn.offsetHeight}
  sides.forEach((side,right)=>{
   side.sort((a,b)=>a.y-b.y||a.x-b.x);
   // Distribute labels above and below a cluster without reversing their order.
   const blocks=[];
   side.forEach((m,i)=>{
    let q={sum:m.y-step*i,len:1};
    while(blocks.length){
     const a=blocks[blocks.length-1];
     if(a.sum/a.len<=q.sum/q.len)break;
     blocks.pop();q.sum+=a.sum;q.len+=a.len;
    }
    blocks.push(q);
   });
   let k=0;
   for(const a of blocks){
    const y=Math.min(h-49-step*(side.length-.5),Math.max(6+step/2,a.sum/a.len));
    for(let j=0;j<a.len;j++){side[k].cy=y+k*step;k++}
   }
   for(const m of side){
    const {x,y,bw,bh,cy}=m;
    const gap=Math.min(103,w*.13);
    const offset=Math.min(w/2-bw-5,Math.max(8,(right?w-x:x)-gap-bw));
    const bx=right?w-bw-offset:offset;
    const tx=right?bx:bx+bw;
    const path='M'+x+','+y+' L'+Math.round(tx)+','+Math.round(cy);
    m.paths.forEach(p=>p.setAttribute('d',path));
    m.dot.setAttribute('cx',x);m.dot.setAttribute('cy',y);
    m.btn.style.transform='translate('+Math.round(bx)+'px,'+Math.round(cy-bh/2)+'px)';
   }
  });
  controls.querySelector('[data-local=in]').disabled=map.getZoom()>=map.getMaxZoom();
  controls.querySelector('[data-local=out]').disabled=map.getZoom()<=map.getMinZoom();
 }
 function show(p,items,town,uid){
  if(!map)init();
  region=p;places=items;city=town;focus=uid;
  groups=new Map();
  for(const s of places){
   if(!groups.has(s.city))groups.set(s.city,[]);
   groups.get(s.city).push(s);
  }
  const key=[p.id,city,uid].join('/');
  box.classList.toggle('street',!!city);
  map.invalidateSize({animate:false,pan:false});
  if(key!==lastView)drawDistricts();
  addLabels();
  if(key!==lastView){preview=items.find(s=>s.uid===uid);fit()}
  else position();
  lastView=key;
 }
 return {show,reset(){lastView=''}};
}
