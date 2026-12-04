/* ==========================================================================
   Startklaar — 8-Pagina Interactief Prototype (v1.1)
   - Korte, scanbare teksten & directe 1-2-3 actie-indicatoren
   - Echte meubelfoto's + klikbare foto-lightbox + meubels wisselen per categorie
   - Zonder Ouder/Kind-akkoord knoppen
   ========================================================================== */

// ---------- 1. Meubelvoorraad per categorie (Loods Boxtel) ----------
const FURNITURE_POOL = {
  bed: [
    {
      code: "SK-BED-014",
      cat: "Bedframe",
      name: "Massief grenen bedframe",
      style: "Warm Hout",
      dims: "90 × 200 cm",
      state: "Direct-Flip · Zeer goed",
      traces: "Klein krasje binnenzijde voetbord",
      img: "images/bed-grenen.jpg",
      resaleBase: 140
    },
    {
      code: "SK-BED-018",
      cat: "Bedframe",
      name: "Donker eiken bedframe",
      style: "Warm Hout",
      dims: "90 × 200 cm",
      state: "Direct-Flip · Zeer goed",
      traces: "Licht deukje achterpoot",
      img: "images/bed-eiken.jpg",
      resaleBase: 145
    }
  ],
  desk: [
    {
      code: "SK-BUR-022",
      cat: "Bureau",
      name: "Warm eiken studiebureau",
      style: "Warm Hout",
      dims: "120 × 60 × 75 cm",
      state: "Direct-Flip · Goed",
      traces: "Lichte gebruiksspoor linkerhoek",
      img: "images/bureau-eiken.jpg",
      resaleBase: 110
    },
    {
      code: "SK-BUR-029",
      cat: "Bureau",
      name: "Licht berken bureau met lade",
      style: "Licht & Rustig",
      dims: "110 × 55 × 74 cm",
      state: "Direct-Flip · Zeer goed",
      traces: "Krasje van 1 cm rechtsachter",
      img: "images/bureau-berken.jpg",
      resaleBase: 105
    }
  ],
  chair: [
    {
      code: "SK-STO-031",
      cat: "Bureaustoel",
      name: "Ergonomische stoel (antraciet)",
      style: "Warm Hout",
      dims: "58 × 56 × 92 cm",
      state: "Direct-Flip · Zeer goed",
      traces: "Stof diepgereinigd, gasveer top",
      img: "images/stoel-antraciet.jpg",
      resaleBase: 85
    },
    {
      code: "SK-STO-038",
      cat: "Bureaustoel",
      name: "Houten stoel met saliegroen kussen",
      style: "Licht & Rustig",
      dims: "55 × 55 × 88 cm",
      state: "Direct-Flip · Zeer goed",
      traces: "Geen vlekken, hout licht gepolijst",
      img: "images/stoel-salie.jpg",
      resaleBase: 85
    }
  ],
  wardrobe: [
    {
      code: "SK-KAS-009",
      cat: "Kledingkast",
      name: "Warm eiken 2-deurs kast",
      style: "Warm Hout",
      dims: "85 × 52 × 185 cm",
      state: "Direct-Flip · Goed",
      traces: "Nieuwe scharnieren geplaatst",
      img: "images/kast-hout.jpg",
      resaleBase: 145
    },
    {
      code: "SK-KAS-016",
      cat: "Kledingkast",
      name: "Mat witte smalle 2-deurs kast",
      style: "Licht & Rustig",
      dims: "80 × 50 × 182 cm",
      state: "Direct-Flip · Goed",
      traces: "Klein stipje binnenzijde deur",
      img: "images/kast-wit.jpg",
      resaleBase: 140
    }
  ]
};

const CATALOG = {
  packages: [
    {
      id: "basis-warm-hout",
      name: "Pakket Basis — Warm Hout",
      tier: "Basis",
      style: "Warm Hout",
      basePrice: 599,
      renovationPrice: 99,
      minArea: 9,
      stockCode: "BXT-041",
      roomImg: "images/kamer-warm-hout.jpg",
      defaults: { bed: "SK-BED-014", desk: "SK-BUR-022", chair: "SK-STO-031", wardrobe: "SK-KAS-009" },
      extras: ["Nieuw verzegeld koudschuim matras (90×200)"]
    },
    {
      id: "compleet-warm-hout",
      name: "Pakket Compleet — Warm Hout",
      tier: "Compleet",
      style: "Warm Hout",
      basePrice: 799,
      renovationPrice: 125,
      minArea: 11,
      stockCode: "BXT-044",
      roomImg: "images/kamer-warm-hout.jpg",
      defaults: { bed: "SK-BED-018", desk: "SK-BUR-022", chair: "SK-STO-031", wardrobe: "SK-KAS-009" },
      extras: [
        "Nieuw verzegeld matras (90×200)",
        "Nachtkastje + wandplank/boekenkastje",
        "Nieuw beddengoedpakket + lamp, spiegel & prullenbak"
      ]
    },
    {
      id: "basis-licht-rustig",
      name: "Pakket Basis — Licht & Rustig",
      tier: "Basis",
      style: "Licht & Rustig",
      basePrice: 599,
      renovationPrice: 99,
      minArea: 8,
      stockCode: "BXT-052",
      roomImg: "images/kamer-licht-rustig.jpg",
      defaults: { bed: "SK-BED-014", desk: "SK-BUR-029", chair: "SK-STO-038", wardrobe: "SK-KAS-016" },
      extras: ["Nieuw verzegeld koudschuim matras (90×200)"]
    },
    {
      id: "compleet-licht-rustig",
      name: "Pakket Compleet — Licht & Rustig",
      tier: "Compleet",
      style: "Licht & Rustig",
      basePrice: 799,
      renovationPrice: 125,
      minArea: 10,
      stockCode: "BXT-055",
      roomImg: "images/kamer-licht-rustig.jpg",
      defaults: { bed: "SK-BED-018", desk: "SK-BUR-029", chair: "SK-STO-038", wardrobe: "SK-KAS-016" },
      extras: [
        "Nieuw verzegeld matras (90×200)",
        "Nachtkastje + boekenkastje",
        "Nieuw beddengoedpakket + lamp, spiegel & prullenbak"
      ]
    }
  ],
  looseModules: [
    { id: "mod-bureau", code: "SK-BUR-029", name: "Extra licht berken bureau", dims: "110 × 55 × 74 cm", price: 95, img: "images/bureau-berken.jpg", traces: "Krasje van 1 cm rechtsachter" },
    { id: "mod-stoel", code: "SK-STO-038", name: "Houten stoel (saliegroen)", dims: "55 × 55 × 88 cm", price: 65, img: "images/stoel-salie.jpg", traces: "Geen vlekken, hout gepolijst" },
    { id: "mod-kast", code: "SK-KAS-016", name: "Extra mat witte kast", dims: "80 × 50 × 182 cm", price: 115, img: "images/kast-wit.jpg", traces: "Klein stipje binnenzijde deur" }
  ]
};

