
const siteBase="https://dybe66.github.io/startklaar/v2/";
function shareLink(path,label) {
  const text=encodeURIComponent(label+" "+siteBase+"#/"+path);
  return `<a class="btn btn-secondary" href="https://wa.me/?text=${text}" target="_blank" rel="noopener">Deel via WhatsApp</a>`;
}
function shareAdvice(pkg) {
  return shareLink("product/"+pkg.id+"/"+(pkg.id==="basis"?"warm-hout":"licht-rustig")+(STATE.aiRenovation?"/renovatie":""),pkg.name);
}
function stylePage(id) {
  const styles=id?[DATA.styles[id]]:Object.values(DATA.styles);
  return `<h1>${id?styles[0].name:"Kies je eigen stijl"}</h1>
    <div class="grid-2">${styles.map(st=>`<article class="card">
    <img class="card-img" src="${st.roomImg}" alt="Voorbeeldkamer ${st.name}">
    <h2>${st.name}</h2><p>${st.desc}</p>
    <div class="actions">${id?`<a class="btn btn-primary" href="#/product/basis/${id}">Basis € 499</a>
      <a class="btn btn-secondary" href="#/product/compleet/${id}">Compleet € 699</a>
      ${shareLink("stijl/"+id,st.name)}`:`<a class="btn btn-primary" href="#/stijl/${st.id}">Bekijk deze stijl</a>`}</div>
    </article>`).join("")}${id?`<div><h2>Gratis bezorgd</h2><p>Je kiest straks zelf je pakket. Bij Compleet krijg je ook beddengoed en accessoires.</p>
    <a href="#/ai-hulp">Welk pakket past bij mijn kamer?</a></div>`:""}</div>`;
}
function costPage() {
  const products=DATA.packages.basis.items.map(x=>getFurnitureById(x.id));
  const sum=products.reduce((v,f)=>v+f.price,0);
  return `<h1>Wat kost een studentenkamer inrichten?</h1>
    <p>Alle prijzen zijn inclusief btw en bezorging in Den Bosch, Eindhoven en Tilburg.</p>
    <section class="grid-2 section">
    <div class="card"><h2>Zelf losse meubels kiezen</h2>
    ${products.map(f=>`<p><a href="#/qr-paspoort/${f.id}">${f.name}</a> · ${eur(f.price)}</p>`).join("")}
    <strong>Voorbeeldtotaal ${eur(sum)}</strong><p>Hier komt nog een matras bij. Dat zit alleen bij onze pakketten.</p></div>
    <div class="card"><h2>Een compleet ingerichte kamer</h2>
    <h3>Basis · € 499</h3><p>${DATA.packages.basis.summary}</p>
    <h3>Compleet · € 699</h3><p>${DATA.packages.compleet.summary}</p>
    <p>WSD Boxtel kan je pakket voor € 119 extra opknappen met watergedragen lak. Zelf afhalen in Boxtel geeft € 25 korting per bestelling.</p>
    <a class="btn btn-primary" href="#/ai-hulp">Start de keuzehulp</a></div></section>
    <h2>Zekerheid bij je aankoop</h2><p>12 maanden garantie en 14 dagen bedenktijd. Retourneren in Boxtel is gratis. Ophalen kost € 49.</p>
    <a href="#/bezorgen">Bekijk de bezorgopties</a>`;
}
const landing=()=>`<h1>Je eerste studentenkamer</h1><p>Vanuit je welkomstmail kun je direct de kosten bekijken of een stijl kiezen. Basis kost € 499 en Compleet € 699, gratis bezorgd in onze drie steden.</p><div class="actions"><a class="btn btn-primary" href="#/kosten">Bekijk de kosten</a><a class="btn btn-secondary" href="#/stijlen">Kies je stijl</a></div>`;
const extraPages={
  "/kosten":costPage,
  "/stijlen":()=>stylePage(),
  "/stijl/warm-hout":()=>stylePage("warm-hout"),
  "/stijl/licht-rustig":()=>stylePage("licht-rustig"),
  "/welkom/1":landing,"/welkom/2":landing,
  "/bezorgen":()=>`<h1>Bezorgen en afhalen</h1><div class="grid-2">
    <div class="card"><h2>Gratis op je kamer bezorgd</h2><p>Vanuit Boxtel brengen we alles in één rit naar je kamer in Den Bosch, Eindhoven of Tilburg. De meeste meubels zijn al compleet. Eventuele losse onderdelen bevestig je zelf.</p>
    <p>Vul je postcode in de winkelmand in. Per rijdag zijn er vier plekken. Op de dag zelf krijg je een update via WhatsApp of e-mail. Zorg dat je de sleutel hebt.</p></div>
    <div class="card"><h2>Zelf afhalen · € 25 korting</h2><p>Je krijgt één keer € 25 korting op je bestelling. Kies in de winkelmand een afspraak bij de loods in Boxtel.</p>
    <p>Voorbeeldplanning op donderdag en zaterdag van 09.00 tot 11.00 of 13.00 tot 15.00 uur. Het exacte adres is nog niet bekend.</p></div></div>
    <div class="actions"><a class="btn btn-primary" href="#/winkelmand">Naar winkelmand</a></div>`,
  "/over-ons":()=>`<h1>Over Startklaar</h1><p>Wij werken met kringloopwinkels om gebruikte meubels een tweede leven te geven. Bij elk pakket hoort een nieuw, verzegeld matras.</p><h2>Vanuit Boxtel</h2><p>WSD Boxtel knapt meubels op met watergedragen lak. Als ondernemers bezorgen we zelf met een elektrische bus die we huren bij KAV. Voor het eerste jaar plannen we ongeveer 17 rijdagen met vier adressen per dag.</p><a href="#/bezorgen">Bezorgen en afhalen</a>`,
  "/privacy":()=>`<h1>Privacy en cookies</h1><p>De browser bewaart je cookiekeuze, de demovoorraad en geboekte tijdsloten. Bij reserveren onthoudt dit tabblad je selectie maximaal 24 uur. De keuzehulp gebruikt je invoer voor het advies na jouw toestemming.</p><p>Met toestemming voor statistieken tellen we in deze browser bezoeken, demo-aankopen en omzet per meetlink. Vanaf jaar twee willen we anonieme woontrends met partners delen. De demo verstuurt geen gegevens naar partners, Meta of Google Ads.</p><p>Een WhatsApp-link opent pas als je die zelf kiest. Je bepaalt zelf of je het bericht verstuurt.</p><button class="btn btn-primary" onclick="document.getElementById('cookie-settings').click()">Cookie-instellingen</button>`
};
const channelKey="startklaar-v2-channels";
const sources=["facebook","google","instagram","tiktok","poster-denbosch","poster-eindhoven","poster-tilburg","flyer-denbosch","flyer-eindhoven","flyer-tilburg","punt","intro-tilburg","intro-eindhoven","marktplaats","welkom-1","welkom-2","showhoek"];
const utm=new URLSearchParams(location.search).get("utm_source");
const source=sources.includes(utm)?utm:"direct";
let counted=false;
function record(action,value=0) {
  if (!["analytics","all"].includes(window.cookieChoice)) return;
  const stats=readStore(channelKey);
  const row=stats[source] ||= {visits:0,sales:0,revenue:0};
  if (!counted) {row.visits++;counted=true;}
  if (action==="sale") {row.sales++;row.revenue+=value;}
  writeStore(channelKey,stats);
}
function registerConversion(total) {record("sale",total);}
function channelReport() {
  const stats=readStore(channelKey);
  return `<details class="card disclosure"><summary>Kanalen · lokale demometing</summary>
    <p>Alleen bezoeken met statistiektoestemming in deze browser. Een nieuw paginabezoek telt opnieuw.</p>
    <div class="table-plain"><table><thead><tr><th>Herkomst</th><th>Bezoeken</th><th>Aankopen</th><th>Omzet</th></tr></thead>
    <tbody>${[...sources,"direct"].map(key=>`<tr><td>${key}</td><td>${stats[key]?.visits||0}</td><td>${stats[key]?.sales||0}</td><td>${eur(stats[key]?.revenue||0)}</td></tr>`).join("")}</tbody></table></div></details>`;
}
function startDemo() {
  restoreHold();
  record("visit");
  window.addEventListener("cookiechange",()=>{record("visit");if(getRoute()==="/partners") render();});
  window.addEventListener("storage",e=>{
    if(e.key==="startklaar-cookie-preference") window.cookieChoice=e.newValue;
    if(e.key===shopKey) render();
  });
}

