(function phuketApp(){
'use strict';
const ITEMS=Array.isArray(window.PHUKET_CATALOG)?window.PHUKET_CATALOG:[];
const BY_ID=new Map(ITEMS.map(x=>[x.id,x]));
const SHARE_IDS=Array.isArray(window.PHUKET_SHARE_IDS)?window.PHUKET_SHARE_IDS:[];
const SHARE_CODE=new Map(SHARE_IDS.map((id,index)=>[id,index]));
const SHARE_AREAS=["all","karon","patong","town","bangtao","rawai","central","north","panwa"];
const SHARE_EPOCH=Date.UTC(2020,0,1),DAY_MS=86400000;
const AREAS=[
{id:"all",name:"Anywhere in Phuket",lat:7.886,lon:98.383},
{id:"karon",name:"Karon / Kata",lat:7.845,lon:98.297},
{id:"patong",name:"Patong",lat:7.895,lon:98.296},
{id:"town",name:"Phuket Town",lat:7.884,lon:98.390},
{id:"bangtao",name:"Bang Tao / Kamala",lat:7.994,lon:98.307},
{id:"rawai",name:"Rawai / Nai Harn",lat:7.788,lon:98.326},
{id:"central",name:"Kathu / Central",lat:7.907,lon:98.366},
{id:"north",name:"Airport / North",lat:8.109,lon:98.313},
{id:"panwa",name:"Cape Panwa",lat:7.815,lon:98.404}];
const AREA=new Map(AREAS.map(x=>[x.id,x]));
const DAYS=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],KEY="phuket-explore-first-v1",PHOTOS_KEY="phuket-explore-media-v1";
const INITIAL={page:"explore",stay:"all",hotel:"",days:5,start:"",saved:[],plan:{},conditions:{}};
function E(x){return String(x===undefined||x===null?"":x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
const $=id=>document.getElementById(id),areaName=id=>AREA.get(id)?.name||(id==="islands"?"Island excursions":"Anywhere in Phuket");
const unique=x=>[...new Set(x)];
let state=structured(INITIAL),filter={kind:"do",category:"all",area:"all",weather:"all",search:""},selectedDay=0,toastTimer;
let sharedPreview=false,ownDraft=null,shareError="";
let media={};
try{const m=JSON.parse(localStorage.getItem(PHOTOS_KEY)||"{}");if(m&&typeof m==="object")media=m}catch(_){}
function structured(x){return JSON.parse(JSON.stringify(x))}
function normalise(o){
const x=o&&typeof o==="object"?o:{};
const days=[3,5,7].includes(Number(x.days))?Number(x.days):5;
const plan={};if(x.plan&&typeof x.plan==="object")for(let i=0;i<days;i++){const a=x.plan[i];plan[i]=Array.isArray(a)?unique(a.filter(id=>typeof id==="string"&&BY_ID.has(id))).slice(0,24):[]}
const conditions={};for(let i=0;i<days;i++)conditions[i]=x.conditions?.[i]==="rainy"?"rainy":"sunny";
return {page:["explore","day","trip"].includes(x.page)?x.page:"explore",stay:AREA.has(x.stay)?x.stay:"all",hotel:typeof x.hotel==="string"?x.hotel.slice(0,120):"",days,start:"",saved:Array.isArray(x.saved)?unique(x.saved.filter(id=>typeof id==="string"&&BY_ID.has(id))):[],plan,conditions,...(typeof x.start==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x.start)?{start:x.start}:{})};
}
// Compact versioned sharing format. Stable activity numbers come from share-codebook.js.
function crc16(bytes){
 let crc=0xffff;
 for(const byte of bytes){crc^=byte<<8;for(let k=0;k<8;k++)crc=crc&0x8000?((crc<<1)^0x1021)&0xffff:(crc<<1)&0xffff}
 return crc;
}
function packShare(snapshot=state){
 if(SHARE_IDS.length>255||new Set(SHARE_IDS).size!==SHARE_IDS.length)throw Error("Sharing codebook is invalid.");
 const x=normalise(snapshot),b=[80,1,x.days,SHARE_AREAS.indexOf(x.stay)];
 if(b[3]<0)throw Error("Unknown stay area.");
 let date=0;
 if(x.start){
  const parsed=Date.parse(x.start+"T00:00:00Z");
  if(!Number.isFinite(parsed)||new Date(parsed).toISOString().slice(0,10)!==x.start)throw Error("Invalid trip start date.");
  date=Math.round((parsed-SHARE_EPOCH)/DAY_MS)+1;
  if(date<1||date>65535)throw Error("Choose a travel date from 2020 onwards.");
 }
 b.push(date>>8,date&255);
 let rainyMask=0;for(let i=0;i<x.days;i++)if(x.conditions[i]==="rainy")rainyMask|=1<<i;
 b.push(rainyMask);
 const saved=unique([...x.saved,...Object.values(x.plan).flat()]);
 if(saved.length>255)throw Error("Too many saved activities to share.");
 b.push(saved.length);
 for(const id of saved){const n=SHARE_CODE.get(id);if(n===undefined)throw Error("Sharing unavailable for a newly added activity.");b.push(n)}
 for(let i=0;i<x.days;i++){
  const ids=x.plan[i]||[];if(ids.length>24)throw Error("Too many stops on a day.");
  b.push(ids.length);
  for(const id of ids){const n=SHARE_CODE.get(id);if(n===undefined)throw Error("Sharing unavailable for a newly added activity.");b.push(n)}
 }
 const crc=crc16(b);b.push(crc>>8,crc&255);
 return btoa(String.fromCharCode(...b)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function unpackShare(encoded){
 if(typeof encoded!=="string"||encoded.length>1000||!/^[A-Za-z0-9_-]{16,1000}$/.test(encoded))throw Error("Invalid share link.");
 const binary=atob(encoded.replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(encoded.length/4)*4,"="));
 const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));
 if(bytes.length<13||bytes.length>500)throw Error("Unexpected share data size.");
 const got=(bytes[bytes.length-2]<<8)|bytes[bytes.length-1];
 if(crc16(bytes.slice(0,-2))!==got)throw Error("Share link is incomplete or damaged.");
 let at=0;const limit=bytes.length-2;
 const next=()=>{if(at>=limit)throw Error("Share link is truncated.");return bytes[at++]};
 if(next()!==80||next()!==1)throw Error("This itinerary uses an unsupported link version.");
 const days=next(),area=next(),date=next()*256+next(),mask=next(),savedCount=next();
 if(![3,5,7].includes(days)||!SHARE_AREAS[area]||(mask>>days)!==0||savedCount>SHARE_IDS.length)throw Error("Invalid itinerary data.");
 const saved=[],plan={},conditions={};
 const lookup=()=>{const code=next();if(code>=SHARE_IDS.length)throw Error("Unknown activity code.");return SHARE_IDS[code]};
 for(let i=0;i<savedCount;i++){const id=lookup();if(BY_ID.has(id)&&!saved.includes(id))saved.push(id)}
 for(let i=0;i<days;i++){
  conditions[i]=mask&(1<<i)?"rainy":"sunny";
  const count=next();if(count>24)throw Error("Too many activities in a shared day.");
  plan[i]=[];
  for(let j=0;j<count;j++){const id=lookup();if(BY_ID.has(id)&&!plan[i].includes(id))plan[i].push(id)}
 }
 if(at!==limit)throw Error("Unexpected data at end of link.");
 const start=date?new Date(SHARE_EPOCH+(date-1)*DAY_MS).toISOString().slice(0,10):"";
 return normalise({stay:SHARE_AREAS[area],days,start,saved,plan,conditions,page:"trip"});
}
function stripShareLink(){
 const url=new URL(location.href);url.searchParams.delete("p");url.hash="";
 history.replaceState(null,"",url.pathname+url.search);
}
function adoptShare(){
 if(!sharedPreview)return;
 const hasExisting=(ownDraft?.saved?.length||0)>0||Object.values(ownDraft?.plan||{}).some(day=>day.length);
 if(hasExisting&&!confirm("Replace the trip saved on this device with this shared copy? To keep both, copy a snapshot link for your original trip first."))return;
 sharedPreview=false;ownDraft=null;stripShareLink();store();render();
 notify("Saved as your own trip on this device. Copy a new link after making changes.");
}
function restoreOwnTrip(){
 if(!sharedPreview)return;
 state=normalise(ownDraft||INITIAL);sharedPreview=false;ownDraft=null;stripShareLink();render();
 notify("Your original saved trip is back.");
}
function shareBanner(){
 if(shareError)return '<div class="callout" style="margin-bottom:18px">That shared itinerary could not be opened. Your saved trip is safe. <button class="btn sm" data-dismiss-share>Dismiss</button></div>';
 if(!sharedPreview)return "";
 return '<div class="tip-banner" style="margin-bottom:20px"><strong>Viewing a shared itinerary.</strong> This is a snapshot, and your existing saved trip is untouched. You can explore or edit this copy, then decide whether to keep it on this device.<div class="row wrap" style="margin-top:11px"><button class="btn primary sm" data-adopt-share>Use as my trip</button><button class="btn sm" data-restore-trip>Return to my saved trip</button></div></div>';
}
try{const raw=localStorage.getItem(KEY);if(raw)state=normalise(JSON.parse(raw))}catch(_){state=normalise(INITIAL)}
try{
 const url=new URL(location.href),fragment=url.hash.match(/^#p=([A-Za-z0-9_-]+)$/);
 let imported=null;
 if(fragment)imported=unpackShare(fragment[1]);
 else {
  const legacy=url.searchParams.get("p");
  if(legacy){if(legacy.length>7000)throw Error("Link too large.");imported=normalise(JSON.parse(atob(legacy)))}
 }
 if(imported){ownDraft=structured(state);state=normalise({...imported,page:"trip"});sharedPreview=true}
}catch(e){shareError=String(e.message||e)}
function store(){
 if(sharedPreview)return; // Opening a shared link must never overwrite an existing local draft.
 try{localStorage.setItem(KEY,JSON.stringify(state))}catch(_){notify("Browser storage is unavailable. Copy your trip link to keep it.")}
}
function notify(message){const t=$("toast");if(!t)return;t.textContent=message;t.classList.remove("hidden");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.add("hidden"),3600)}
function maps(query){return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(query)}
function mapLink(item){const q=item.area==="any"?(item.mapQuery+" near "+(state.hotel||areaName(state.stay))+", Phuket Thailand"):item.mapQuery;return maps(q)}
function dateOf(i){if(!state.start)return null;const d=new Date(state.start+"T12:00:00Z");if(!Number.isFinite(d.getTime()))return null;d.setUTCDate(d.getUTCDate()+i);return d}
function dateLabel(i){const d=dateOf(i);return d?d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}):"Flexible date"}
function available(item,i){if(!item.openDays||!item.openDays.length)return true;const d=dateOf(i);return !d||item.openDays.includes(d.getUTCDay())}
function daysText(item){return item.openDays?.map(n=>DAYS[n]).join(" · ")||"Check venue hours"}
function weatherMatch(item,condition){if(!condition||condition==="all")return true;return item.weather==="any"||(condition==="sunny"&&item.weather==="sunny")||(condition==="rainy"&&item.weather==="rainy")}
function weatherLabel(x){return x.weather==="rainy"?"☔ Indoor-friendly":x.weather==="sunny"?"☀️ Outdoors":"🌤️ Flexible"}
function iconFor(x){return ({try:"🥭",seven:"🏪",souvenir:"🎁",essential:"🧴"})[x.kind]||({"Beaches":"🏖️","Islands":"⛵","Markets":"🏮","Family":"🎡","Culture":"🏛️","Wellness":"💆","Views":"🌅","Food & cafés":"🍜","Shopping":"🛍️","Wildlife":"🐘"})[x.category]||"🌴"}
function galleryOf(item){
 const seen=new Set();const local=(window.PHUKET_PHOTOS?.[item.id]||[]).filter(p=>typeof p.url==="string"&&/^\.\/assets\/photos\/[a-z0-9-]+\.webp$/.test(p.url)&&secureUrl(p.source)&&secureUrl(p.licenseUrl)&&p.creator&&p.caption).map(p=>({...p,credit:p.creator,provider:"Original source"}));const remote=[...(item.gallery||[]),...(item.photo?[item.photo]:[])].filter(p=>Array.isArray(p)&&p[0]&&p[1]&&p[2]&&!seen.has(p[0])&&seen.add(p[0])).map(p=>{
 const f=encodeURIComponent(p[0].replaceAll(" ","_")),m=/^CC BY(-SA)? ([234]\.0)$/.exec(p[2]);
 return {url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+f+"?width=800",source:"https://commons.wikimedia.org/wiki/File:"+f,credit:p[1],license:p[2],licenseUrl:m?"https://creativecommons.org/licenses/by"+(m[1]?"-sa":"")+"/"+m[2]+"/":p[2]==="CC0 1.0"?"https://creativecommons.org/publicdomain/zero/1.0/":"",caption:p[3]||item.title,provider:"Wikimedia Commons"};
 });
 const sources=new Set(local.map(p=>p.source));return [...local,...remote.filter(p=>!sources.has(p.source))];
}
function photoOf(item){return galleryOf(item)[0]||null}
function picture(item){const p=photoOf(item);return '<div class="card-image">'+(p?'<img loading="lazy" decoding="async" src="'+E(p.url)+'" alt="'+E(p.caption)+'" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>'+iconFor(item)+'</span><a class="img-note" target="_blank" rel="noopener noreferrer" title="'+E(p.credit+" · "+p.license)+'" href="'+E(p.source)+'">Photo credit ↗</a>':'<span aria-label="No verified photograph yet">'+iconFor(item)+'</span>')+'</div>'}
function gallery(a){const ps=galleryOf(a);return ps.length?'<div class="guide-gallery" tabindex="0" aria-label="Swipe through photos">'+ps.map(p=>'<figure><div class="gallery-frame"><img loading="lazy" decoding="async" src="'+E(p.url)+'" alt="'+E(p.caption)+'" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>Photo unavailable</span></div><figcaption><strong>'+E(p.caption)+'</strong><br><a href="'+E(p.source)+'" target="_blank" rel="noopener noreferrer">'+E(p.credit)+'</a> · '+(p.licenseUrl?'<a href="'+E(p.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+E(p.license)+'</a>':E(p.license))+' · '+E(p.provider||"Photo source")+(p.modified?' · '+E(p.modified):'')+'</figcaption></figure>').join("")+'</div>'+(ps.length>1?'<p class="note">Swipe for '+ps.length+' photos →</p>':""):'<div class="big-image guide-placeholder">'+iconFor(a)+'<span>Photo coming soon</span></div>'}
const AFF=window.PHUKET_AFFILIATES||{providers:[],tours:{}};
function secureUrl(raw){try{const u=new URL(raw);return u.protocol==="https:"&&!u.username&&!u.password?u.href:""}catch(_){return ""}}
function bookingLinks(item){if(!AFF.tours?.[item.id]&&!AFF.providers?.some(p=>p.links?.[item.id]))return [];return (AFF.providers||[]).filter(p=>p.enabled&&typeof p.name==="string").map(p=>{let url=p.links?.[item.id]||"";if(!url&&typeof p.urlTemplate==="string"&&p.urlTemplate)url=p.urlTemplate.replaceAll("{query}",encodeURIComponent(item.title+" Phuket")).replaceAll("{id}",encodeURIComponent(item.id));if(typeof url!=="string"||/[{}]/.test(url))return null;url=secureUrl(url);return url?{name:p.name,url}:null}).filter(Boolean)}
function bookingBlock(a){const styles=AFF.tours?.[a.id]||[],links=bookingLinks(a);if(!styles.length&&!links.length)return "";return '<section class="guide-section booking-section"><h3>Explore tour options</h3>'+(styles.length?'<ul>'+styles.map(s=>'<li>'+E(s)+'</li>').join("")+'</ul>':"")+(links.length?'<p class="note">Affiliate disclosure: we may earn a commission if you book through these links.</p><div class="row wrap">'+links.map(l=>'<a class="btn primary" href="'+E(l.url)+'" target="_blank" rel="sponsored noopener noreferrer">View on '+E(l.name)+' ↗</a>').join("")+'</div>':'<a class="btn" href="'+E("https://www.google.com/search?q="+encodeURIComponent(a.title+" Phuket tours"))+'" target="_blank" rel="noopener noreferrer">Compare tours ↗</a><p class="note">Independent search; no affiliate links configured yet.</p>')+'<p class="note">Check availability, prices and inclusions with the operator. Nothing is booked here.</p></section>'}
function guideDetails(a){const g=a.guide||{},duration=g.duration||(a.pace==="full"?"Full day":a.pace==="half"?"Half day":"Flexible stop");const section=(title,items,ordered=false)=>items?.length?'<section class="guide-section"><h3>'+title+'</h3><'+(ordered?"ol":"ul")+'>'+items.map(x=>'<li>'+E(x)+'</li>').join("")+'</'+(ordered?"ol":"ul")+'></section>':"";return '<p class="guide-duration"><strong>Time to allow:</strong> '+E(duration)+'</p>'+section("Highlights",g.highlights)+section("Typical itinerary",g.steps,true)+(g.steps?.length?'<p class="note">Example only. Stops and order vary by operator and conditions.</p>':"")+(g.tip?'<section class="guide-section"><h3>Good to know</h3><p>'+E(g.tip)+'</p></section>':"")+bookingBlock(a)+(g.sources?.length?'<details class="guide-sources"><summary>Research & further reading</summary><ul>'+g.sources.filter(s=>secureUrl(s[1])).map(s=>'<li><a target="_blank" rel="noopener noreferrer" href="'+E(s[1])+'">'+E(s[0])+' ↗</a></li>').join("")+'</ul></details>':"")}
function watchPhotos(){}
const TRIED_KEY="phuket-seven-tried-v1";let tried=new Set();try{const v=JSON.parse(localStorage.getItem(TRIED_KEY)||"[]");if(Array.isArray(v))tried=new Set(v.filter(id=>BY_ID.get(id)?.kind==="seven"))}catch(_){}
function toggleTried(id){if(BY_ID.get(id)?.kind!=="seven")return;if(tried.has(id))tried.delete(id);else tried.add(id);try{localStorage.setItem(TRIED_KEY,JSON.stringify([...tried]))}catch(_){}render();notify(tried.has(id)?"Added to your 7-Eleven discoveries":"Marked as not tried")}
const TEMPLATES=window.PHUKET_DAY_TEMPLATES||[];
function templatePanel(inDay=false){return '<section class="template-section"><div class="section-heading"><div><div class="eyebrow">Ready-made inspiration</div><h3>Sample day itineraries</h3><p class="muted small">Pick a starting point, then make it your own.</p></div></div><div class="template-grid">'+TEMPLATES.map(t=>'<article class="panel template-card">'+picture(BY_ID.get(t.ids[0]))+'<div class="template-body"><h3>'+E(t.title)+'</h3><p>'+E(t.summary)+'</p><p class="note">'+t.ids.map(id=>E(BY_ID.get(id)?.title)).join(" · ")+'</p><button class="btn sm" data-template="'+E(t.id)+'" data-template-mode="'+(inDay?"apply":"save")+'">'+(inDay?"Add to Day "+(selectedDay+1):"Save these ideas")+'</button></div></article>').join("")+'</div></section>'}
function useTemplate(id,mode){const t=TEMPLATES.find(x=>x.id===id);if(!t)return;if(mode==="apply"){const excluded=t.ids.filter(id=>!available(BY_ID.get(id),selectedDay));const ids=t.ids.filter(id=>!excluded.includes(id)),existing=state.plan[selectedDay]||[];if(unique([...existing,...ids]).length>24){notify("Too many stops for one day.");return}if(existing.length&&!confirm("Add these ideas to the existing day? Your current stops will be kept."))return;state.plan[selectedDay]=unique([...existing,...ids]);state.saved=unique([...state.saved,...ids]);if(t.weather!=="any")state.conditions[selectedDay]=t.weather;store();render();notify(excluded.length?"Added available stops. Skipped market on the wrong day.":"Added template to Day "+(selectedDay+1))}else{state.saved=unique([...state.saved,...t.ids]);store();render();notify("Template ideas saved. Choose when to plan them.")}}
function isSaved(id){return state.saved.includes(id)}
function plannedCount(){return Object.values(state.plan).reduce((sum,a)=>sum+(a?.length||0),0)}
function render(){
$("intro").classList.toggle("hidden",state.page!=="explore");
document.querySelectorAll("[data-nav]").forEach(b=>b.classList.toggle("active",b.dataset.nav===state.page));
const badge=$("header-count");if(badge)badge.textContent=plannedCount();
$("main").innerHTML=shareBanner()+(state.page==="explore"?renderExplore():state.page==="day"?renderDay():renderTrip());
watchPhotos();
}
function kinds(){return [{key:"do",label:"🌴 Things to do"},{key:"try",label:"🥭 Food & drinks"},{key:"seven",label:"🏪 7-Eleven must-tries"},{key:"souvenir",label:"🎁 Souvenirs"},{key:"essential",label:"🧴 Holiday essentials"}]}
function categories(){return unique(ITEMS.filter(x=>x.kind===filter.kind).map(x=>x.category)).sort()}
function exploreItems(){return ITEMS.filter(x=>{
if(x.kind!==filter.kind)return false;
if(filter.category!=="all"&&x.category!==filter.category)return false;
if(filter.area!=="all"&&x.area!==filter.area&&x.area!=="any"&&x.area!=="islands")return false;
if(!weatherMatch(x,filter.weather))return false;
const terms=(x.title+" "+x.description+" "+x.category+" "+areaName(x.area)).toLowerCase();return !filter.search||terms.includes(filter.search.toLowerCase())
}).sort((a,b)=>Number(isSaved(b.id))-Number(isSaved(a.id))||Number(a.area===state.stay)-Number(b.area===state.stay)||a.title.localeCompare(b.title))}
function card(item){
const saved=isSaved(item.id),photos=galleryOf(item);
return '<article class="panel card"><div>'+picture(item)+'</div><div class="card-body">'+
'<div class="card-meta">'+E(item.category.toUpperCase())+' · '+E(item.area==="any"?"ANY AREA":areaName(item.area).toUpperCase())+'</div>'+
'<h3 class="card-title"><button class="title-link" data-detail="'+E(item.id)+'">'+E(item.title)+'</button></h3>'+
'<p class="card-desc">'+E(item.description)+'</p>'+
'<div class="row wrap"><span class="badge">'+E(weatherLabel(item))+'</span>'+(item.openDays?'<span class="badge">'+E(daysText(item))+'</span>':"")+'</div>'+
(item.kind==="seven"?'<button class="btn tried-btn '+(tried.has(item.id)?"saved":"")+'" data-tried="'+E(item.id)+'" aria-pressed="'+tried.has(item.id)+'">'+(tried.has(item.id)?"✓ Tried it":"○ Mark as tried")+'</button>':"")+(photos.length>1?'<p class="note">'+photos.length+' photos · open details</p>':"")+'<div class="card-actions"><button class="btn sm '+(saved?"saved":"")+'" data-save="'+E(item.id)+'">'+(saved?"♥ Saved":"♡ Save idea")+'</button><button class="btn sm primary" data-add="'+E(item.id)+'">+ Day</button><button class="btn sm icon" data-detail="'+E(item.id)+'" aria-label="Details for '+E(item.title)+'">Details</button></div></div></article>';
}
function renderExplore(){
const list=exploreItems(),cats=categories();
const typeButtons=kinds().map(x=>'<button class="chip '+(filter.kind===x.key?"active":"")+'" data-kind="'+x.key+'" aria-pressed="'+(filter.kind===x.key)+'">'+x.label+' <span class="count">'+ITEMS.filter(z=>z.kind===x.key).length+'</span></button>').join("");
return '<section><div class="section-heading"><div><div class="eyebrow">Discover before you decide</div><h2>What would you love to do?</h2><p>Browse and save your favourites. We will plan around your choices, not the other way around.</p></div><button class="btn" data-nav="trip">♥ My saved ideas ('+state.saved.length+')</button></div>'+
'<div class="panel filters"><div class="filter-row">'+typeButtons+'</div>'+
'<div class="filter-row"><input class="filter-field search" type="search" id="explore-search" placeholder="Search beaches, markets, desserts, family days…" value="'+E(filter.search)+'" aria-label="Search Phuket ideas">'+
'<div class="select-wrap"><label for="filter-area">Area</label><select class="filter-field" id="filter-area"><option value="all">All areas</option>'+AREAS.filter(x=>x.id!=="all").map(x=>'<option value="'+x.id+'" '+(filter.area===x.id?"selected":"")+'>'+E(x.name)+'</option>').join("")+'</select></div>'+
'<div class="select-wrap"><label for="filter-weather">Weather</label><select class="filter-field" id="filter-weather"><option value="all">Any weather</option><option value="sunny" '+(filter.weather==="sunny"?"selected":"")+'>☀️ Sunny / outdoor</option><option value="rainy" '+(filter.weather==="rainy"?"selected":"")+'>☔ Rainy / indoor</option></select></div></div>'+
'<div class="filter-row"><span class="small muted">Categories</span><button class="chip '+(filter.category==="all"?"active":"")+'" data-cat="all">All</button>'+cats.map(c=>'<button class="chip '+(filter.category===c?"active":"")+'" data-cat="'+E(c)+'">'+E(c)+'</button>').join("")+'</div></div>'+
'<div class="row wrap" style="justify-content:space-between;margin-bottom:12px"><p class="muted small" id="results-count">'+list.length+' ideas to explore</p><button class="btn sm ghost" data-nav="day">Plan a day →</button></div>'+
(filter.kind==="seven"?'<div class="seven-progress panel"><strong>7-Eleven challenge</strong><span>'+tried.size+' of '+ITEMS.filter(x=>x.kind==="seven").length+' discoveries tried</span><progress value="'+tried.size+'" max="'+ITEMS.filter(x=>x.kind==="seven").length+'"></progress><p class="note">Checklist stays in this browser. Check ingredients, allergens and halal certification; availability varies.</p></div>':"")+(filter.kind==="do"&&!filter.search&&filter.category==="all"&&filter.area==="all"&&filter.weather==="all"?templatePanel():"")+'<div class="cards" id="catalog-grid">'+list.map(card).join("")+'</div>'+(list.length?"":'<div class="panel empty"><h3>No matches yet</h3><p>Try another category, area or search.</p><button class="btn" data-clear-filters>Clear filters</button></div>')+'</section>';
}
function settings(){
return '<aside class="panel builder-settings"><div class="eyebrow">Your trip settings</div><h3>Make it yours</h3>'+
'<div class="field"><label for="stay">Where are you based?</label><select id="stay">'+AREAS.map(x=>'<option value="'+x.id+'" '+(state.stay===x.id?"selected":"")+'>'+E(x.name)+'</option>').join("")+'</select><button class="btn sm ghost" data-use-location type="button">📍 Use my location (optional)</button><small id="location-status">Only used after you give permission, and only to suggest the nearest area within Phuket.</small></div>'+
'<div class="field"><label for="hotel">Hotel name (optional)</label><input id="hotel" placeholder="Your hotel or landmark" maxlength="120" autocomplete="off" value="'+E(state.hotel)+'"><small>For your reference; location is based on the area above, not a live hotel lookup.</small>'+(state.hotel?'<a class="small" href="'+E(maps(state.hotel+" Phuket Thailand"))+'" target="_blank" rel="noopener noreferrer">Check hotel on Google Maps ↗</a>':"")+'</div>'+
'<div class="field"><label>How many days?</label><div class="button-group">'+[3,5,7].map(n=>'<button data-days="'+n+'" aria-pressed="'+(state.days===n)+'">'+n+' days</button>').join("")+'</div></div>'+
'<div class="field"><label for="start">First day (optional)</label><input type="date" id="start" value="'+E(state.start)+'"><small>Add dates to avoid closed night markets.</small></div>'+
'<div class="note">No paid Maps API, automatic location tracking or account required. Weather options are scenarios, not forecasts.</div></aside>';
}
function dayControls(){
return '<div class="day-tabs" role="group" aria-label="Choose holiday day">'+Array.from({length:state.days},(_,i)=>'<button class="'+(selectedDay===i?"active":"")+'" data-day="'+i+'">Day '+(i+1)+(dateOf(i)?' · '+E(DAYS[dateOf(i).getUTCDay()]):"")+'</button>').join("")+'</div>';
}
function stopRow(id,i,index){
const a=BY_ID.get(id);if(!a)return "";
const flag=available(a,i)?"":'<span class="badge">⚠ Check market day</span>';
return '<div class="stop"><span class="stop-num">'+(index+1)+'</span><div class="stop-main"><h4>'+E(a.title)+'</h4><p>'+E(a.category)+' · '+E(areaName(a.area))+' · '+E(weatherLabel(a))+' '+flag+'</p></div><div class="stop-actions"><button class="btn sm" data-detail="'+E(id)+'">Info'+(bookingLinks(a).length?' / book':'')+'</button><button class="btn sm" data-move="'+E(id)+'" data-to="'+i+'" data-dir="-1" '+(index===0?"disabled":"")+' title="Move earlier">↑</button><button class="btn sm" data-move="'+E(id)+'" data-to="'+i+'" data-dir="1" '+(index===(state.plan[i]?.length||0)-1?"disabled":"")+' title="Move later">↓</button><button class="btn sm" data-remove="'+E(id)+'" data-from="'+i+'" aria-label="Remove '+E(a.title)+'">✕</button></div></div>';
}
function weatherToggle(i){return '<div class="button-group" role="group" aria-label="Weather options for day '+(i+1)+'"><button data-condition="sunny" data-cond-day="'+i+'" aria-pressed="'+(state.conditions[i]!=="rainy")+'">☀️ Sunny ideas</button><button data-condition="rainy" data-cond-day="'+i+'" aria-pressed="'+(state.conditions[i]==="rainy")+'">☔ Rainy ideas</button></div>'}
function recommend(i){
const taken=new Set(state.plan[i]||[]),dayWeather=state.conditions[i]||"sunny";
const list=ITEMS.filter(a=>a.kind==="do"&&!taken.has(a.id)&&available(a,i));
const score=a=>{
let p=0;if(state.saved.includes(a.id))p+=80;
if(state.stay!=="all"){if(a.area===state.stay)p+=35;else if(a.area==="islands")p+=8;else if(a.area==="any")p+=7}
if(weatherMatch(a,dayWeather))p+=25;else p-=40;
if(a.openDays&&dateOf(i))p+=10;
if(a.pace==="full"&&(state.plan[i]||[]).some(id=>BY_ID.get(id)?.pace==="full"))p-=40;
if(a.category==="Markets"&&dateOf(i))p+=12;
return p;
};return list.sort((a,b)=>score(b)-score(a)||a.title.localeCompare(b.title)).slice(0,8);
}
function dayPanel(i){
const picks=state.plan[i]||[],weather=state.conditions[i]||"sunny";
const full=picks.some(id=>BY_ID.get(id)?.pace==="full");
const suggestions=recommend(i).slice(0,6);
return '<section class="panel day-panel"><div class="eyebrow">Day '+(i+1)+' · '+E(dateLabel(i))+'</div><h3>Your day, your pace</h3>'+
'<p class="muted small">Start with one main experience, then add an evening market, food stop or something relaxing if you feel like it.</p>'+
'<div style="margin:12px 0 16px">'+weatherToggle(i)+'</div>'+
templatePanel(true)+'<h3 style="font-size:18px">Your picks <span class="muted">('+picks.length+')</span></h3>'+
(picks.length?'<div class="day-stops">'+picks.map((id,j)=>stopRow(id,i,j)).join("")+'</div>':'<div class="tip-banner"><strong>Nothing scheduled.</strong> Explore first and add what you love, or choose from the ideas below. We won’t fill your day automatically.</div>')+
(full&&picks.length>1?'<div class="callout">You have a full-day outing plus extra plans. Consider leaving the evening open.</div>':"")+
'<div class="row wrap" style="margin:15px 0"><button class="btn primary sm" data-nav="explore">+ Explore more</button><a href="'+E(maps((state.hotel||areaName(state.stay))+" Phuket Thailand"))+'" target="_blank" rel="noopener noreferrer" class="btn sm">View area on Google Maps ↗</a></div>'+
'<div class="divider" style="height:1px;background:#dbe8df;margin:15px 0"></div>'+
'<h3 style="font-size:18px">Ideas for '+(weather==="rainy"?"a rainy":"a sunny")+' day</h3>'+
'<p class="note">Based on your area, saved favourites and '+(state.start?"your actual dates":"flexible opening days")+'. These are suggestions, not bookings or a live weather forecast.</p>'+
'<div class="suggest-list">'+suggestions.map(a=>'<div class="suggest-row"><div><strong>'+E(a.title)+'</strong><div class="muted">'+E(areaName(a.area))+' · '+E(a.category)+(state.saved.includes(a.id)?" · ♥ Saved":"")+'</div></div><div class="row"><button class="btn sm" data-detail="'+E(a.id)+'">Info</button><button class="btn sm primary" data-add-direct="'+E(a.id)+'" data-target-day="'+i+'">Add</button></div></div>').join("")+'</div>'+
'<p class="note" style="margin:15px 0 0">For boat days, check wind and sea conditions. Outdoor activities can be unsafe even when the forecast simply says “showers”.</p></section>';
}
function renderDay(){
return '<section><div class="section-heading"><div><div class="eyebrow">Turn ideas into a day out</div><h2>Plan a day in Phuket</h2><p>Browse first, pick what excites you, then arrange the day. No strict hourly timetable.</p></div><button class="btn" data-nav="explore">✨ Back to Explore</button></div>'+
'<div class="builder-grid"><div>'+dayControls()+dayPanel(selectedDay)+'</div>'+settings()+'</div></section>';
}
function describeTripDay(i){
const a=(state.plan[i]||[]).map(id=>BY_ID.get(id)).filter(Boolean);
const main=a.find(x=>x.pace==="full"||x.pace==="half")||a[0];
return '<article class="panel trip-day"><div class="row" style="justify-content:space-between"><span class="day-number">DAY '+(i+1)+' · '+E(dateLabel(i))+'</span><button class="btn sm" data-open-day="'+i+'">Edit day ↗</button></div><h3>'+E(main?.title||"Your day is open")+'</h3>'+(a.length?'<ul>'+a.map(x=>'<li>'+E(x.title)+(available(x,i)?"":' <span class="badge">Check opening day</span>')+'</li>').join("")+'</ul>':'<p class="muted small">Discover a few ideas and add what interests you.</p>')+'</article>';
}
function unplanned(){const placed=new Set(Object.values(state.plan).flat());return state.saved.filter(id=>!placed.has(id))}
function renderTrip(){
const extras=unplanned(),filled=plannedCount();
return '<section><div class="section-heading"><div><div class="eyebrow">Your Phuket adventure</div><h2>My trip at a glance</h2><p>A loose plan built from the places, foods and experiences you choose.</p></div><button class="btn" data-nav="explore">+ Discover more</button></div>'+
'<div class="tip-banner"><strong>'+state.saved.length+' saved ideas · '+filled+' planned stops.</strong> Your choices stay in this browser. “Copy snapshot link” creates a portable copy; editing it later generates a different link.</div>'+
'<div class="trip-tools plan-toolbar"><button class="btn primary" data-build>✨ Build from saved ideas</button><button class="btn" data-share>🔗 Copy snapshot link</button><button class="btn" data-copy>📋 Copy itinerary</button><button class="btn" data-print>🖨️ Print</button><button class="btn ghost" data-clear-trip>Clear trip</button></div>'+
'<div class="builder-grid"><div><div class="plan-overview">'+Array.from({length:state.days},(_,i)=>describeTripDay(i)).join("")+'</div>'+
'<section class="panel day-panel" style="margin-top:18px"><h3 style="font-size:19px">Saved ideas not yet scheduled ('+extras.length+')</h3>'+
(extras.length?'<div class="row wrap" style="gap:8px">'+extras.map(id=>'<button class="chip" data-add="'+E(id)+'">'+E(BY_ID.get(id).title)+' +</button>').join("")+'</div>':'<p class="muted small">Save some inspiring ideas in Explore, or enjoy the flexible space in your trip.</p>')+'</section></div>'+settings()+'</div></section>';
}
function navigate(page){state.page=page;store();render();window.scrollTo?.({top:0,behavior:"smooth"})}
function saveIdea(id){if(!BY_ID.has(id))return;state.saved=isSaved(id)?state.saved.filter(x=>x!==id):[...state.saved,id];store();render();notify(isSaved(id)?"Saved to your ideas ♥":"Removed from saved ideas")}
function addToDay(id,i){
if(!BY_ID.has(id)||i<0||i>=state.days)return;
const arr=state.plan[i]||(state.plan[i]=[]);if(arr.includes(id)){notify("Already on Day "+(i+1));return}
if(arr.length>=24){notify("A day already has 24 stops. Remove one before adding more.");return}
arr.push(id);if(!state.saved.includes(id))state.saved.push(id);
store();$("details").open&&$("details").close();render();notify(BY_ID.get(id).title+" added to Day "+(i+1));
}
function detail(id,mode="details"){
const a=BY_ID.get(id);if(!a)return;
const dayOptions=Array.from({length:state.days},(_,i)=>'<option value="'+i+'" '+(selectedDay===i?"selected":"")+' >Day '+(i+1)+' · '+E(dateLabel(i))+'</option>').join("");
const heading=mode==="choose"?"Choose a day for "+a.title:a.title;
$("dialog-content").innerHTML='<div class="dialog-body">'+
'<div class="dialog-head"><div><div class="eyebrow">'+(mode==="choose"?"Add to your itinerary":E(a.category))+'</div><h2>'+E(heading)+'</h2></div><button class="btn icon sm" data-close aria-label="Close dialog">✕</button></div>'+
(mode==="choose"?"":gallery(a))+
'<p>'+E(a.description)+'</p>'+(mode==="choose"?"":guideDetails(a))+
'<p class="muted small">'+E(areaName(a.area))+' · '+E(weatherLabel(a))+(a.openDays?" · Usually "+E(daysText(a)):"")+' · '+(a.pace==="full"?"Full day":a.pace==="half"?"Allow half a day":"Flexible stop")+'</p>'+
(a.openDays?'<div class="callout">Market days are based on published schedules and can change. Check before travelling.</div>':"")+
'<div class="field" style="margin-top:16px"><label for="pick-day">Add to which day?</label><select id="pick-day">'+dayOptions+'</select></div>'+
'<div class="actions"><button class="btn primary" data-confirm-add="'+E(id)+'">+ Add to selected day</button><button class="btn" data-save="'+E(id)+'">'+(isSaved(id)?"♥ Saved":"♡ Save for later")+'</button><a class="btn" href="'+E(mapLink(a))+'" rel="noopener noreferrer" target="_blank">Find on Google Maps ↗</a></div>'+
'<p class="note" style="margin-top:14px">Maps opens a search. It does not verify this venue, travel time or its opening hours.</p></div>';
$("details").showModal();
}
function setDays(n){if(![3,5,7].includes(n))return;if(n<state.days){for(let i=n;i<7;i++){delete state.plan[i];delete state.conditions[i]}}state.days=n;selectedDay=Math.min(selectedDay,n-1);store();render()}
function move(id,day,delta){const a=state.plan[day]||[],i=a.indexOf(id),j=i+delta;if(i<0||j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];store();render()}
function remove(id,day){state.plan[day]=(state.plan[day]||[]).filter(x=>x!==id);store();render();notify("Removed from Day "+(day+1)+". Still in saved ideas.")}
function build(){
const saved=state.saved.map(id=>BY_ID.get(id)).filter(Boolean);
if(!saved.length){notify("Save a few ideas in Explore first. Then we can build around them.");return}
const placed=new Set(Object.values(state.plan).flat());const remaining=saved.filter(x=>!placed.has(x.id));
const candidateScore=(a,day)=>{
const curr=(state.plan[day]||[]).map(id=>BY_ID.get(id)).filter(Boolean);
const heavyweight=curr.some(x=>x.kind==="do"&&x.pace==="full");
const mainCount=curr.filter(x=>x.kind==="do"&&(x.pace==="full"||x.pace==="half")).length;
let score=-(curr.length*20)-mainCount*35;
if(a.kind==="do")score+=45;if(a.kind!=="do")score-=5;
if(a.pace==="full"&&curr.length)score-=90;
if(heavyweight&&a.kind==="do")score-=65;
if(a.area===state.stay&&state.stay!=="all")score+=18;
if(curr.some(x=>x.area===a.area&&a.area!=="any"))score+=26;
if(!weatherMatch(a,state.conditions[day]||"sunny"))score-=60;
if(!available(a,day))score-=200;
return score;
};
remaining.sort((a,b)=>(a.kind==="do"?0:1)-(b.kind==="do"?0:1)||(a.pace==="full"?-1:0)-(b.pace==="full"?-1:0));
let added=0;
for(const a of remaining){
let possible=Array.from({length:state.days},(_,day)=>({day,score:candidateScore(a,day)})).filter(o=>available(a,o.day)&&(state.plan[o.day]||[]).length<4);
if(a.pace==="full")possible=possible.filter(o=>!(state.plan[o.day]||[]).some(id=>BY_ID.get(id)?.pace==="full"));
possible.sort((a,b)=>b.score-a.score||a.day-b.day);
if(!possible.length)continue;
const day=possible[0].day;(state.plan[day]||(state.plan[day]=[])).push(a.id);added++;
}
store();render();notify(added?("Added "+added+" saved idea"+(added===1?"":"s")+" across your trip."):"Your saved ideas are already placed, or need manual scheduling.");
}
function itineraryText(){
const lines=["My Phuket trip ("+state.days+" days)","Stay area: "+areaName(state.stay),state.start?"Starting: "+state.start:"Dates: flexible",""];
for(let i=0;i<state.days;i++){lines.push("Day "+(i+1)+" · "+dateLabel(i)+" ("+(state.conditions[i]==="rainy"?"rainy option":"sunny option")+")");const arr=state.plan[i]||[];if(!arr.length)lines.push("  Free day");else for(const id of arr){const a=BY_ID.get(id);if(a)lines.push("  • "+a.title+" — "+areaName(a.area)+(available(a,i)?"":" (check opening day)"))}lines.push("")}
lines.push("Always confirm weather, opening hours and marine safety. Created with Phuket Your Way.");return lines.join("\n");
}
async function clipboard(text){try{await navigator.clipboard.writeText(text);return true}catch(_){return false}}
async function share(){
 try{
  const token=packShare(state),url=new URL(location.href);
  url.search="";url.hash="p="+token;
  if(await clipboard(url.toString()))notify("Snapshot link copied! It works on another device without an account.");
  else notify("Copy blocked by your browser. Try Copy itinerary.");
 }catch(e){notify(e.message||"Could not create share link.")}
}
function locationPick(){
if(!navigator.geolocation){notify("This browser does not offer location access. Choose your Phuket area manually.");return}
notify("Requesting permission to use your current location…");
navigator.geolocation.getCurrentPosition(({coords})=>{
const lat=coords.latitude,lon=coords.longitude;
if(lat<7.68||lat>8.26||lon<98.18||lon>98.53){notify("You're not currently within Phuket. Choose your stay area manually.");return}
const rad=d=>d*Math.PI/180;
const hav=a=>{const dLat=rad(a.lat-lat),dLon=rad(a.lon-lon);return 2*6371*Math.asin(Math.sqrt(Math.sin(dLat/2)**2+Math.cos(rad(lat))*Math.cos(rad(a.lat))*Math.sin(dLon/2)**2))};
const nearest=AREAS.filter(x=>x.id!=="all").sort((a,b)=>hav(a)-hav(b))[0];state.stay=nearest.id;store();render();notify("Nearest suggested area: "+nearest.name+". You can change it anytime.");
},()=>notify("Location unavailable or permission declined. Choose an area manually."),{enableHighAccuracy:false,timeout:9000,maximumAge:600000});
}
function delegatedClick(e){
const t=e.target,hit=sel=>t.closest(sel);
let a;
if(hit("[data-adopt-share]")){adoptShare();return}
if(hit("[data-restore-trip]")){restoreOwnTrip();return}
if(hit("[data-dismiss-share]")){shareError="";stripShareLink();render();return}
if(a=hit("[data-nav]")){navigate(a.dataset.nav);return}
if(a=hit("[data-kind]")){filter.kind=a.dataset.kind;filter.category="all";filter.area="all";filter.weather="all";filter.search="";render();return}
if(a=hit("[data-cat]")){filter.category=a.dataset.cat;render();return}
if(a=hit("[data-tried]")){toggleTried(a.dataset.tried);return}
 if(a=hit("[data-template]")){useTemplate(a.dataset.template,a.dataset.templateMode);return}
 if(a=hit("[data-save]")){saveIdea(a.dataset.save);return}
if(a=hit("[data-detail]")){detail(a.dataset.detail);return}
if(a=hit("[data-add]")){detail(a.dataset.add,"choose");return}
if(a=hit("[data-confirm-add]")){addToDay(a.dataset.confirmAdd,Number($("pick-day")?.value||0));return}
if(a=hit("[data-close]")){$("details").close();return}
if(a=hit("[data-days]")){setDays(Number(a.dataset.days));return}
if(a=hit("[data-day]")){selectedDay=Number(a.dataset.day);render();return}
if(a=hit("[data-open-day]")){selectedDay=Number(a.dataset.openDay);navigate("day");return}
if(a=hit("[data-add-direct]")){addToDay(a.dataset.addDirect,Number(a.dataset.targetDay));return}
if(a=hit("[data-condition]")){state.conditions[Number(a.dataset.condDay)]=a.dataset.condition;store();render();return}
if(a=hit("[data-remove]")){remove(a.dataset.remove,Number(a.dataset.from));return}
if(a=hit("[data-move]")){move(a.dataset.move,Number(a.dataset.to),Number(a.dataset.dir));return}
if(hit("[data-use-location]")){locationPick();return}
if(hit("[data-build]")){build();return}
if(hit("[data-share]")){share();return}
if(hit("[data-copy]")){clipboard(itineraryText()).then(ok=>notify(ok?"Itinerary copied.":"Copy unavailable; try printing."));return}
if(hit("[data-print]")){window.print();return}
if(hit("[data-clear-trip]")){if(confirm("Clear the day plans? Your saved ideas will remain.")){state.plan={};store();render();notify("Trip cleared. Saved ideas kept.")}return}
if(hit("[data-clear-filters]")){filter={kind:"do",category:"all",area:"all",weather:"all",search:""};render();return}
}
function delegatedChange(e){
const t=e.target;if(t.id==="filter-area"){filter.area=t.value;render()}
else if(t.id==="filter-weather"){filter.weather=t.value;render()}
else if(t.id==="stay"){state.stay=AREA.has(t.value)?t.value:"all";store();render()}
else if(t.id==="hotel"){state.hotel=t.value.slice(0,120);store();render()}
else if(t.id==="start"){state.start=t.value;store();render()}
}
function delegatedInput(e){const t=e.target;if(t.id==="explore-search"){const start=t.selectionStart,end=t.selectionEnd;filter.search=t.value;render();const n=$("explore-search");n?.focus();try{n?.setSelectionRange(start,end)}catch(_){}}else if(t.id==="hotel"){state.hotel=t.value.slice(0,120);store()}}
document.addEventListener("click",delegatedClick);document.addEventListener("change",delegatedChange);document.addEventListener("input",delegatedInput);
$("details").addEventListener("click",e=>{if(e.target===$("details"))$("details").close()});
render();
window.__phuketTest={bookingLinks,galleryOf,useTemplate,items:ITEMS,area:AREAS,state:()=>structured(state),normalise,available,weatherMatch,recommend,build,addToDay,remove,move,dateOf,open:id=>detail(id),setState:s=>{state=normalise(s);render()},render,saveIdea,itineraryText,exploreItems,photoOf,packShare,unpackShare,isSharedPreview:()=>sharedPreview,adoptShare,restoreOwnTrip};
})();