// ---------- 2. Applicatiestatus ----------
const state = {
  route: "/",
  activeCat: "bed", // voor meubelkiezer tabs
  ai: {
    length: 3.6,
    width: 3.0,
    city: "’s-Hertogenbosch",
    budget: 750,
    style: "Warm Hout"
  },
  cart: {
    packageId: "basis-warm-hout",
    selectedItems: {
      bed: "SK-BED-014",
      desk: "SK-BUR-022",
      chair: "SK-STO-031",
      wardrobe: "SK-KAS-009"
    },
    renovation: false,
    extraModules: [],
    deliveryMode: "deliver",
    noElevator: false,
    postcode: "5211",
    slot: "Donderdag 13 aug · 13:00 – 16:00 (Elektrische bus)",
    orderPlaced: false
  },
  shared: {
    code: "GEZIN-48U",
    secondsLeft: 47 * 3600 + 42 * 60 + 18
  },
  buyback: {
    tier: "Basis",
    condition: "good",
    photoUploaded: false,
    pickupSlot: "Zaterdag 27 juni · 09:00 – 12:00",
    submitted: false
  },
  packFilter: "Alle"
};

// ---------- 3. Hulpfuncties ----------
function getPackage(id) {
  return CATALOG.packages.find(p => p.id === id) || CATALOG.packages[0];
}

function getAllFurniture() {
  return [...FURNITURE_POOL.bed, ...FURNITURE_POOL.desk, ...FURNITURE_POOL.chair, ...FURNITURE_POOL.wardrobe];
}

function getFurnitureByCode(code) {
  return getAllFurniture().find(f => f.code === code) || FURNITURE_POOL.bed[0];
}

function getSelectedFurnitureList() {
  return [
    getFurnitureByCode(state.cart.selectedItems.bed),
    getFurnitureByCode(state.cart.selectedItems.desk),
    getFurnitureByCode(state.cart.selectedItems.chair),
    getFurnitureByCode(state.cart.selectedItems.wardrobe)
  ];
}

function applyPackageDefaults(pkgId) {
  const pkg = getPackage(pkgId);
  state.cart.packageId = pkg.id;
  state.cart.selectedItems = { ...pkg.defaults };
}

function formatEuro(num) {
  return "€ " + Math.round(num).toLocaleString("nl-NL");
}

function calcCartTotals() {
  const pkg = getPackage(state.cart.packageId);
  const renoCost = state.cart.renovation ? pkg.renovationPrice : 0;
  const modsCost = state.cart.extraModules.reduce((sum, id) => {
    const m = CATALOG.looseModules.find(x => x.id === id);
    return sum + (m ? m.price : 0);
  }, 0);
  const deliveryCost = state.cart.deliveryMode === "deliver" ? (state.cart.noElevator ? 129 : 99) : 0;
  const total = pkg.basePrice + renoCost + modsCost + deliveryCost;

  const selectedList = getSelectedFurnitureList();
  const flipValue = selectedList.reduce((s, i) => s + i.resaleBase, 0) + (pkg.tier === "Compleet" ? 100 : 0) + modsCost;
  return {
    pkg,
    renoCost,
    modsCost,
    deliveryCost,
    total,
    buybackMin: Math.round(flipValue * 0.20),
    buybackMax: Math.round(flipValue * 0.30)
  };
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
}

// Foto-lightbox openen/sluiten
function openPhotoModal(imgSrc, title, meta) {
  document.getElementById("photo-modal-img").src = imgSrc;
  document.getElementById("photo-modal-img").alt = title;
  document.getElementById("photo-modal-title").textContent = title;
  document.getElementById("photo-modal-meta").textContent = meta;
  document.getElementById("photo-modal").classList.remove("hidden");
}

function closePhotoModal() {
  document.getElementById("photo-modal").classList.add("hidden");
}

// Compacte 1-2-3 stappengids bovenaan pagina's
function renderStepStrip(steps, activeIndex) {
  return `
    <div class="step-strip">
      ${steps.map((label, i) => `
        <span class="step-chip ${i === activeIndex ? "active" : ""}">
          <span class="step-num">${i + 1}</span> ${label}
        </span>
      `).join("")}
    </div>
  `;
}