const shopKey="startklaar-v2-shop", memory={};
let owner=crypto.randomUUID();
function saveHold() {
  try {
    if (!STATE.reservationActive) sessionStorage.removeItem("startklaar-hold");
    else sessionStorage.setItem("startklaar-hold",JSON.stringify({owner,cart:STATE.cart}));
  } catch { /* De timer blijft in dit tabblad actief. */ }
}
function restoreHold() {
  try {
    const saved=JSON.parse(sessionStorage.getItem("startklaar-hold"));
    if (!saved?.cart?.length) return;
    const ids=saved.cart.flatMap(lineIds);
    const stock=readStore(shopKey);
    if (!ids.every(id=>stock[id]?.owner===saved.owner && stock[id].until>Date.now())) return;
    owner=saved.owner;
    STATE.cart=saved.cart;
    STATE.reservationActive=true;
    STATE.reservationEndsAt=stock[ids[0]].until;
  } catch { /* Geen opgeslagen reservering. */ }
}
function escapeInput(s) {
  return s.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");
}
function readStore(key) {
  try {return JSON.parse(localStorage.getItem(key)) || {};} catch {return memory[key] || {};}
}
function writeStore(key,data) {
  memory[key]=data;
  try { localStorage.setItem(key,JSON.stringify(data)); } catch {showToast("Opslag geblokkeerd. Wijzigingen gelden alleen in dit venster.");}
}
const lineIds=line=>line.ids || [line.itemId];
const cartIds=()=>STATE.cart.flatMap(lineIds);
function stockLabel(id) {
  const entry=readStore(shopKey)[id];
  return entry?.sold?"Verkocht":entry?.until>Date.now()?"Gereserveerd":"Beschikbaar";
}
const available=id=>stockLabel(id)==="Beschikbaar" || readStore(shopKey)[id]?.owner===owner;
function packageItems(pkg,style) {
  return pkg.items.map(x=>{
    const matches=DATA.furniture.filter(f=>f.category===x.key && f.style===style.name);
    return matches.find(f=>available(f.id)&&!cartIds().includes(f.id)) || matches[0] || getFurnitureById(x.id);
  });
}
function canAdd(ids) {
  if(ids.every(id=>available(id)&&!cartIds().includes(id))) return true;
  showToast("Dit exemplaar is al gekozen of niet beschikbaar. Kies een ander meubel of een andere stijl.");
  return false;
}
function holdItems() {
  if(!cartIds().every(available)){showToast("Een meubel is niet meer beschikbaar.");return false;}
  const store=readStore(shopKey);
  const until=STATE.reservationEndsAt ||= Date.now()+24*3600000;
  for(const id of cartIds()) store[id]={owner,until};
  writeStore(shopKey,store);
  return true;
}
function releaseItems(ids) {
  const store=readStore(shopKey);
  for(const id of ids) if(store[id]?.owner===owner) delete store[id];
  writeStore(shopKey,store);
}
function refreshStockButtons(root) {
  root.querySelectorAll("button[onclick^='addFurnitureToCart']").forEach(btn=>{
    const id=btn.getAttribute("onclick").match(/BOX-\d+/)?.[0];
    if(id && (!available(id)||cartIds().includes(id))) {
      btn.disabled=true;btn.textContent=available(id)?"In je mand":stockLabel(id);
    }
  });
}
function stockList() {
  return `<section class="section"><h2>Voorraad in de showhoek</h2>
  <p>Deze demo deelt voorraad tussen tabbladen van dezelfde browser.</p>
  <div class="grid-2">${DATA.furniture.map(f=>`<a class="card" href="#/qr-paspoort/${f.id}">${f.id} · ${f.name}<br><strong>${stockLabel(f.id)}</strong></a>`).join("")}</div></section>`;
}
function passportLinks(id) {
  return `<div class="actions"><a href="#/qr-paspoort/${id}">Vaste link naar ${id}</a>
  <a href="qr/${id}.svg" target="_blank" rel="noopener">QR-code openen</a>
  <details><summary>Showhoekdemo</summary><button class="btn btn-secondary" onclick="sellDemo('${id}')" ${stockLabel(id)!=="Beschikbaar"?"disabled":""}>Simuleer verkoop in showhoek</button></details></div>`;
}
function sellDemo(id) {
  if(stockLabel(id)!=="Beschikbaar") return;
  writeStore(shopKey,{...readStore(shopKey),[id]:{sold:true}});
  render();
}

// Indicatieve postcodegebieden en voorbeeldplanning voor de demo.
const towns=["Den Bosch","Eindhoven","Tilburg"];
function deliveryCity() {
  const match=STATE.postcode.trim().match(/^(\d{4})\s?[a-z]{2}$/i);
  if(!match) return "";
  const n=Number(match[1]);
  if(n>=5211 && n<=5237) return towns[0];
  if(n>=5611 && n<=5658) return towns[1];
  if(n>=5011 && n<=5049) return towns[2];
  return "";
}
const blocks=["09:00–11:00","11:00–13:00","13:00–15:00","15:00–17:00"];
function slots() {
  const pickup=STATE.delivery==="afhalen",city=pickup?"Boxtel":deliveryCity();
  const now=new Date(),dates=[],store=readStore(shopKey);
  if(pickup){
    for(let i=1;i<=21;i++){
      const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i);
      if([4,6].includes(d.getDay())) dates.push(d);
    }
  } else {
    const plan=[0,2,4,5,6,6,6,6,7,7,7,7,7,8,8,9,11];
    for(let y=now.getFullYear();y<=now.getFullYear()+1;y++){
      plan.forEach((month,i)=>{
        const d=new Date(y,month,3+5*(i-plan.indexOf(month)));
        if(d>now && towns[i%3]===city) dates.push(d);
      });
    }
  }
  return dates.slice(0,6).map(d=>{
    const day=d.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
    const times=pickup?[blocks[0],blocks[2]]:blocks;
    return {day,free:times.map(time=>`${city} · ${day} · ${time}`).filter(key=>!store[key])};
  });
}
function deliveryForm() {
  const city=deliveryCity(),pickup=STATE.delivery==="afhalen",days=slots();
  if(!days.some(d=>d.free.includes(STATE.timeslot))) STATE.timeslot=days.flatMap(d=>d.free)[0] || "";
  return `<h2>2. Bezorgen of afhalen</h2>
  <div class="field-group"><label for="wm-postcode">Postcode van de kamer</label>
  <input type="text" id="wm-postcode" maxlength="7" value="${escapeInput(STATE.postcode)}" placeholder="5211 AB" oninput="checkPostcode(this)">
  <p class="small" role="status">${city?"Gratis bezorging in "+city+".":"Vul vier cijfers en twee letters in. Buiten Den Bosch, Eindhoven en Tilburg kun je alleen afhalen."}</p></div>
  <div class="radio-stack">
  <label class="radio-card ${pickup?"":"selected"}"><input name="del" type="radio" value="bezorgen" ${city?"":"disabled"} ${pickup?"":"checked"} onchange="setDelivery(this.value)">Gratis bezorgen</label>
  <label class="radio-card ${pickup?"selected":""}"><input name="del" type="radio" value="afhalen" ${pickup?"checked":""} onchange="setDelivery(this.value)">Zelf afhalen in Boxtel (− € 25)</label></div>
  <div class="field-group"><label for="wm-slot">${pickup?"Afhaalslot":"Rijdag en tijdslot"} · voorbeeldplanning</label>
  <select id="wm-slot" onchange="STATE.timeslot=this.value">${days.map(d=>`<optgroup label="${d.day} · ${d.free.length?d.free.length+' vrij':'vol'}" ${d.free.length?"":"disabled"}>${d.free.map(key=>`<option value="${key}" ${key===STATE.timeslot?"selected":""}>${key.split(" · ").slice(1).join(" · ")}</option>`).join("")||"<option disabled>Vol</option>"}</optgroup>`).join("")}</select>
  <p class="small muted">${pickup?"Loods Boxtel, donderdag of zaterdag op afspraak. Het adres volgt bij de afspraak.":"Vier plekken per rijdag. We zetten alles op de kamer."} <a href="#/bezorgen">Meer informatie</a></p></div>`;
}
function setDelivery(value) {
  STATE.delivery=value; STATE.timeslot="";render();
}
function checkPostcode(input) {
  const pos=input.selectionStart;
  STATE.postcode=input.value;
  setDelivery(deliveryCity()?"bezorgen":"afhalen");
  const field=document.getElementById("wm-postcode");
  field.focus({preventScroll:true});field.setSelectionRange(pos,pos);
}
function bookOrder() {
  if(!cartIds().every(available)){showToast("Een meubel is niet meer beschikbaar. Pas je mand aan.");return false;}
  if(!slots().some(d=>d.free.includes(STATE.timeslot))){
    render();showToast("Kies een nieuw tijdslot. Dit tijdslot is niet beschikbaar.");return false;
  }
  const store=readStore(shopKey);
  store[STATE.timeslot]=true;
  for(const id of cartIds()) store[id]={sold:true};
  writeStore(shopKey,store);
  return true;
}