// Herbruikbare interactieve Meubelkiezer (met echte foto's + groot bekijken)
function renderFurniturePicker(titleText) {
  const cats = [
    { key: "bed", label: "Bedframe" },
    { key: "desk", label: "Bureau" },
    { key: "chair", label: "Bureaustoel" },
    { key: "wardrobe", label: "Kledingkast" }
  ];
  const currentOptions = FURNITURE_POOL[state.activeCat];
  const chosenCode = state.cart.selectedItems[state.activeCat];

  return `
    <div class="card" style="margin-top:1.5rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.85rem;">
        <h3 style="margin:0;">${titleText || "Kies uw eigen meubels (klik op foto om te vergroten)"}</h3>
        <span class="badge">Live voorraad Boxtel</span>
      </div>

      <div class="cat-tabs">
        ${cats.map(c => `
          <button class="cat-tab ${state.activeCat === c.key ? "active" : ""}" onclick="state.activeCat='${c.key}'; renderApp();">
            ${c.label}
          </button>
        `).join("")}
      </div>

      <div class="furniture-picker-grid">
        ${currentOptions.map(item => {
          const isChosen = item.code === chosenCode;
          return `
            <div class="furniture-card ${isChosen ? "selected" : ""}">
              <div class="photo-frame" style="border:none; border-radius:0;" onclick="openPhotoModal('${item.img}', '${item.name} (${item.code})', '${item.dims} · ${item.state} · ${item.traces}')">
                <img src="${item.img}" alt="${item.name}" />
                <span class="photo-zoom-tag">🔍 Bekijk foto</span>
              </div>
              <div class="furniture-card-body">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                  <strong>${item.name}</strong>
                  <span class="badge badge-wood">${item.code}</span>
                </div>
                <div class="furniture-meta">
                  ${item.dims} · ${item.traces}
                </div>
                <div style="display:flex; gap:0.5rem; margin-top:0.35rem;">
                  <button class="btn btn-sm ${isChosen ? "btn-secondary" : "btn-primary"}" style="flex:1;" onclick="pickFurniture('${state.activeCat}', '${item.code}')">
                    ${isChosen ? "✓ Gekozen in pakket" : "Kies dit meubel"}
                  </button>
                  <button class="btn btn-sm btn-outline" onclick="navigate('/paspoort/${item.code}')">QR</button>
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function pickFurniture(catKey, code) {
  state.cart.selectedItems[catKey] = code;
  showToast("Meubel gewisseld: " + getFurnitureByCode(code).name);
  renderApp();
}

// ---------- 4. Router ----------
function navigate(route) {
  state.route = route;
  window.scrollTo({ top: 0, behavior: "instant" });
  const nav = document.getElementById("main-nav");
  if (nav) nav.classList.remove("open");
  renderApp();
  updateNavActive();
}

function updateNavActive() {
  const r = state.route;
  document.getElementById("current-route-label").textContent = r;

  document.querySelectorAll(".nav-link").forEach(btn => {
    const target = btn.getAttribute("data-route");
    const match = (target === "/" && r === "/") || (target !== "/" && r.startsWith(target.split("/").slice(0, 2).join("/")));
    btn.classList.toggle("active", match);
  });

  document.querySelectorAll(".route-pill").forEach(btn => {
    const p = btn.getAttribute("data-pill");
    if (!p) return;
    const active =
      (p === "/" && r === "/") ||
      (p === "/hoek" && (r.startsWith("/hoek") || r.startsWith("/paspoort"))) ||
      (p === "/terugkoop" && (r.startsWith("/terugkoop") || r.startsWith("/partners"))) ||
      (p !== "/" && p !== "/hoek" && p !== "/terugkoop" && r.startsWith(p));
    btn.classList.toggle("active", active);
  });

  document.getElementById("cart-count").textContent = 1 + state.cart.extraModules.length;
}

// ---------- 5. Pagina 1: Homepage (/) ----------
function renderHome() {
  return `
    <section class="hero">
      <div>
        <span class="badge">Den Bosch · Eindhoven · Tilburg</span>
        <h1 style="margin-top:0.6rem;">De eerste kamer compleet ingericht vanaf € 599.</h1>
        <p class="compact-lead">
          Gecontroleerde tweedehands meubels + nieuw matras. Eerst zien in de showhoek, na studie 20–30% geld terug.
        </p>
        <div class="btn-group">
          <button class="btn btn-primary" onclick="navigate('/ai-hulp')">Start AI-hulp (1 min) →</button>
          <button class="btn btn-secondary" onclick="navigate('/pakketten')">Bekijk pakketten</button>
          <button class="btn btn-outline" onclick="navigate('/hoek')">Showhoek</button>
        </div>
        <div class="hero-meta">
          <div class="hero-stat"><strong>€ 599 / € 799</strong><span>Vaste totaalprijs</span></div>
          <div class="hero-stat"><strong>20–30% terug</strong><span>In geld + gratis ophalen</span></div>
          <div class="hero-stat"><strong>12 maanden</strong><span>Constructiegarantie</span></div>
        </div>
      </div>

      <div class="photo-frame" onclick="openPhotoModal('images/kamer-warm-hout.jpg', 'Voorbeeldkamer — Warm Hout', 'Pakket Basis (€ 599) of Compleet (€ 799) incl. nieuw verzegeld matras')">
        <img src="images/kamer-warm-hout.jpg" alt="Voorbeeldkamer Warm Hout" />
        <span class="photo-zoom-tag">🔍 Bekijk voorbeeldkamer</span>
      </div>
    </section>

    <!-- 1-2-3 in één oogopslag -->
    <section class="section">
      <h2>In 3 stappen geregeld</h2>
      <div class="grid-3">
        <div class="card">
          <span class="badge">1. Kies</span>
          <h3 style="margin-top:0.5rem;">Vul maten &amp; budget in</h3>
          <p style="color:var(--text-muted); margin:0;">AI toont direct passende meubels uit loods Boxtel.</p>
        </div>
        <div class="card">
          <span class="badge">2. Bekijk &amp; deel</span>
          <h3 style="margin-top:0.5rem;">Wissel meubels &amp; zet 48u vast</h3>
          <p style="color:var(--text-muted); margin:0;">Deel via WhatsApp of kom voelen in onze showhoek.</p>
        </div>
        <div class="card">
          <span class="badge">3. Bezorgd &amp; terugkoop</span>
          <h3 style="margin-top:0.5rem;">Elektrisch geleverd (€ 99)</h3>
          <p style="color:var(--text-muted); margin:0;">Of gratis afhalen in Boxtel. Na studie 20–30% geld terug.</p>
        </div>
      </div>
    </section>

    <!-- Pakketten kort -->
    <section class="section">
      <div class="section-header">
        <h2 style="margin:0;">Kies uw pakket</h2>
        <button class="btn btn-outline btn-sm" onclick="navigate('/pakketten')">Alle pakketten &amp; losse meubels →</button>
      </div>
      <div class="grid-2">
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:baseline;">
            <h3>Pakket Basis</h3>
            <span class="price-tag">€ 599</span>
          </div>
          <ul class="check-list">
            <li>Bedframe, bureau, bureaustoel &amp; kledingkast</li>
            <li>Nieuw verzegeld matras (90×200)</li>
            <li>Terugkoop na studie: € 95 – € 145 in geld</li>
          </ul>
          <button class="btn btn-primary" onclick="applyPackageDefaults('basis-warm-hout'); navigate('/product/basis-warm-hout')">Kies meubels &amp; foto’s →</button>
        </div>

        <div class="card card-sage">
          <div style="display:flex; justify-content:space-between; align-items:baseline;">
            <h3>Pakket Compleet</h3>
            <span class="price-tag">€ 799</span>
          </div>
          <ul class="check-list">
            <li>Alles uit Basis + nachtkastje &amp; boekenkastje</li>
            <li>Nieuw beddengoed + lamp, spiegel &amp; prullenbak</li>
            <li>Terugkoop na studie: € 120 – € 180 in geld</li>
          </ul>
          <button class="btn btn-primary" onclick="applyPackageDefaults('compleet-warm-hout'); navigate('/product/compleet-warm-hout')">Kies meubels &amp; foto’s →</button>
        </div>
      </div>
    </section>

    <!-- Korte vergelijkingstabel -->
    <section class="section">
      <h2>Kosten over 3 jaar studeren</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th></th>
              <th class="highlight-col">Startklaar</th>
              <th>Huren (KeyPro/SFH)</th>
              <th>IKEA Nieuw</th>
              <th>Marktplaats</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Netto kosten (3 jr)</strong></td><td class="highlight-col"><strong>ca. € 500</strong> (na terugkoop)</td><td>€ 2.100 – € 3.200</td><td>€ 850 – € 1.300</td><td>€ 350 – € 550 + veel tijd</td></tr>
            <tr><td><strong>Zien &amp; voelen</strong></td><td class="highlight-col">✓ Lokale showhoek</td><td>✗ Alleen online</td><td>✓ Winkel</td><td>Wisselend</td></tr>
            <tr><td><strong>Na de studie</strong></td><td class="highlight-col">✓ Gratis opgehaald + geld terug</td><td>0% restwaarde</td><td>Zelf terugbrengen</td><td>Zelf verkopen</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  `;
}

// ---------- 6. Pagina 2: AI-Inrichtingshulp (/ai-hulp) ----------
function computeAIMatch() {
  const area = +(state.ai.length * state.ai.width).toFixed(1);
  const wantCompleet = state.ai.budget >= 780 && area >= 10;
  const chosen = CATALOG.packages.find(p => p.style === state.ai.style && p.tier === (wantCompleet ? "Compleet" : "Basis")) || CATALOG.packages[0];
  return { area, chosen };
}

function renderAIHulp() {
  const { area, chosen } = computeAIMatch();
  return `
    <section>
      ${renderStepStrip(["Vul kamer & budget in", "Bekijk passende set", "Wissel meubels of zet 48u vast"], 0)}
      <h1>AI-Inrichtingshulp</h1>
      <p class="compact-lead">Vul 4 velden in en zie direct welke voorraadset uit Boxtel in de kamer past.</p>

      <div class="grid-2" style="align-items:start;">
        <div class="card">
          <div class="grid-2" style="gap:1rem;">
            <div class="form-group">
              <label for="ai-length">Lengte (m)</label>
              <input id="ai-length" type="number" step="0.1" min="2.2" max="8" value="${state.ai.length}" onchange="state.ai.length=parseFloat(this.value)||3.5; renderApp();" />
            </div>
            <div class="form-group">
              <label for="ai-width">Breedte (m)</label>
              <input id="ai-width" type="number" step="0.1" min="2.0" max="6" value="${state.ai.width}" onchange="state.ai.width=parseFloat(this.value)||3.0; renderApp();" />
            </div>
          </div>

          <div class="form-group">
            <label for="ai-city">Stad</label>
            <select id="ai-city" onchange="state.ai.city=this.value; renderApp();">
              <option value="’s-Hertogenbosch" ${state.ai.city === "’s-Hertogenbosch" ? "selected" : ""}>’s-Hertogenbosch</option>
              <option value="Eindhoven" ${state.ai.city === "Eindhoven" ? "selected" : ""}>Eindhoven</option>
              <option value="Tilburg" ${state.ai.city === "Tilburg" ? "selected" : ""}>Tilburg</option>
            </select>
          </div>

          <div class="form-group">
            <label for="ai-budget">Budget: <strong>${formatEuro(state.ai.budget)}</strong></label>
            <input id="ai-budget" type="range" min="550" max="950" step="25" value="${state.ai.budget}" oninput="state.ai.budget=parseInt(this.value,10); renderApp();" />
          </div>

          <div class="form-group" style="margin:0;">
            <label>Stijl</label>
            <div class="choice-cards">
              <div class="choice-card ${state.ai.style === "Warm Hout" ? "selected" : ""}" onclick="state.ai.style='Warm Hout'; renderApp();"><strong>Warm Hout</strong></div>
              <div class="choice-card ${state.ai.style === "Licht & Rustig" ? "selected" : ""}" onclick="state.ai.style='Licht & Rustig'; renderApp();"><strong>Licht &amp; Rustig</strong></div>
            </div>
          </div>
        </div>

        <div class="card card-sage">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
            <span class="badge badge-solid">✓ Beste match (${area} m²)</span>
            <strong style="font-size:1.35rem; color:var(--primary);">${formatEuro(chosen.basePrice)}</strong>
          </div>
          <h2 style="margin-bottom:0.75rem;">${chosen.name}</h2>

          <div class="photo-frame" style="margin-bottom:1rem;" onclick="openPhotoModal('${chosen.roomImg}', '${chosen.name}', 'Passend voor ${area} m² in ${state.ai.city} · Loods Boxtel ${chosen.stockCode}')">
            <img src="${chosen.roomImg}" alt="${chosen.name}" />
            <span class="photo-zoom-tag">🔍 Bekijk foto groot</span>
          </div>

          <ul class="check-list">
            <li>Past ruim in <strong>${area} m²</strong> (ca. ${Math.max(3.5, (area - 4.6)).toFixed(1)} m² vrije loopruimte)</li>
            <li>Binnen budget (${formatEuro(state.ai.budget)}) · Direct leverbaar in ${state.ai.city}</li>
          </ul>

          <div class="btn-group">
            <button class="btn btn-primary" onclick="applyPackageDefaults('${chosen.id}'); navigate('/product/${chosen.id}')">Kies meubels &amp; bekijk foto’s →</button>
            <button class="btn btn-whatsapp" onclick="applyPackageDefaults('${chosen.id}'); showToast('Set 48u vastgezet!'); navigate('/samen/GEZIN-48U')">Zet 48u vast</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ---------- 7. Pagina 3: Pakketten (/pakketten) ----------
function renderPakketten() {
  const filtered = state.packFilter === "Alle"
    ? CATALOG.packages
    : CATALOG.packages.filter(p => p.style === state.packFilter || p.tier === state.packFilter);

  return `
    <section>
      ${renderStepStrip(["Kies een basispakket", "Wissel losse meubels op foto", "Bestel of zet 48u vast"], 0)}
      <h1>Kamerpakketten</h1>
      <p class="compact-lead">Standaard <strong>Direct-Flip</strong> (schoon &amp; gecontroleerd). Optioneel: <strong>Renovatie-Upgrade</strong> door sociale werkplaats (+ € 99 / € 125).</p>

      <div class="btn-group" style="margin-bottom:1.25rem;">
        ${["Alle", "Basis", "Compleet", "Warm Hout", "Licht & Rustig"].map(f => `
          <button class="btn btn-sm ${state.packFilter === f ? "btn-primary" : "btn-outline"}" onclick="state.packFilter='${f}'; renderApp();">${f}</button>
        `).join("")}
      </div>

      <div class="grid-2">
        ${filtered.map(pkg => `
          <div class="card">
            <div class="photo-frame" style="margin-bottom:0.85rem;" onclick="openPhotoModal('${pkg.roomImg}', '${pkg.name}', '${formatEuro(pkg.basePrice)} · Vanaf ${pkg.minArea} m²')">
              <img src="${pkg.roomImg}" alt="${pkg.name}" />
              <span class="photo-zoom-tag">🔍 Bekijk foto</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:baseline;">
              <h3 style="margin:0;">${pkg.name}</h3>
              <strong style="font-size:1.4rem; color:var(--primary);">${formatEuro(pkg.basePrice)}</strong>
            </div>
            <p style="font-size:0.9rem; color:var(--text-muted); margin:0.4rem 0 1rem;">
              Vanaf ${pkg.minArea} m² · Incl. nieuw matras · Upgrade + ${formatEuro(pkg.renovationPrice)}
            </p>
            <div class="btn-group">
              <button class="btn btn-primary" onclick="applyPackageDefaults('${pkg.id}'); navigate('/product/${pkg.id}')">Kies meubels →</button>
              <button class="btn btn-secondary" onclick="applyPackageDefaults('${pkg.id}'); navigate('/samen/GEZIN-48U')">48u delen</button>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="section">
        <h2>Losse Flip-modules toevoegen</h2>
        <div class="grid-3">
          ${CATALOG.looseModules.map(mod => {
            const added = state.cart.extraModules.includes(mod.id);
            return `
              <div class="card" style="padding:1rem;">
                <div class="photo-frame" style="margin-bottom:0.75rem;" onclick="openPhotoModal('${mod.img}', '${mod.name}', '${mod.dims} · ${mod.traces}')">
                  <img src="${mod.img}" alt="${mod.name}" />
                  <span class="photo-zoom-tag">🔍 Foto</span>
                </div>
                <strong>${mod.name}</strong>
                <div style="font-size:0.88rem; color:var(--text-muted); margin:0.2rem 0 0.75rem;">${mod.dims}</div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <strong style="color:var(--primary);">${formatEuro(mod.price)}</strong>
                  <button class="btn btn-sm ${added ? "btn-secondary" : "btn-primary"}" onclick="toggleModule('${mod.id}')">${added ? "✓ Toegevoegd" : "+ Voeg toe"}</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </section>
  `;
}

function toggleModule(modId) {
  const idx = state.cart.extraModules.indexOf(modId);
  if (idx >= 0) {
    state.cart.extraModules.splice(idx, 1);
    showToast("Module verwijderd.");
  } else {
    state.cart.extraModules.push(modId);
    showToast("Module toegevoegd!");
  }
  renderApp();
  updateNavActive();
}

// ---------- 8. Pagina 4: Productdetail (/product/[id]) ----------
function renderProductDetail(pkgId) {
  const pkg = getPackage(pkgId);
  if (state.cart.packageId !== pkg.id) {
    applyPackageDefaults(pkg.id);
  }
  const { total } = calcCartTotals();
  const displayPrice = pkg.basePrice + (state.cart.renovation ? pkg.renovationPrice : 0);

  return `
    <section>
      ${renderStepStrip(["Kies afwerking", "Wissel meubels op foto", "Bestel of zet 48u vast"], 1)}

      <div class="grid-2" style="align-items:start;">
        <div>
          <div class="photo-frame" onclick="openPhotoModal('${pkg.roomImg}', '${pkg.name}', 'Voorbeeldopstelling · Loods Boxtel ${pkg.stockCode}')">
            <img src="${pkg.roomImg}" alt="${pkg.name}" />
            <span class="photo-zoom-tag">🔍 Bekijk foto groot</span>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.75rem; font-size:0.9rem; color:var(--text-muted);">
            <span>Eerst voelen? Bezoek onze showhoek in Den Bosch.</span>
            <button class="btn btn-sm btn-outline" onclick="navigate('/hoek')">Showhoek →</button>
          </div>
        </div>

        <div class="card">
          <span class="badge">${pkg.tier} · ${pkg.style}</span>
          <h1 style="font-size:1.75rem; margin:0.4rem 0 0.5rem;">${pkg.name}</h1>

          <div style="display:flex; justify-content:space-between; align-items:baseline; background:var(--sage); padding:0.85rem 1rem; border-radius:var(--radius-sm); margin-bottom:1rem;">
            <span class="price-tag">${formatEuro(displayPrice)}</span>
            <span style="font-size:0.88rem; color:var(--text-muted);">incl. btw &amp; nieuw matras</span>
          </div>

          <div class="form-group">
            <label>Stap 1: Kies afwerking</label>
            <div class="choice-cards">
              <div class="choice-card ${!state.cart.renovation ? "selected" : ""}" onclick="state.cart.renovation=false; renderApp();">
                <strong>Direct-Flip (+ € 0)</strong>
                <div style="font-size:0.85rem; color:var(--text-muted);">Schoon &amp; direct leverbaar</div>
              </div>
              <div class="choice-card ${state.cart.renovation ? "selected" : ""}" onclick="state.cart.renovation=true; renderApp();">
                <strong>Renovatie (+ ${formatEuro(pkg.renovationPrice)})</strong>
                <div style="font-size:0.85rem; color:var(--text-muted);">Gelakt door sociale werkplaats</div>
              </div>
            </div>
          </div>

          <ul class="check-list" style="margin-bottom:1rem;">
            ${pkg.extras.map(e => `<li>${e}</li>`).join("")}
            <li>12 mnd garantie · 20–30% terugkoop in geld</li>
          </ul>

          <div class="btn-group">
            <button class="btn btn-primary" onclick="navigate('/checkout')">Naar checkout →</button>
            <button class="btn btn-whatsapp" onclick="showToast('Set 48u vrijblijvend vastgezet!'); navigate('/samen/GEZIN-48U')">48u vastzetten &amp; delen</button>
          </div>
        </div>
      </div>

      <!-- Stap 2: Interactieve meubelkiezer met echte foto's -->
      ${renderFurniturePicker("Stap 2: Kies uw eigen meubels & bekijk echte foto’s")}
    </section>
  `;
}

// ---------- 9. Pagina 5: Samen-kiezen 48u (/samen/[code]) — ZONDER Ouder/Kind-akkoord ----------
function formatTimer(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${String(h).padStart(2, "0")}u ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
}

function renderSamenKiezen() {
  const { pkg, renoCost, deliveryCost, total, buybackMin, buybackMax } = calcCartTotals();
  const chosenList = getSelectedFurnitureList();
  const shareUrl = `https://startklaar.nl/samen/${state.shared.code}`;

  return `
    <section>
      ${renderStepStrip(["Bekijk uw 4 gekozen meubels", "Wissel eventueel op foto", "Deel via WhatsApp of bestel"], 0)}

      <div class="calm-timer" style="margin-bottom:1.5rem;">
        <div>
          <strong style="color:var(--primary); font-size:1.1rem;">48 uur vrijblijvend vastgezet · ${pkg.name}</strong>
          <div style="font-size:0.9rem; color:var(--text-muted);">Uw gekozen meubels blijven gereserveerd in loods Boxtel.</div>
        </div>
        <div id="live-timer" class="timer-digits">${formatTimer(state.shared.secondsLeft)}</div>
      </div>

      <div class="grid-2" style="align-items:start;">
        <!-- Links: Huidige 4 gekozen meubels op foto -->
        <div>
          <h3>Uw huidige samenstelling (klik op foto om te vergroten)</h3>
          <div class="furniture-picker-grid">
            ${chosenList.map(item => `
              <div class="furniture-card selected">
                <div class="photo-frame" style="border:none; border-radius:0;" onclick="openPhotoModal('${item.img}', '${item.name} (${item.code})', '${item.dims} · ${item.traces}')">
                  <img src="${item.img}" alt="${item.name}" />
                  <span class="photo-zoom-tag">🔍 Bekijk foto</span>
                </div>
                <div class="furniture-card-body">
                  <span class="badge">${item.cat}</span>
                  <strong>${item.name}</strong>
                  <div class="furniture-meta">${item.dims}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Rechts: Totaalprijs & Direct delen / bestellen -->
        <div class="card card-sage">
          <h3>Totaaloverzicht</h3>
          <div style="display:flex; justify-content:space-between; margin-bottom:0.4rem;">
            <span>${pkg.name}</span><strong>${formatEuro(pkg.basePrice)}</strong>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:0.4rem;">
            <span>Afwerking</span><strong>${renoCost > 0 ? "Renovatie +" + formatEuro(renoCost) : "Direct-Flip (€ 0)"}</strong>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:0.75rem;">
            <span>Levering</span><strong>${deliveryCost === 0 ? "Gratis afhalen" : formatEuro(deliveryCost)}</strong>
          </div>
          <hr style="border:none; border-top:1px solid var(--sage-border); margin:0.75rem 0;" />
          <div style="display:flex; justify-content:space-between; align-items:baseline;">
            <strong>Totaal (incl. btw)</strong>
            <span class="price-tag">${formatEuro(total)}</span>
          </div>
          <p style="font-size:0.88rem; color:var(--text-muted); margin-top:0.25rem;">
            Terugkoopwaarde na studie: <strong>${formatEuro(buybackMin)} – ${formatEuro(buybackMax)} in geld</strong>.
          </p>

          <div class="form-group" style="margin-top:1rem;">
            <label>Deel dit voorstel via WhatsApp:</label>
            <input type="text" readonly value="${shareUrl}" onclick="this.select()" />
          </div>
          <div class="btn-group" style="flex-direction:column;">
            <button class="btn btn-whatsapp" onclick="copyShareLink('${shareUrl}')">Kopieer WhatsApp-link</button>
            <button class="btn btn-primary" onclick="navigate('/checkout')">Direct bestellen →</button>
          </div>
        </div>
      </div>

      <!-- Direct meubel wisselen op dezelfde pagina -->
      ${renderFurniturePicker("Toch een ander bed, bureau, stoel of kast? Wissel direct:")}
    </section>
  `;
}

function copyShareLink(url) {
  if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
  showToast("WhatsApp-link gekopieerd!");
}

// ---------- 10. Pagina 6: Showhoek & QR-Paspoort (/hoek & /paspoort/[id]) ----------
function renderHoekEnPaspoort(paspoortId) {
  const allItems = getAllFurniture();
  const activeItem = allItems.find(i => i.code === paspoortId) || allItems[0];

  return `
    <section>
      ${renderStepStrip(["Bezoek showhoek (zien & voelen)", "Scan QR-label op meubel", "Bestel uit loods Boxtel"], 1)}
      <h1>Showhoek &amp; QR-Paspoort</h1>

      <div class="grid-2" style="margin-bottom:1.5rem;">
        <div class="card card-sage">
          <span class="badge badge-solid">Zien &amp; voelen</span>
          <h3 style="margin-top:0.4rem;">Showhoek — Kringloop ’s-Hertogenbosch</h3>
          <p style="margin:0; font-size:0.95rem;">Di–Za 10:00–17:00 · 2 voorbeeldkamers + proefmatras.</p>
        </div>
        <div class="card card-wood">
          <span class="badge badge-wood">Gratis afhalen</span>
          <h3 style="margin-top:0.4rem;">Centrale loods — Boxtel</h3>
          <p style="margin:0; font-size:0.95rem;">Industrieweg 14 · Do/Vr/Za op afspraak · 20 min vanaf DB/EHV/TB.</p>
        </div>
      </div>

      <div class="card">
        <div class="section-header" style="margin-bottom:1rem;">
          <div>
            <span class="badge">Digitaal QR-Paspoort</span>
            <h2 style="margin:0.35rem 0 0;">Bekijk meubelpaspoort</h2>
          </div>
          <div style="min-width:250px;">
            <label for="qr-select">Kies meubel (QR-scan):</label>
            <select id="qr-select" onchange="navigate('/paspoort/' + this.value)">
              ${allItems.map(i => `<option value="${i.code}" ${i.code === activeItem.code ? "selected" : ""}>${i.code} — ${i.name}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="grid-2" style="align-items:center;">
          <div class="photo-frame" onclick="openPhotoModal('${activeItem.img}', '${activeItem.name} (${activeItem.code})', '${activeItem.dims} · ${activeItem.traces}')">
            <img src="${activeItem.img}" alt="${activeItem.name}" />
            <span class="photo-zoom-tag">🔍 Bekijk foto groot</span>
          </div>

          <div>
            <span class="badge badge-solid">${activeItem.code} · ${activeItem.state}</span>
            <h3 style="font-size:1.45rem; margin:0.5rem 0;">${activeItem.name}</h3>
            <ul class="check-list">
              <li><strong>Maten:</strong> ${activeItem.dims}</li>
              <li><strong>Gebruikssporen:</strong> ${activeItem.traces}</li>
              <li><strong>Garantie:</strong> 12 maanden constructiegarantie</li>
              <li><strong>Terugkoopwaarde:</strong> € ${Math.round(activeItem.resaleBase * 0.2)} – € ${Math.round(activeItem.resaleBase * 0.3)} in geld</li>
            </ul>
            <button class="btn btn-primary" onclick="navigate('/samen/GEZIN-48U')">Zet in mijn voorstel →</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ---------- 11. Pagina 7: Checkout (/checkout) ----------
function checkPostcodeRegion(pc) {
  const num = parseInt((pc || "").replace(/\s+/g, "").slice(0, 4), 10);
  if (num >= 5200 && num <= 5299) return { ok: true, label: "✓ Regio ’s-Hertogenbosch / Boxtel" };
  if (num >= 5600 && num <= 5699) return { ok: true, label: "✓ Regio Eindhoven" };
  if (num >= 5000 && num <= 5099) return { ok: true, label: "✓ Regio Tilburg" };
  return { ok: false, label: "Buiten bezorgdriehoek — gratis afhalen in Boxtel kan wel!" };
}

function renderCheckout() {
  const { pkg, renoCost, modsCost, deliveryCost, total, buybackMin, buybackMax } = calcCartTotals();
  const pcInfo = checkPostcodeRegion(state.cart.postcode);
  const chosenList = getSelectedFurnitureList();

  if (state.cart.orderPlaced) {
    return `
      <section class="card card-sage" style="max-width:640px; margin:1rem auto; text-align:center; padding:2.25rem;">
        <span class="badge badge-solid">✓ Bestelling geplaatst (simulatie)</span>
        <h1 style="margin-top:0.65rem;">Bedankt! Uw set staat klaar in Boxtel.</h1>
        <p>${pkg.name} · <strong>${formatEuro(total)}</strong> · ${state.cart.deliveryMode === "pickup" ? "Gratis afhalen Boxtel" : state.cart.slot}</p>
        <div class="btn-group" style="justify-content:center; margin-top:1.25rem;">
          <button class="btn btn-primary" onclick="state.cart.orderPlaced=false; navigate('/terugkoop')">Bekijk Terugkoop-portaal</button>
          <button class="btn btn-outline" onclick="state.cart.orderPlaced=false; navigate('/')">Homepage</button>
        </div>
      </section>
    `;
  }

  return `
    <section>
      ${renderStepStrip(["Vul postcode in", "Kies afhalen of bezorgen", "Plaats bestelling"], 1)}
      <h1>Winkelmand &amp; Checkout</h1>

      <div class="grid-2" style="align-items:start;">
        <div class="card">
          <div class="form-group">
            <label for="co-pc">1. Postcode (bijv. 5211, 5611 of 5011)</label>
            <input id="co-pc" type="text" maxlength="7" value="${state.cart.postcode}" oninput="state.cart.postcode=this.value; renderApp();" />
            <div style="font-size:0.88rem; margin-top:0.3rem; font-weight:600; color:${pcInfo.ok ? "var(--primary-mid)" : "#9A2B2B"};">${pcInfo.label}</div>
          </div>

          <div class="form-group">
            <label>2. Kies levering</label>
            <div class="choice-cards">
              <div class="choice-card ${state.cart.deliveryMode === "pickup" ? "selected" : ""}" onclick="state.cart.deliveryMode='pickup'; renderApp();">
                <strong>Gratis afhalen (€ 0)</strong>
                <div style="font-size:0.85rem; color:var(--text-muted);">Loods Boxtel</div>
              </div>
              <div class="choice-card ${state.cart.deliveryMode === "deliver" ? "selected" : ""}" onclick="state.cart.deliveryMode='deliver'; renderApp();">
                <strong>Bezorgen &amp; Monteren (€ 99)</strong>
                <div style="font-size:0.85rem; color:var(--text-muted);">Elektrische bus</div>
              </div>
            </div>
          </div>

          ${state.cart.deliveryMode === "deliver" ? `
            <div class="form-group" style="background:var(--wood-soft); padding:0.75rem; border-radius:var(--radius-sm);">
              <label style="display:flex; align-items:center; gap:0.5rem; margin:0; cursor:pointer;">
                <input type="checkbox" style="width:auto;" ${state.cart.noElevator ? "checked" : ""} onchange="state.cart.noElevator=this.checked; renderApp();" />
                <span>Zonder lift (+ € 30 tiltoeslag → € 129)</span>
              </label>
            </div>
            <div class="form-group" style="margin:0;">
              <label for="co-slot">3. Kies tijdslot</label>
              <select id="co-slot" onchange="state.cart.slot=this.value">
                <option ${state.cart.slot.includes("Donderdag 13") ? "selected" : ""}>Donderdag 13 aug · 13:00 – 16:00 (Elektrische bus)</option>
                <option ${state.cart.slot.includes("Zaterdag 15") ? "selected" : ""}>Zaterdag 15 aug · 09:00 – 12:00 (Elektrische bus)</option>
              </select>
            </div>
          ` : ""}
        </div>

        <div class="card card-sage">
          <h3>Uw gekozen meubels &amp; totaalprijs</h3>
          <ul class="check-list" style="font-size:0.92rem;">
            ${chosenList.map(i => `<li>${i.name} (${i.code})</li>`).join("")}
            <li>Nieuw verzegeld matras (90×200)</li>
          </ul>

          <div style="display:flex; justify-content:space-between; margin-bottom:0.35rem;"><span>${pkg.name}</span><strong>${formatEuro(pkg.basePrice)}</strong></div>
          ${renoCost > 0 ? `<div style="display:flex; justify-content:space-between; margin-bottom:0.35rem;"><span>Renovatie-Upgrade</span><strong>${formatEuro(renoCost)}</strong></div>` : ""}
          ${modsCost > 0 ? `<div style="display:flex; justify-content:space-between; margin-bottom:0.35rem;"><span>Losse modules (${state.cart.extraModules.length}×)</span><strong>${formatEuro(modsCost)}</strong></div>` : ""}
          <div style="display:flex; justify-content:space-between; margin-bottom:0.75rem;"><span>Levering</span><strong>${deliveryCost === 0 ? "Gratis" : formatEuro(deliveryCost)}</strong></div>

          <hr style="border:none; border-top:1px solid var(--sage-border); margin:0.65rem 0;" />
          <div style="display:flex; justify-content:space-between; align-items:baseline;">
            <strong>Totaal (incl. btw/margeregeling)</strong>
            <span class="price-tag">${formatEuro(total)}</span>
          </div>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0.35rem 0 0.9rem;">
            ✓ Terugkoop na 2–4 jaar: <strong>${formatEuro(buybackMin)} – ${formatEuro(buybackMax)} in geld</strong><br />
            ✓ 14 dagen retour (gratis Boxtel / € 49 ophalen · excl. geopend matras) · 12 mnd garantie
          </p>

          <button class="btn btn-primary" style="width:100%;" onclick="state.cart.orderPlaced=true; renderApp();">
            Bestellen (${formatEuro(total)}) →
          </button>
        </div>
      </div>
    </section>
  `;
}

// ---------- 12. Pagina 8a: Terugkoop (/terugkoop) ----------
function renderTerugkoop() {
  const baseFlip = state.buyback.tier === "Compleet" ? 595 : 480;
  const pct = state.buyback.condition === "good" ? 0.30 : 0.20;
  const payout = Math.round(baseFlip * pct);

  return `
    <section>
      ${renderStepStrip(["Kies pakket & staat", "Upload foto-check", "Plan gratis ophaalslot"], 0)}
      <div class="section-header" style="margin-bottom:1rem;">
        <div>
          <h1 style="margin:0;">1-Klik Terugkoopcalculator</h1>
          <p class="compact-lead" style="margin:0.25rem 0 0;">Gratis thuis opgehaald + 20–30% in echt geld (excl. matras/beddengoed).</p>
        </div>
        <button class="btn btn-sm btn-outline" onclick="navigate('/partners')">B2B Trenddata →</button>
      </div>

      <div class="grid-2" style="align-items:start;">
        <div class="card">
          <div class="form-group">
            <label>1. Uw pakket</label>
            <div class="choice-cards">
              <div class="choice-card ${state.buyback.tier === "Basis" ? "selected" : ""}" onclick="state.buyback.tier='Basis'; renderApp();"><strong>Pakket Basis</strong></div>
              <div class="choice-card ${state.buyback.tier === "Compleet" ? "selected" : ""}" onclick="state.buyback.tier='Compleet'; renderApp();"><strong>Pakket Compleet</strong></div>
            </div>
          </div>

          <div class="form-group">
            <label>2. Staat van de meubels</label>
            <div class="choice-cards">
              <div class="choice-card ${state.buyback.condition === "good" ? "selected" : ""}" onclick="state.buyback.condition='good'; renderApp();"><strong>Goed (30%)</strong></div>
              <div class="choice-card ${state.buyback.condition === "light" ? "selected" : ""}" onclick="state.buyback.condition='light'; renderApp();"><strong>Lichte sporen (20%)</strong></div>
            </div>
          </div>

          <div class="form-group">
            <label>3. Foto-check</label>
            <button class="btn btn-sm ${state.buyback.photoUploaded ? "btn-secondary" : "btn-outline"}" onclick="state.buyback.photoUploaded=true; showToast('Foto’s toegevoegd!'); renderApp();">
              ${state.buyback.photoUploaded ? "✓ 3 foto’s goedgekeurd" : "📷 Foto’s uploaden (simulatie)"}
            </button>
          </div>

          <div class="form-group" style="margin:0;">
            <label for="bb-slot">4. Gratis ophaalslot</label>
            <select id="bb-slot" onchange="state.buyback.pickupSlot=this.value">
              <option>Zaterdag 27 juni · 09:00 – 12:00</option>
              <option>Donderdag 2 juli · 13:00 – 16:00</option>
            </select>
          </div>
        </div>

        <div class="card card-sage">
          <span class="badge badge-solid">Uitbetaling op uw rekening</span>
          <div style="margin:0.85rem 0;">
            <span class="price-tag">${formatEuro(payout)}</span>
            <span class="price-sub">${Math.round(pct * 100)}% op de meubels · gratis opgehaald</span>
          </div>
          ${state.buyback.submitted
            ? `<div style="background:var(--surface); padding:0.9rem; border-radius:var(--radius-sm);"><strong>✓ Aangemeld!</strong> Ophaalslot: ${state.buyback.pickupSlot}</div>`
            : `<button class="btn btn-primary" style="width:100%;" onclick="state.buyback.submitted=true; showToast('Terugkoop aangevraagd!'); renderApp();">Gratis ophalen aanvragen (${formatEuro(payout)}) →</button>`
          }
        </div>
      </div>
    </section>
  `;
}

// ---------- 13. Pagina 8b: Partners & B2B Trenddata (/partners) ----------
function renderPartners() {
  return `
    <section>
      <div class="section-header" style="margin-bottom:1rem;">
        <div>
          <span class="badge">AVG-proof · 0 persoonsgegevens</span>
          <h1 style="margin:0.4rem 0 0;">Partners &amp; Trenddata</h1>
          <p class="compact-lead" style="margin:0.25rem 0 0;">Jaar 1: slimmere inkoop in Boxtel. Jaar 2–3: betaalde B2B-rapporten voor huisvesters &amp; woonmerken.</p>
        </div>
        <button class="btn btn-sm btn-outline" onclick="navigate('/terugkoop')">← Terugkoop</button>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Stijl &amp; afwerking (geaggregeerd)</h3>
          <div class="bar-row"><div class="bar-label"><span>Warm Hout</span><strong>58%</strong></div><div class="bar-track"><div class="bar-fill" style="width:58%;"></div></div></div>
          <div class="bar-row"><div class="bar-label"><span>Licht &amp; Rustig</span><strong>42%</strong></div><div class="bar-track"><div class="bar-fill" style="width:42%;"></div></div></div>
          <div class="bar-row"><div class="bar-label"><span>Direct-Flip</span><strong>71%</strong></div><div class="bar-track"><div class="bar-fill" style="width:71%;"></div></div></div>
          <div class="bar-row" style="margin:0;"><div class="bar-label"><span>Renovatie-Upgrade</span><strong>29%</strong></div><div class="bar-track"><div class="bar-fill" style="width:29%;"></div></div></div>
        </div>

        <div class="card">
          <h3>Vraag per stad (Driehoek Boxtel)</h3>
          <div class="bar-row"><div class="bar-label"><span>Eindhoven</span><strong>39%</strong></div><div class="bar-track"><div class="bar-fill" style="width:39%;"></div></div></div>
          <div class="bar-row"><div class="bar-label"><span>Tilburg</span><strong>33%</strong></div><div class="bar-track"><div class="bar-fill" style="width:33%;"></div></div></div>
          <div class="bar-row"><div class="bar-label"><span>’s-Hertogenbosch</span><strong>28%</strong></div><div class="bar-track"><div class="bar-fill" style="width:28%;"></div></div></div>
          <p style="font-size:0.88rem; color:var(--text-muted); margin:1rem 0 0;">Gem. kamer: 11,4 m² · Gem. budget: € 715 · 76% elektrisch bezorgd.</p>
        </div>
      </div>
    </section>
  `;
}

// ---------- 14. Hoofdrender & Initialisatie ----------
function renderApp() {
  const app = document.getElementById("app");
  const r = state.route;

  if (r === "/") app.innerHTML = renderHome();
  else if (r === "/ai-hulp") app.innerHTML = renderAIHulp();
  else if (r === "/pakketten") app.innerHTML = renderPakketten();
  else if (r.startsWith("/product/")) app.innerHTML = renderProductDetail(r.replace("/product/", ""));
  else if (r.startsWith("/samen/")) app.innerHTML = renderSamenKiezen();
  else if (r === "/hoek") app.innerHTML = renderHoekEnPaspoort(null);
  else if (r.startsWith("/paspoort/")) app.innerHTML = renderHoekEnPaspoort(r.replace("/paspoort/", ""));
  else if (r === "/checkout") app.innerHTML = renderCheckout();
  else if (r === "/terugkoop") app.innerHTML = renderTerugkoop();
  else if (r === "/partners") app.innerHTML = renderPartners();
  else app.innerHTML = renderHome();
}

function unlockGate() {
  sessionStorage.setItem("startklaar_unlocked", "1");
  document.getElementById("password-gate").classList.add("hidden");
}

function lockGate() {
  sessionStorage.removeItem("startklaar_unlocked");
  document.getElementById("gate-input").value = "";
  document.getElementById("gate-error").classList.remove("visible");
  document.getElementById("password-gate").classList.remove("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  if (sessionStorage.getItem("startklaar_unlocked") === "1") {
    document.getElementById("password-gate").classList.add("hidden");
  }

  document.getElementById("gate-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (document.getElementById("gate-input").value.trim().toLowerCase() === "startklaar") {
      unlockGate();
      showToast("Welkom bij Startklaar!");
    } else {
      document.getElementById("gate-error").classList.add("visible");
    }
  });

  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    document.getElementById("main-nav").classList.toggle("open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePhotoModal();
  });

  setInterval(() => {
    if (state.shared.secondsLeft > 0) {
      state.shared.secondsLeft -= 1;
      const el = document.getElementById("live-timer");
      if (el) el.textContent = formatTimer(state.shared.secondsLeft);
    }
  }, 1000);

  renderApp();
  updateNavActive();
});
