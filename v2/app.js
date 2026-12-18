/* Startklaar v2 — Interactieve 11-schermen webshop
   Gebouwd vanaf de goedgekeurde wireframes (docs/wireframes/)
   met Lean-prijzen (€ 499 Basis / € 699 Compleet) en 10 Designprincipes.
*/

const DATA = {
  packages: {
    basis: {
      id: "basis",
      name: "Pakket Basis",
      price: 499,
      renovationPrice: 99,
      furnitureValue: 400,
      summary: "Bedframe (90×200), bureau, bureaustoel, kledingkast + nieuw verzegeld matras.",
      items: [
        { key: "bed", label: "Bedframe", id: "BOX-081" },
        { key: "bureau", label: "Bureau", id: "BOX-104" },
        { key: "stoel", label: "Bureaustoel", id: "BOX-121" },
        { key: "kast", label: "Kledingkast", id: "BOX-112" }
      ],
      extras: ["Nieuw verzegeld matras (90×200 cm, hygiënezegel)"]
    },
    compleet: {
      id: "compleet",
      name: "Pakket Compleet",
      price: 699,
      renovationPrice: 125,
      furnitureValue: 530,
      summary: "Alles uit Basis + nachtkastje, wandplank/boekenkastje, nieuw beddengoedpakket, lamp, spiegel en prullenbak.",
      items: [
        { key: "bed", label: "Bedframe", id: "BOX-082" },
        { key: "bureau", label: "Bureau", id: "BOX-105" },
        { key: "stoel", label: "Bureaustoel", id: "BOX-119" },
        { key: "kast", label: "Kledingkast", id: "BOX-113" }
      ],
      extras: [
        "Nieuw verzegeld matras (90×200 cm, hygiënezegel)",
        "Nachtkastje & wandplank/boekenkastje",
        "Nieuw beddengoedpakket + bureaulamp, spiegel & prullenbak"
      ]
    }
  },

  styles: {
    "warm-hout": {
      id: "warm-hout",
      name: "Warm Hout",
      roomImg: "images/studio/kamer-warm-hout-studio.jpg",
      desc: "Natuurlijke houttinten, warm en huiselijk."
    },
    "licht-rustig": {
      id: "licht-rustig",
      name: "Licht & Rustig",
      roomImg: "images/studio/kamer-licht-rustig-studio.jpg",
      desc: "Lichte tinten, rustig en ruimtelijk."
    }
  },

  furniture: [
    {
      id: "BOX-081",
      category: "bed",
      categoryLabel: "Bed",
      name: "Grenen bedframe klassiek (90×200)",
      style: "Warm Hout",
      finish: "standaard",
      price: 119,
      dims: "206 × 96 × 75 cm",
      stock: "Boxtel (1 stuk)",
      condition: "Goede staat — klein krasje aan voeteneinde",
      check: "Constructie stevig · Lattenbodem compleet · Gereinigd",
      img: "images/studio/bed-grenen.jpg"
    },
    {
      id: "BOX-082",
      category: "bed",
      categoryLabel: "Bed",
      name: "Eiken bedframe strak (90×200)",
      style: "Licht & Rustig",
      finish: "Gerenoveerd",
      price: 149,
      dims: "205 × 96 × 78 cm",
      stock: "Boxtel (1 stuk)",
      condition: "Zeer goed — licht opgeschuurd en mat gelakt via WSD Boxtel",
      check: "Constructie stevig · Nieuwe hoekbeugels · Mat gelakt",
      img: "images/studio/bed-eiken.jpg"
    },
    {
      id: "BOX-083",
      category: "bed",
      categoryLabel: "Bed",
      name: "Zwart stalen bedframe modern (90×200)",
      style: "Licht & Rustig",
      finish: "standaard",
      price: 109,
      dims: "204 × 94 × 85 cm",
      stock: "Boxtel (2 stuks)",
      condition: "Zeer goed — strak gepoedercoat frame zonder deuken",
      check: "Lasnaden gecontroleerd · Lattenbodem compleet · Gereinigd",
      img: "images/studio/bed-staal-zwart.jpg"
    },
    {
      id: "BOX-084",
      category: "bed",
      categoryLabel: "Bed",
      name: "Vintage walnoot bedframe (90×200)",
      style: "Warm Hout",
      finish: "Gerenoveerd",
      price: 139,
      dims: "206 × 95 × 82 cm",
      stock: "Showhoek + Boxtel",
      condition: "Zeer goed — karaktervol vintage hout, opnieuw geolied",
      check: "Constructie stevig · Hoofdbord hersteld · Warm geolied",
      img: "images/studio/bed-vintage-walnoot.jpg"
    },
    {
      id: "BOX-104",
      category: "bureau",
      categoryLabel: "Bureau",
      name: "Bureau eiken met ladeblok",
      style: "Warm Hout",
      finish: "standaard",
      price: 89,
      dims: "120 × 60 × 74 cm",
      stock: "Showhoek + Boxtel",
      condition: "Goede staat — lichte kras van 2 cm op linkerhoek",
      check: "Constructie stevig · Lades lopen soepel · Blad geolied",
      img: "images/studio/bureau-eiken.jpg"
    },
    {
      id: "BOX-105",
      category: "bureau",
      categoryLabel: "Bureau",
      name: "Bureau berken compact",
      style: "Licht & Rustig",
      finish: "standaard",
      price: 79,
      dims: "110 × 58 × 74 cm",
      stock: "Boxtel (2 stuks)",
      condition: "Zeer goed — nauwelijks zichtbare gebruikssporen",
      check: "Poten gecontroleerd · Lade soepel · Blad gereinigd",
      img: "images/studio/bureau-berken.jpg"
    },
    {
      id: "BOX-106",
      category: "bureau",
      categoryLabel: "Bureau",
      name: "Modern wit-zwart werkblad bureau",
      style: "Licht & Rustig",
      finish: "standaard",
      price: 75,
      dims: "120 × 60 × 74 cm",
      stock: "Boxtel (2 stuks)",
      condition: "Goede staat — strak mat wit blad met stalen frame",
      check: "Frame waterpas · Krasvrij werkblad · Gereinigd",
      img: "images/studio/bureau-modern-wit.jpg"
    },
    {
      id: "BOX-107",
      category: "bureau",
      categoryLabel: "Bureau",
      name: "Vintage massief teak schrijftafel",
      style: "Warm Hout",
      finish: "Gerenoveerd",
      price: 109,
      dims: "115 × 60 × 75 cm",
      stock: "Boxtel (1 stuk)",
      condition: "Zeer goed — jaren 70 design, geschuurd & gewaxt via WSD",
      check: "Massief hout · 2 lades soepel · Opnieuw gewaxt",
      img: "images/studio/bureau-vintage-hout.jpg"
    },
    {
      id: "BOX-121",
      category: "stoel",
      categoryLabel: "Stoel",
      name: "Retro cognac kuipstoel (houten poten)",
      style: "Warm Hout",
      finish: "Gerenoveerd",
      price: 85,
      dims: "56 × 56 × 84 cm",
      stock: "Showhoek + Boxtel",
      condition: "Zeer goed — warme cognac bekleding, poten nagelopen",
      check: "Stiksel intact · Eiken poten stevig · Gereinigd",
      img: "images/studio/stoel-retro-cognac.jpg"
    },
    {
      id: "BOX-119",
      category: "stoel",
      categoryLabel: "Stoel",
      name: "Bureaustoel saliegroen (modern)",
      style: "Licht & Rustig",
      finish: "Gerenoveerd",
      price: 79,
      dims: "58 × 58 × 92 cm",
      stock: "Showhoek + Boxtel",
      condition: "Zeer goed — nieuwe wieltjes gemonteerd",
      check: "Gasveer getest · Nieuwe wielen · Bekleding gereinigd",
      img: "images/studio/stoel-salie.jpg"
    },
    {
      id: "BOX-120",
      category: "stoel",
      categoryLabel: "Stoel",
      name: "Moderne mesh bureaustoel zwart",
      style: "Licht & Rustig",
      finish: "standaard",
      price: 65,
      dims: "60 × 60 × 96 cm",
      stock: "Boxtel (3 stuks)",
      condition: "Goede staat — ademende rugleuning, gasveer getest",
      check: "Gasveer getest · Wielen soepel · Stoomgereinigd",
      img: "images/studio/stoel-mesh-zwart.jpg"
    },
    {
      id: "BOX-112",
      category: "kast",
      categoryLabel: "Kast",
      name: "Kledingkast 2-deurs warm eiken",
      style: "Warm Hout",
      finish: "standaard",
      price: 139,
      dims: "80 × 55 × 190 cm",
      stock: "Boxtel (1 stuk)",
      condition: "Goede staat — scharnieren vernieuwd",
      check: "Deuren sluiten recht · Hangroede & 3 planken compleet",
      img: "images/studio/kast-hout.jpg"
    },
    {
      id: "BOX-113",
      category: "kast",
      categoryLabel: "Kast",
      name: "Kledingkast 2-deurs mat wit",
      style: "Licht & Rustig",
      finish: "Gerenoveerd",
      price: 149,
      dims: "82 × 54 × 192 cm",
      stock: "Boxtel (1 stuk)",
      condition: "Zeer goed — fris geschilderd & nieuwe greepjes (WSD Boxtel)",
      check: "Nieuwe greepjes · Scharnieren gesteld · Krasvrij",
      img: "images/studio/kast-wit.jpg"
    },
    {
      id: "BOX-115",
      category: "kast",
      categoryLabel: "Kast",
      name: "Ouderwetse massief grenen linnenkast",
      style: "Warm Hout",
      finish: "Gerenoveerd",
      price: 159,
      dims: "95 × 56 × 195 cm",
      stock: "Boxtel (1 stuk)",
      condition: "Zeer goed — karaktervolle klassieke kast met onderlade",
      check: "Massief grenen · Onderlade soepel · Slot & knoppen nagekeken",
      img: "images/studio/kast-vintage-grenen.jpg"
    }
  ]
};

const STATE = {
  // Actieve productdetail-selectie
  detailPkg: "basis",
  detailStyle: "warm-hout",
  detailRenovation: false,
  detailPhotoIdx: 0,
  // Gratis keuzehulp invoer
  aiArea: 14,
  aiCity: "’s-Hertogenbosch",
  aiBudget: 650,
  aiConsent: false,
  aiRenovation: false,
  // Meubelcatalogus filters (pakketten)
  search: "",
  filterCategory: "alle",
  filterStyle: "alle",
  filterFinish: "alle",
  sortCol: "price",
  sortDir: "asc",
  page: 1,
  pageSize: 9,
  cart: [],
  // 24 uur Reservering (STANDAARD UIT — pas aan na expliciet klikken in Winkelmand!)
  reservationActive: false,
  reservationEndsAt: null,
  samenSelection: {
    bed: "BOX-081",
    bureau: "BOX-104",
    stoel: "BOX-121",
    kast: "BOX-112"
  },
  // Winkelmand bezorging & formulier
  postcode: "5211 AB",
  postcodeValid: true,
  delivery: "bezorgen", // afhalen | bezorgen | bezorgen-trap
  timeslot: "Donderdag 18 aug (09:00–13:00)",
  customerName: "Erik de Vries",
  customerEmail: "erik@voorbeeld.nl",
  customerPhone: "06-12345678",
  payment: "iDEAL",
  termsAccepted: false,
  lastOrder: null,
  // QR-paspoort
  qrId: "BOX-104",
  // Terugkoop-portaal
  buybackOrder: "SK-2026-0042",
  buybackPkg: "basis",
  buybackState: "goed", // goed (30%) | licht (20%)
  buybackPhotos: [],
  buybackSlot: "",
  buybackSubmitted: false,
  // Partners (B2B)
  partnerLoggedIn: false
};

/* ---------- Helpers ---------- */
function eur(n) {
  return "€ " + Number(n).toLocaleString("nl-NL");
}

function getDeliveryCost() {
  if (STATE.delivery === "afhalen") return 0;
  if (STATE.delivery === "bezorgen-trap") return 129;
  return 99;
}

function getCartSubtotal() {
  return STATE.cart.reduce((sum, item) => sum + item.price, 0);
}

function getCartFurnitureValue() {
  return STATE.cart.reduce((sum, item) => sum + (item.furnitureValue || item.price), 0);
}

function getFurnitureById(id) {
  return DATA.furniture.find((f) => f.id === id) || DATA.furniture[0];
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 3000);
}

function openLightbox(src, caption) {
  const lb = document.getElementById("lightbox");
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox-img").alt = caption || "Startklaar foto";
  document.getElementById("lightbox-caption").textContent = caption || "";
  lb.classList.remove("hidden");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.add("hidden");
}

function updateCartBadge() {
  const el = document.getElementById("cart-count");
  if (el) el.textContent = String(STATE.cart.length);
  document.getElementById("header-cart-btn").setAttribute("aria-label", "Winkelmand (" + STATE.cart.length + ")");
}

function addPackageToCart(pkgId, styleId, renovation) {
  const pkg = DATA.packages[pkgId];
  const st = DATA.styles[styleId];
  const price = pkg.price + (renovation ? pkg.renovationPrice : 0);
  const finishLabel = renovation ? " (Gerenoveerd)" : "";
  STATE.cart.push({
    uid: `pkg-${pkgId}-${styleId}-${renovation ? "ren" : "df"}-${Date.now()}`,
    type: "package",
    pkgId,
    styleId,
    renovation,
    title: `${pkg.name} — ${st.name}${finishLabel}`,
    price,
    furnitureValue: pkg.furnitureValue,
    img: st.roomImg
  });
  // Reservering blijft standaard uit tot de gebruiker daar expliciet op klikt in de Winkelmand
  updateCartBadge();
  showToast(`${pkg.name} toegevoegd aan je Winkelmand`);
  navigate("/winkelmand");
}

function addFurnitureToCart(itemId) {
  const item = getFurnitureById(itemId);
  STATE.cart.push({
    uid: `item-${item.id}-${Date.now()}`,
    type: "item",
    itemId: item.id,
    title: `${item.name} (${item.id})`,
    price: item.price,
    furnitureValue: item.price,
    img: item.img
  });
  updateCartBadge();
  showToast(`${item.name} toegevoegd aan je Winkelmand`);
}

function removeFromCart(uid) {
  const removed = STATE.cart.find(item => item.uid === uid);
  STATE.cart = STATE.cart.filter((i) => i.uid !== uid);
  if (STATE.cart.length === 0) {
    STATE.reservationActive = false;
    STATE.reservationEndsAt = null;
  }
  updateCartBadge();
  render();
  if (removed) showToast(removed.title + " verwijderd uit je winkelmand");
}

function activateReservationFromCart() {
  if (STATE.cart.length === 0) {
    showToast("Zet eerst een pakket of meubel in je Winkelmand.");
    return;
  }
  STATE.reservationActive = true;
  if (!STATE.reservationEndsAt) {
    STATE.reservationEndsAt = Date.now() + 24 * 60 * 60 * 1000;
  }
  showToast("Reservering van 24 uur aangezet! Bekijk je keuze bij Samen kiezen.");
  navigate("/samen-kiezen");
}

function stopReservation() {
  STATE.reservationActive = false;
  STATE.reservationEndsAt = null;
  showToast("Reservering van 24 uur is uitgezet.");
  render();
}

function formatRemainingTime() {
  if (!STATE.reservationActive || !STATE.reservationEndsAt) return "00:00:00";
  const diff = Math.max(0, STATE.reservationEndsAt - Date.now());
  const hrs = Math.floor(diff / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
}

/* ---------- Routing ---------- */
function getRoute() {
  const raw = (window.location.hash || "#/").replace(/^#/, "");
  return raw.startsWith("/") ? raw : "/" + raw;
}

function setMobileMenuOpen(open) {
  document.getElementById("main-nav").classList.toggle("open", open);
  const menuButton = document.getElementById("mobile-menu-btn");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
}

function resetNavigation() {
  setMobileMenuOpen(false);
  window.scrollTo({ top: 0, behavior: "instant" });
}

function navigate(path) {
  const hash = "#" + path;
  if (window.location.hash === hash) {
    resetNavigation();
    return;
  }
  window.location.hash = hash;
}

function updateActiveNav(route) {
  const links = document.querySelectorAll(".main-nav a");
  links.forEach((a) => {
    const target = a.getAttribute("data-route");
    const isMatch =
      route === target ||
      (target === "/pakketten" && (route.startsWith("/product") || route === "/meubels")) ||
      (target === "/showhoek" && route.startsWith("/qr-paspoort"));
    a.classList.toggle("current", isMatch);
    if (isMatch) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  const cartBtn = document.getElementById("header-cart-btn");
  if (cartBtn) {
    cartBtn.classList.toggle("current", route === "/winkelmand" || route === "/bestelling-bevestigd");
  }
}

/* ---------- 1. HOMEPAGE ---------- */
function renderFaq() {
  return `    <section class="section" aria-labelledby="faq-title">
      <h2 id="faq-title">Veelgestelde vragen</h2>
      <div class="faq-list">
        <details class="card disclosure">
          <summary>Zijn alle meubels tweedehands?</summary>
          <p>De meubels zijn tweedehands en gecontroleerd. Bij een kamerpakket zit een nieuw, verzegeld matras.</p>
        </details>
        <details class="card disclosure">
          <summary>Kan ik de meubels eerst bekijken?</summary>
          <p>Ja, in de <a href="#/showhoek">showhoek</a> kun je de meubels bekijken en voelen.</p>
        </details>
        <details class="card disclosure">
          <summary>Wat kost bezorgen en monteren?</summary>
          <p>Afhalen in Boxtel is gratis. Bezorgen en monteren kost € 99 op de begane grond of met lift, en € 129 als we de trap op moeten.</p>
        </details>
        <details class="card disclosure">
          <summary>Hoe werkt terugkoop?</summary>
          <p>Na 2 tot 4 jaar kun je terugkoop aanvragen. Afhankelijk van de staat krijg je 20% tot 30% van de meubelwaarde terug. <a href="#/terugkoop">Bekijk de voorwaarden</a>.</p>
        </details>
      </div>
    </section>
`;
}

function finishBadge(item) {
  return item.finish === "Gerenoveerd" ? '<span class="badge badge-wood">Gerenoveerd</span>' : "";
}

function rating(score) {
  return `<div class="review-stars" role="img" aria-label="Voorbeeldscore ${score} van 5 sterren">${"★".repeat(score)}${"☆".repeat(5 - score)} <small>${score}/5</small></div>`;
}

function renderHome() {
  return `
    <section class="hero">
      <div>
        <h1>Richt samen je eerste kamer in</h1>
        <p>Vanaf € 499 krijg je gecontroleerde tweedehands meubels en een nieuw, verzegeld matras.</p>
        <div class="actions">
          <a href="#/pakketten" class="btn btn-primary">Bekijk pakketten</a>
          <a href="#/ai-hulp" class="btn btn-secondary">Gratis keuzehulp</a>
        </div>
      </div>
      <div class="hero-img-wrap" onclick="openLightbox('images/studio/kamer-warm-hout-studio.jpg', 'Pakket Basis — Stijl Warm Hout (€ 499)')">
        <img src="images/studio/kamer-warm-hout-studio.jpg" alt="Ingerichte studentenkamer in stijl Warm Hout" />
        <span class="img-caption">Studio-opstelling · Stijl Warm Hout</span>
      </div>
    </section>

    <section class="section">
      <h2>Hoe Startklaar werkt in 3 stappen</h2>
      <div class="grid-3">
        <div class="card">
          <span class="badge badge-wood" style="margin-bottom: 0.5rem;">Stap 1</span>
          <h3>Kies samen een pakket</h3>
          <p class="muted">Vul kamermaten en budget in bij de keuzehulp of kies direct Pakket Basis (€ 499) of Compleet (€ 699).</p>
          <div class="actions"><a href="#/ai-hulp" class="btn btn-primary btn-sm">Naar de keuzehulp</a></div>
        </div>
        <div class="card">
          <span class="badge badge-wood" style="margin-bottom: 0.5rem;">Stap 2</span>
          <h3 class="cart-heading">Winkelmand &amp; optioneel reserveren</h3>
          <p class="muted">Nog even overleggen? Probeer in de winkelmand de reservering van 24 uur.</p>
          <div class="actions"><a href="#/winkelmand" class="btn btn-primary btn-sm">Naar Winkelmand</a></div>
        </div>
        <div class="card">
          <span class="badge badge-wood" style="margin-bottom: 0.5rem;">Stap 3</span>
          <h3>Geleverd &amp; later teruggekocht</h3>
          <p class="muted">Gratis afhalen in Boxtel of bezorgd &amp; gemonteerd (€ 99 / € 129). Na 2–4 jaar 20–30% terug in geld.</p>
          <div class="actions"><a href="#/terugkoop" class="btn btn-primary btn-sm">Hoe terugkoop werkt</a></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <div>
          <h2>Kamerpakketten uit loods Boxtel</h2>
          <p class="muted" style="margin:0;">Optioneel laten renoveren via WSD Boxtel.</p>
        </div>
        <a href="#/pakketten" class="btn btn-secondary btn-sm">Alle pakketten &amp; losse modules →</a>
      </div>
      <div class="grid-2">
        <div class="card">
          <img src="images/studio/kamer-warm-hout-studio.jpg" alt="Pakket Basis" class="card-img" onclick="openLightbox('images/studio/kamer-warm-hout-studio.jpg', 'Pakket Basis — € 499')" />
          <div style="display:flex; justify-content:space-between; align-items:baseline; gap:0.5rem;">
            <h3>Pakket Basis</h3>
            <span class="price-tag">€ 499</span>
          </div>
          <p class="muted">${DATA.packages.basis.summary}</p>
          <p class="small muted">Optioneel laten renoveren (+ € 99)</p>
          <div class="actions">
            <button type="button" class="btn btn-primary" onclick="openProduct('basis', 'warm-hout')">Bekijk Pakket Basis</button>
            <button type="button" class="btn btn-secondary" onclick="addPackageToCart('basis', 'warm-hout', false)">In Winkelmand</button>
          </div>
        </div>
        <div class="card">
          <img src="images/studio/kamer-licht-rustig-studio.jpg" alt="Pakket Compleet" class="card-img" onclick="openLightbox('images/studio/kamer-licht-rustig-studio.jpg', 'Pakket Compleet — € 699')" />
          <div style="display:flex; justify-content:space-between; align-items:baseline; gap:0.5rem;">
            <h3>Pakket Compleet</h3>
            <span class="price-tag">€ 699</span>
          </div>
          <p class="muted">${DATA.packages.compleet.summary}</p>
          <p class="small muted">Optioneel laten renoveren (+ € 125)</p>
          <div class="actions">
            <button type="button" class="btn btn-primary" onclick="openProduct('compleet', 'licht-rustig')">Bekijk Pakket Compleet</button>
            <button type="button" class="btn btn-secondary" onclick="addPackageToCart('compleet', 'licht-rustig', false)">In Winkelmand</button>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <div>
          <h2>Uitgelicht uit de meubelcatalogus</h2>
          <p class="muted" style="margin:0;">Van modern &amp; simpel tot ouder, warm massief hout — gefotografeerd in onze vaste loods-studio in Boxtel.</p>
        </div>
        <a href="#/pakketten" class="btn btn-secondary btn-sm">Alle ${DATA.furniture.length} meubels bekijken →</a>
      </div>
      <div class="catalog-grid-4">
        ${["BOX-083", "BOX-107", "BOX-121", "BOX-115"].map((id) => {
          const item = getFurnitureById(id);
          return `
            <article class="catalog-card">
              <div class="catalog-img-wrap" onclick="openLightbox('${item.img}', '${item.name} (${item.id}) — ${item.dims}')">
                <img src="${item.img}" alt="${item.name}" loading="lazy" />
              </div>
              <div class="catalog-card-body">
                <div class="catalog-meta-row">
                  ${finishBadge(item)}
                  <span class="small muted">${item.style}</span>
                </div>
                <div class="catalog-title-row">
                  <h3>${item.name}</h3>
                  <span class="catalog-price">${eur(item.price)}</span>
                </div>
                <p class="small muted" style="margin:0;">${item.dims}</p>
                <div class="catalog-card-actions">
                  <button type="button" class="btn btn-primary btn-sm" onclick="addFurnitureToCart('${item.id}')">Winkelmand</button>
                  <button type="button" class="btn btn-secondary btn-sm" onclick="openQr('${item.id}')">Details</button>
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>

    <section class="section">
      <h2>Korte vergelijking</h2>
      <p class="table-tip small muted">Veeg opzij voor alle kolommen.</p>
      <div class="table-plain" tabindex="0" role="region" aria-label="Vergelijk de opties">
        <table class="compare-table">
          <thead>
            <tr>
              <th></th>
              <th>Startklaar</th>
              <th>IKEA</th>
              <th>Huren</th>
              <th>Marktplaats</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1 totaalprijs</td>
              <td>✓ € 499 / € 699</td>
              <td>Losse items</td>
              <td>Duur (3–4 jr)</td>
              <td>✗ Onzeker</td>
            </tr>
            <tr>
              <td>Zien &amp; voelen</td>
              <td>✓ Showhoek</td>
              <td>✓ Winkel</td>
              <td>✗ Nee</td>
              <td>Losse adressen</td>
            </tr>
            <tr>
              <td>Bezorging</td>
              <td>✓ € 99 / gratis</td>
              <td>Meerprijs</td>
              <td>✓ Incl.</td>
              <td>✗ Zelf ophalen</td>
            </tr>
            <tr>
              <td>Terugkoop</td>
              <td>✓ 20–30% geld</td>
              <td>Zelf brengen</td>
              <td>✗ € 0</td>
              <td>Zelf verkopen</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="section">
      <h2>Wat ouders belangrijk vinden</h2>
      <p class="muted">Drie fictieve ervaringen voor deze demo.</p>
      <div class="grid-3">
        <div class="card">
          ${rating(5)}
          <p><strong>“Eindelijk vooraf weten wat het kost.”</strong></p>
          <p class="small muted">“We zijn eerst samen naar de showhoek gereden om het matras en de kast te zien. Binnen één ochtend stond alles gemonteerd in Den Bosch.” — <em>Erik (54), vader van student</em></p>
        </div>
        <div class="card">
          ${rating(4)}
          <p><strong>“Geen gedoe met aanhangers of Marktplaats.”</strong></p>
          <p class="small muted">“De combinatie van goede tweedehands meubels met een nieuw verzegeld matras gaf direct vertrouwen.” — <em>Marieke (51), Eindhoven</em></p>
        </div>
        <div class="card">
          ${rating(5)}
          <p><strong>“12 maanden garantie + 20–30% terugkoop.”</strong></p>
          <p class="small muted">“Fijn dat het geen duur huurcontract is, maar eigen spullen die na de studie gewoon weer gratis worden opgehaald.” — <em>Peter (48), Tilburg</em></p>
        </div>
      </div>
    </section>

    ${renderFaq()}
  `;
}

/* ---------- 2. AI-INRICHTINGSHULP ---------- */
function renderAdvice() {
  if (!STATE.aiConsent) return `<h2>Jouw pakketadvies</h2>
    <p>Geef toestemming om Basis en Compleet te vergelijken op ruimte en budget.</p>
    <a href="#/pakketten">Zelf pakketten bekijken</a>`;

  const cost = pkg => pkg.price + (STATE.aiRenovation ? pkg.renovationPrice : 0);
  const delivery = 99;
  const minArea = 13;
  const completeCost = cost(DATA.packages.compleet) + delivery;
  const space = STATE.aiArea >= minArea;
  const affordable = STATE.aiBudget >= completeCost;
  const pkg = space && affordable ? DATA.packages.compleet : DATA.packages.basis;
  const price = cost(pkg);
  const total = price + delivery;
  const style = pkg.id === "basis" ? "warm-hout" : "licht-rustig";
  const reason = !space
    ? `Voor je kamer van ${STATE.aiArea} m² adviseren we de compacte basis. Voor Compleet met extra meubels rekenen we vanaf ${minArea} m².`
    : !affordable
      ? `Je kamer is ${STATE.aiArea} m². Compleet kost met bezorging ${eur(completeCost)}, boven je budget van ${eur(STATE.aiBudget)}.`
      : `Je kamer van ${STATE.aiArea} m² haalt de richtgrens van ${minArea} m² voor de extra meubels. Compleet blijft binnen je budget van ${eur(STATE.aiBudget)}.`;
  const warning = price > STATE.aiBudget
    ? `Ook bij afhalen kom je ${eur(price - STATE.aiBudget)} boven je budget uit.`
    : total > STATE.aiBudget ? "Dit past alleen bij gratis afhalen in Boxtel binnen je budget." : "";
  return `<span class="badge badge-sage">${price > STATE.aiBudget ? "Geen pakket binnen budget" : "Jouw pakketadvies"}</span>
    <h2>${pkg.name}</h2>
    <p>${reason}</p>
    <p>${pkg.summary}</p>
    <p><strong>${eur(total)} met bezorging in ${STATE.aiCity}</strong><br>
      ${eur(price)} bij afhalen in Boxtel${STATE.aiRenovation ? ", inclusief renovatie" : ""}.</p>
    ${warning ? `<p class="notice"><strong>${warning}</strong></p>` : ""}
    <p class="small muted">De oppervlakte is een richtlijn. Controleer de meubelmaten en ruimte voor deuren. Zonder lift kan bezorgen € 30 extra kosten.</p>
    <div class="actions">
      <button type="button" class="btn btn-primary" onclick="openProduct('${pkg.id}', '${style}', ${STATE.aiRenovation})">Bekijk maten en kies je stijl</button>
      <a href="#/pakketten" class="btn btn-secondary">Vergelijk pakketten</a>
    </div>`;
}

function updateAdvice(input, key) {
  STATE[key] = input.type === "range" ? Number(input.value) : input.type === "checkbox" ? input.checked : input.value;
  if (input.type === "range") {
    input.labels[0].querySelector("strong").textContent = key === "aiArea" ? input.value + " m²" : eur(STATE.aiBudget);
  }
  document.getElementById("advice").innerHTML = renderAdvice();
}

function renderAiHulp() {

  return `
    <div class="breadcrumb">
      <a href="#/">Home</a> <span>›</span> <span>Gratis keuzehulp</span>
    </div>
    <h1>Gratis keuzehulp</h1>
    <p class="muted">Vul je kamermaten, stad en budget in voor een gratis voorbeeldadvies.</p>

    <div class="grid-2">
      <div class="card">
        <h2>Je kamer en budget</h2>

        <div class="field-group">
          <label for="ai-area">Kameroppervlakte: <strong>${STATE.aiArea} m²</strong></label>
          <input id="ai-area" type="range" min="9" max="24" value="${STATE.aiArea}" oninput="updateAdvice(this, 'aiArea')" style="width:100%; accent-color: var(--primary);" />
        </div>

        <div class="field-group">
          <label for="ai-city">Studentenstad</label>
          <select id="ai-city" onchange="updateAdvice(this, 'aiCity')">
            <option value="’s-Hertogenbosch" ${STATE.aiCity === "’s-Hertogenbosch" ? "selected" : ""}>’s-Hertogenbosch (20 min vanaf Boxtel)</option>
            <option value="Eindhoven" ${STATE.aiCity === "Eindhoven" ? "selected" : ""}>Eindhoven (22 min vanaf Boxtel)</option>
            <option value="Tilburg" ${STATE.aiCity === "Tilburg" ? "selected" : ""}>Tilburg (24 min vanaf Boxtel)</option>
          </select>
        </div>

        <div class="field-group">
          <label for="ai-budget">Richtbudget (incl. bezorging): <strong>${eur(STATE.aiBudget)}</strong></label>
          <input id="ai-budget" type="range" min="500" max="950" step="25" value="${STATE.aiBudget}" oninput="updateAdvice(this, 'aiBudget')" style="width:100%; accent-color: var(--primary);" />
        </div>

        <div class="field-group">
          <label class="advice-check"><input type="checkbox" ${STATE.aiRenovation ? "checked" : ""} onchange="updateAdvice(this, 'aiRenovation')" />
            Renovatie meerekenen (Basis + € 99, Compleet + € 125)</label>
        </div>
        <label class="advice-check consent-line"><input id="ai-consent" type="checkbox" ${STATE.aiConsent ? "checked" : ""} onchange="updateAdvice(this, 'aiConsent')" />
          Ik geef toestemming om mijn invoer voor dit pakketadvies te gebruiken.</label>
        <p class="small muted">De berekening gebeurt alleen in deze browser. Je kunt het vinkje weer uitzetten.</p>
      </div>
      <div class="card" id="advice" aria-live="polite">${renderAdvice()}</div>
    </div>
  `;
}

/* ---------- 3. PAKKETTEN & LOSSE MODULES ---------- */
function sortTable(col) {
  if (STATE.sortCol === col) {
    STATE.sortDir = STATE.sortDir === "asc" ? "desc" : "asc";
  } else {
    STATE.sortCol = col;
    STATE.sortDir = "asc";
  }
  STATE.page = 1;
  render();
}

function sortArrow(col) {
  if (STATE.sortCol !== col) return "▲▼";
  return STATE.sortDir === "asc" ? "▲" : "▼";
}

function searchFurniture(query) {
  STATE.search = query;
  STATE.page = 1;
  const template = document.createElement("template");
  template.innerHTML = renderPakketten(true);
  document.getElementById("catalog-results").replaceChildren(...template.content.querySelector("#catalog-results").childNodes);
}

function renderPakketten(onlyFurniture = false) {
  const categories = [
    { key: "alle", label: "Alle meubels", count: DATA.furniture.length },
    { key: "bed", label: "Bedden", count: DATA.furniture.filter((f) => f.category === "bed").length },
    { key: "bureau", label: "Bureaus", count: DATA.furniture.filter((f) => f.category === "bureau").length },
    { key: "stoel", label: "Bureaustoelen", count: DATA.furniture.filter((f) => f.category === "stoel").length },
    { key: "kast", label: "Kasten", count: DATA.furniture.filter((f) => f.category === "kast").length }
  ];

  let rows = DATA.furniture.filter((item) => {
    const q = STATE.search.trim().toLowerCase();
    const matchC = STATE.filterCategory === "alle" || item.category === STATE.filterCategory;
    const matchQ = !q || item.style.toLowerCase().includes(q) || item.name.toLowerCase().includes(q) || item.id.toLowerCase().includes(q) || item.dims.toLowerCase().includes(q) || item.condition.toLowerCase().includes(q);
    const matchS = STATE.filterStyle === "alle" || item.style === STATE.filterStyle;
    const matchF = STATE.filterFinish === "alle" || item.finish === STATE.filterFinish;
    return matchC && matchQ && matchS && matchF;
  });

  rows.sort((a, b) => {
    const va = a[STATE.sortCol];
    const vb = b[STATE.sortCol];
    const cmp = typeof va === "number" ? va - vb : String(va).localeCompare(String(vb), "nl");
    return STATE.sortDir === "asc" ? cmp : -cmp;
  });

  const total = rows.length;
  const totalPages = Math.max(1, Math.ceil(total / STATE.pageSize));
  if (STATE.page > totalPages) STATE.page = totalPages;
  const startIdx = (STATE.page - 1) * STATE.pageSize;
  const paged = rows.slice(startIdx, startIdx + STATE.pageSize);

  return `
${onlyFurniture ? '<a href="#/pakketten">‹ Terug naar pakketten</a>' : `    <div class="breadcrumb">
      <a href="#/">Home</a> <span>›</span> <span>Pakketten &amp; Catalogus</span>
    </div>
    <h1>Pakketten &amp; Meubelcatalogus</h1>
    <p class="muted">Kies een pakket of <a href="#/meubels">zoek losse meubels</a>. Je krijgt 12 maanden garantie.</p>

    <section class="section">
      <h2>Complete kamerpakketten</h2>
      <details class="disclosure package-story">
        <summary>Waarom kiezen voor een pakket? Een voorbeeld van een ouder</summary>
        ${rating(4)}
        <p>“De combinatie van goede tweedehands meubels met een nieuw verzegeld matras gaf direct vertrouwen.”</p>
        <p class="small muted">Marieke, 51 jaar. Fictief voorbeeld voor deze demo.</p>
      </details>
      <div class="grid-2">
        <div class="card">
          <img src="images/studio/kamer-warm-hout-studio.jpg" alt="Pakket Basis" class="card-img" onclick="openLightbox('images/studio/kamer-warm-hout-studio.jpg', 'Pakket Basis — € 499')" />
          <div style="display:flex; justify-content:space-between; align-items:baseline;">
            <h3>Pakket Basis</h3>
            <span class="price-tag">€ 499</span>
          </div>
          <p class="muted">${DATA.packages.basis.summary}</p>
          <p class="small"><strong>Laten renoveren via WSD Boxtel:</strong> + € 99</p>
          <div class="actions">
            <button type="button" class="btn btn-primary" onclick="openProduct('basis', 'warm-hout')">Bekijk &amp; stel samen</button>
            <button type="button" class="btn btn-secondary" onclick="addPackageToCart('basis', 'warm-hout', false)">In Winkelmand</button>
          </div>
        </div>

        <div class="card">
          <img src="images/studio/kamer-licht-rustig-studio.jpg" alt="Pakket Compleet" class="card-img" onclick="openLightbox('images/studio/kamer-licht-rustig-studio.jpg', 'Pakket Compleet — € 699')" />
          <div style="display:flex; justify-content:space-between; align-items:baseline;">
            <h3>Pakket Compleet</h3>
            <span class="price-tag">€ 699</span>
          </div>
          <p class="muted">${DATA.packages.compleet.summary}</p>
          <p class="small"><strong>Laten renoveren via WSD Boxtel:</strong> + € 125</p>
          <div class="actions">
            <button type="button" class="btn btn-primary" onclick="openProduct('compleet', 'licht-rustig')">Bekijk &amp; stel samen</button>
            <button type="button" class="btn btn-secondary" onclick="addPackageToCart('compleet', 'licht-rustig', false)">In Winkelmand</button>
          </div>
        </div>
      </div>
    </section>

`}
    <section class="section">
      <div class="section-header">
        <div>
          ${onlyFurniture ? '<h1>Losse meubels</h1>' : '<h2>Losse meubels</h2>'}
          <p class="muted" style="margin:0;">Voorbeeldvoorraad in Boxtel. Kies een foto om in te zoomen.</p>
        </div>
        <a href="#/ai-hulp" class="btn btn-secondary btn-sm">Hulp nodig? Start de keuzehulp</a>
      </div>

      <div class="category-tabs" role="group" aria-label="Filter op categorie">
        ${categories.map((cat) => `
          <button type="button" aria-pressed="${STATE.filterCategory === cat.key}" class="pill-btn ${STATE.filterCategory === cat.key ? "active" : ""}" onclick="STATE.filterCategory='${cat.key}'; STATE.page=1; render();">
            ${cat.label} (${cat.count})
          </button>
        `).join("")}
      </div>

      <div class="search-bar">
        <input type="search" aria-label="Zoek meubels" placeholder="Zoek op meubel, stijl, ID of maat" oninput="searchFurniture(this.value)" />
        <select aria-label="Filter op stijl" onchange="STATE.filterStyle = this.value; STATE.page = 1; render();">
          <option value="alle" ${STATE.filterStyle === "alle" ? "selected" : ""}>Alle stijlen</option>
          <option value="Warm Hout" ${STATE.filterStyle === "Warm Hout" ? "selected" : ""}>Warm Hout</option>
          <option value="Licht & Rustig" ${STATE.filterStyle === "Licht & Rustig" ? "selected" : ""}>Licht &amp; Rustig</option>
        </select>
        <select aria-label="Filter op afwerking" onchange="STATE.filterFinish = this.value; STATE.page = 1; render();">
          <option value="alle" ${STATE.filterFinish === "alle" ? "selected" : ""}>Alle afwerkingen</option>
          <option value="standaard" ${STATE.filterFinish === "standaard" ? "selected" : ""}>Standaard</option>
          <option value="Gerenoveerd" ${STATE.filterFinish === "Gerenoveerd" ? "selected" : ""}>Gerenoveerd</option>
        </select>
        <select aria-label="Sorteer catalogus" onchange="const [c,d]=this.value.split(':'); STATE.sortCol=c; STATE.sortDir=d; STATE.page=1; render();">
          <option value="price:asc" ${STATE.sortCol === "price" && STATE.sortDir === "asc" ? "selected" : ""}>Prijs: laag → hoog</option>
          <option value="price:desc" ${STATE.sortCol === "price" && STATE.sortDir === "desc" ? "selected" : ""}>Prijs: hoog → laag</option>
          <option value="name:asc" ${STATE.sortCol === "name" && STATE.sortDir === "asc" ? "selected" : ""}>Naam: A → Z</option>
        </select>
      </div>

      <div id="catalog-results">
      <p role="status" class="small"><strong>${total} ${total === 1 ? "meubel" : "meubels"} gevonden</strong></p>
      ${paged.length === 0 ? `
        <div class="card" style="text-align:center; padding: 2rem;">
          <p class="muted" style="margin-bottom:0.75rem;">Geen meubels gevonden voor deze combinatie van filters.</p>
          <button type="button" class="btn btn-secondary btn-sm" onclick="STATE.search=''; STATE.filterCategory='alle'; STATE.filterStyle='alle'; STATE.filterFinish='alle'; STATE.page=1; render();">Filters wissen</button>
        </div>
      ` : `
        <div class="catalog-grid">
          ${paged.map((item) => `
            <article class="catalog-card">
              <div class="catalog-img-wrap" onclick="openLightbox('${item.img}', '${item.name} (${item.id}) — ${item.dims}')">
                <img src="${item.img}" alt="${item.name}" loading="lazy" />
              </div>
              <div class="catalog-card-body">
                <div class="catalog-meta-row">
                  ${finishBadge(item)}
                  <span class="small muted"><code>${item.id}</code> · ${item.style}</span>
                </div>
                <div class="catalog-title-row">
                  <h3>${item.name}</h3>
                  <span class="catalog-price">${eur(item.price)}</span>
                </div>
                <p class="small muted" style="margin:0;">${item.dims} · ${item.stock}</p>
                <p class="small" style="margin:0; color:var(--text-muted);">${item.condition}</p>
                <div class="catalog-card-actions">
                  <button type="button" class="btn btn-primary btn-sm" onclick="addFurnitureToCart('${item.id}')">Winkelmand</button>
                  <button type="button" class="btn btn-secondary btn-sm" onclick="openQr('${item.id}')">QR-paspoort</button>
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      `}

      <div class="pagination">
        <span>Toon ${total === 0 ? 0 : startIdx + 1}–${Math.min(startIdx + STATE.pageSize, total)} van ${total} meubels</span>
        <div style="display:flex; gap:0.4rem; align-items:center;">
          <button type="button" class="btn btn-secondary btn-sm" ${STATE.page <= 1 ? "disabled" : ""} onclick="STATE.page--; render();">◀ Vorige</button>
          <span>Pagina ${STATE.page} / ${totalPages}</span>
          <button type="button" class="btn btn-secondary btn-sm" ${STATE.page >= totalPages ? "disabled" : ""} onclick="STATE.page++; render();">Volgende ▶</button>
        </div>
      </div>
      </div>
    </section>
  `;
}

/* ---------- 4. PRODUCTDETAIL ---------- */
function openProduct(pkgId, styleId, renovation = false) {
  STATE.detailRenovation = renovation;
  STATE.detailPkg = pkgId || "basis";
  STATE.detailStyle = styleId || "warm-hout";
  STATE.detailPhotoIdx = 0;
  navigate("/product");
}

function renderProductDetail() {
  const pkg = DATA.packages[STATE.detailPkg];
  const st = DATA.styles[STATE.detailStyle];
  const total = pkg.price + (STATE.detailRenovation ? pkg.renovationPrice : 0);
  const items = pkg.items.map((x) => {
    const styleName = st.name;
    return DATA.furniture.find((f) => f.category === x.key && f.style === styleName) || getFurnitureById(x.id);
  });

  const gallery = [
    { src: st.roomImg, cap: `${pkg.name} — Kameropstelling ${st.name}` },
    ...items.slice(0, 3).map((it) => ({ src: it.img, cap: `${it.name} (${it.id}) · ${it.dims}` }))
  ];
  const activePhoto = gallery[STATE.detailPhotoIdx] || gallery[0];

  return `
    <div class="breadcrumb">
      <a href="#/">Home</a> <span>›</span>
      <a href="#/pakketten">Pakketten</a> <span>›</span>
      <span>${pkg.name} — ${st.name}</span>
    </div>

    <div class="grid-2" style="margin-bottom: 2rem;">
      <div>
        <img src="${activePhoto.src}" alt="${activePhoto.cap}" class="gallery-main" onclick="openLightbox('${activePhoto.src}', '${activePhoto.cap}')" />
        <p class="small muted" style="margin-bottom:0.6rem;">${activePhoto.cap} (klik op foto om te vergroten)</p>
        <div class="thumb-row">
          ${gallery.map((g, idx) => `
            <button type="button" class="thumb-btn ${idx === STATE.detailPhotoIdx ? "active" : ""}" onclick="STATE.detailPhotoIdx=${idx}; render();">
              <img src="${g.src}" alt="${g.cap}" />
            </button>
          `).join("")}
        </div>
      </div>

      <div class="card">
        <span class="badge badge-sage" style="margin-bottom:0.5rem;">Direct op voorraad · Loods Boxtel</span>
        <h1>${pkg.name} — ${st.name}</h1>
        <p class="price-tag">${eur(total)} <span class="price-sub">incl. btw nieuw &amp; margeregeling flip</span></p>

        <div class="field-group">
          <label>Kies pakket</label>
          <div class="pill-group">
            <button type="button" class="pill-btn ${STATE.detailPkg === "basis" ? "active" : ""}" onclick="STATE.detailPkg='basis'; render();">Pakket Basis (€ 499)</button>
            <button type="button" class="pill-btn ${STATE.detailPkg === "compleet" ? "active" : ""}" onclick="STATE.detailPkg='compleet'; render();">Pakket Compleet (€ 699)</button>
          </div>
        </div>

        <div class="field-group">
          <label>Kies stijl</label>
          <div class="pill-group">
            <button type="button" class="pill-btn ${STATE.detailStyle === "warm-hout" ? "active" : ""}" onclick="STATE.detailStyle='warm-hout'; STATE.detailPhotoIdx=0; render();">Warm Hout</button>
            <button type="button" class="pill-btn ${STATE.detailStyle === "licht-rustig" ? "active" : ""}" onclick="STATE.detailStyle='licht-rustig'; STATE.detailPhotoIdx=0; render();">Licht &amp; Rustig</button>
          </div>
        </div>

        <div class="field-group">
          <label>Kies afwerking</label>
          <div class="radio-stack">
            <label class="radio-card ${!STATE.detailRenovation ? "selected" : ""}">
              <input type="radio" name="det-fin" ${!STATE.detailRenovation ? "checked" : ""} onchange="STATE.detailRenovation=false; render();" />
              <span><strong>Standaard (€ 0)</strong> — gecontroleerd &amp; gereinigd</span>
            </label>
            <label class="radio-card ${STATE.detailRenovation ? "selected" : ""}">
              <input type="radio" name="det-fin" ${STATE.detailRenovation ? "checked" : ""} onchange="STATE.detailRenovation=true; render();" />
              <span><strong>Laten renoveren (+ ${eur(pkg.renovationPrice)})</strong> — geschuurd &amp; gelakt via WSD Boxtel</span>
            </label>
          </div>
        </div>

        <div class="notice">
          <strong>Wettelijke zekerheid:</strong> 14 dagen bedenktijd (verzegeld matras uitgezonderd na openen zegel) · 12 mnd garantie · 20–30% terugkoop in geld na 2–4 jaar.
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary" onclick="addPackageToCart('${STATE.detailPkg}', '${STATE.detailStyle}', ${STATE.detailRenovation})">In Winkelmand (${eur(total)})</button>
          <a href="#/showhoek" class="btn btn-secondary">Fysiek bekijken in showhoek</a>
        </div>
      </div>
    </div>

    <section class="section">
      <h2>Exacte inhoud, maten &amp; eerlijke staat per meubel</h2>
      <p class="table-tip small muted">Veeg opzij voor alle kolommen.</p>
      <div class="table-plain" tabindex="0" role="region" aria-label="Tabel met meer kolommen rechts">
        <table>
          <thead>
            <tr>
              <th>Meubel</th>
              <th>Afmetingen</th>
              <th>Eerlijke staat &amp; gebruikssporen</th>
              <th>Paspoort</th>
            </tr>
          </thead>
          <tbody>
            ${items.map((it) => `
              <tr>
                <td><strong>${it.name}</strong><br><span class="small muted">${it.id}</span></td>
                <td>${it.dims}</td>
                <td>${it.condition}</td>
                <td><button type="button" class="btn btn-secondary btn-sm" onclick="openQr('${it.id}')">QR-paspoort</button></td>
              </tr>
            `).join("")}
            ${pkg.extras.map((ex) => `
              <tr>
                <td><strong>${ex}</strong></td>
                <td>Standaard maat</td>
                <td>Nieuw / gecontroleerd inbegrepen</td>
                <td><span class="badge badge-sage">Inbegrepen</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

/* ---------- 5. SAMEN-KIEZEN (24U OPTIONEEL VANUIT WINKELMAND) ---------- */
function swapSamenItem(cat) {
  const options = DATA.furniture.filter(f => f.category === cat);
  const dialog = document.createElement("dialog");
  dialog.className = "swap-dialog";
  dialog.setAttribute("aria-labelledby", "swap-title");
  const names = {bed:"bed", bureau:"bureau", kast:"kast", stoel:"bureaustoel"};
  dialog.innerHTML = `<form method="dialog">
    <div class="swap-header"><h2 id="swap-title">Kies een ${names[cat]}</h2>
      <button class="btn btn-secondary btn-sm" value="">Annuleren</button></div>
    <div class="swap-grid">${options.map(item => `
      <button class="swap-option" value="${item.id}" ${STATE.samenSelection[cat] === item.id ? "disabled" : ""}>
        <img src="${item.img}" alt="" />
        <strong>${item.name}</strong>
        <span>${item.dims} · ${eur(item.price)}</span>
        ${finishBadge(item)}
        <span class="swap-action">${STATE.samenSelection[cat] === item.id ? "Huidige keuze" : "Kies dit meubel"}</span>
      </button>`).join("")}</div></form>`;
  document.body.append(dialog);
  dialog.addEventListener("close", () => {
    const next = options.find(f => f.id === dialog.returnValue);
    dialog.remove();
    if (!next || getRoute() !== "/samen-kiezen") return;
    STATE.samenSelection[cat] = next.id;
    render();
    document.querySelector(`[data-swap="${cat}"]`)?.focus({preventScroll:true});
    showToast(`Gewisseld naar ${next.name}`);
  }, {once:true});
  dialog.showModal();
}

async function copyShareLink() {
  try {
    await navigator.clipboard.writeText("https://startklaar.nl/samen/GEZIN-24U");
    showToast("Voorbeeldlink gekopieerd. De demo deelt geen gegevens.");
  } catch {
    showToast("Kopiëren mislukt. Controleer de klembordtoegang.");
  }
}

function renderSamenKiezen() {
  const subtotal = getCartSubtotal();
  const minBuyback = Math.round(getCartFurnitureValue() * 0.2);
  const maxBuyback = Math.round(getCartFurnitureValue() * 0.3);
  const selectedItems = ["bed", "bureau", "stoel", "kast"].map((cat) => getFurnitureById(STATE.samenSelection[cat]));

  return `
    <div class="breadcrumb">
      <a href="#/">Home</a> <span>›</span>
      <a href="#/winkelmand">Winkelmand</a> <span>›</span>
      <span>Samen kiezen (24 uur)</span>
    </div>

    <h1>Samen kiezen</h1>

    ${STATE.reservationActive ? `
      <div class="reserve-banner on">
        <div>
          <span class="badge badge-sage" style="margin-bottom:0.35rem;">✓ Reservering van 24 uur actief</span>
          <p style="margin:0;">De timer laat zien hoeveel overlegtijd jullie hebben. Deze demo houdt geen echte voorraad vast.</p>
        </div>
        <div style="display:flex; align-items:center; gap:0.65rem; flex-wrap:wrap;">
          <span class="timer-pill" id="live-timer">${formatRemainingTime()}</span>
          <button type="button" class="btn btn-primary btn-sm" onclick="copyShareLink()">Kopieer voorbeeldlink</button>
          <button type="button" class="btn btn-secondary btn-sm" onclick="stopReservation()">Reservering uitzetten</button>
        </div>
      </div>
    ` : `
      <div class="reserve-banner off">
        <div>
          <span class="badge badge-terracotta" style="margin-bottom:0.35rem;">Reservering staat UIT</span>
          <p style="margin:0;">Je spullen zijn nog <strong>niet</strong> gereserveerd. Zet eerst alles in je <strong>Winkelmand</strong> en klik daar op de aparte knop om de reservering van 24 uur aan te zetten.</p>
        </div>
        <a href="#/winkelmand" class="btn btn-primary">Naar Winkelmand om te reserveren</a>
      </div>
    `}

    <section class="section">
      <h2>Probeer samen een kamerindeling</h2>
      <p class="muted">Kies om de beurt een meubel en vergelijk de maten. Wisselen in dit voorbeeld verandert je winkelmand niet.</p>
      <p class="table-tip small muted">Veeg opzij voor alle kolommen.</p>
      <div class="table-plain" tabindex="0" role="region" aria-label="Tabel met meer kolommen rechts">
        <table>
          <thead>
            <tr>
              <th>Foto</th>
              <th>Categorie</th>
              <th>Gekozen exemplaar (Boxtel)</th>
              <th>Afmeting</th>
              <th>Wisselen</th>
            </tr>
          </thead>
          <tbody>
            ${selectedItems.map((it) => `
              <tr>
                <td><img src="${it.img}" alt="${it.name}" class="item-thumb" onclick="openLightbox('${it.img}', '${it.name} (${it.id})')" /></td>
                <td style="text-transform:capitalize;">${it.category}</td>
                <td><strong>${it.name}</strong><br><span class="small muted">${it.id} · ${it.condition}</span></td>
                <td>${it.dims}</td>
                <td>
                  <button type="button" class="btn btn-secondary btn-sm" data-swap="${it.category}" onclick="swapSamenItem('${it.category}')">Wissel exemplaar</button>
                </td>
              </tr>
            `).join("")}
            <tr>
              <td><span class="badge badge-sage">Nieuw</span></td>
              <td>Matras</td>
              <td><strong>Nieuw verzegeld matras</strong><br><span class="small muted">Altijd nieuw geleverd met hygiënezegel</span></td>
              <td>200 × 90 cm</td>
              <td>Inbegrepen</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
        <div>
          <h3 style="margin-bottom:0.25rem;">Live totaalprijs Winkelmand (excl. bezorging): ${eur(subtotal)}</h3>
          <p class="small muted" style="margin:0;">Verwachte terugkoopwaarde na 2–4 jaar (20–30% in geld): <strong>${eur(minBuyback)} – ${eur(maxBuyback)}</strong>.</p>
        </div>
        <div class="actions" style="margin:0;">
          <a href="#/winkelmand" class="btn btn-primary">Winkelmand</a>
          <a href="#/showhoek" class="btn btn-secondary">Eerst bekijken in showhoek</a>
        </div>
      </div>
    </div>
  `;
}

/* ---------- 6. SHOWHOEK & LOODS BOXTEL ---------- */
function renderShowhoek() {
  return `
    <div class="breadcrumb">
      <a href="#/">Home</a> <span>›</span> <span>Showhoek &amp; Loods Boxtel</span>
    </div>
    <h1>Fysiek zien &amp; voelen — Showhoek &amp; Loods Boxtel</h1>
    <p class="muted">Grote woonaankopen wil je eerst echt zien en voelen. Daarom combineren we onze centrale loods in Boxtel met een toegankelijke Startklaar-showhoek.</p>

    <div class="grid-2 section">
      <div class="card">
        <span class="badge badge-sage" style="margin-bottom:0.5rem;">Zien &amp; voelen</span>
        <h2>1. Startklaar-showhoek (in lokale kringloop)</h2>
        <img src="images/studio/kamer-warm-hout-studio.jpg" alt="Startklaar-showhoek voorbeeldkamer" class="card-img" onclick="openLightbox('images/studio/kamer-warm-hout-studio.jpg', 'Voorbeeldkamer Warm Hout in de Startklaar-showhoek')" />
        <ul style="margin:0 0 1rem 1.2rem; padding:0;">
          <li>Bekijk voorbeeldopstellingen in <em>Warm Hout</em> en <em>Licht &amp; Rustig</em>.</li>
          <li>Test de stevigheid en lig proef op het nieuwe matras.</li>
          <li>Scan de QR-code op elk meubel voor exacte maten, gebruikssporen en voorraad in Boxtel.</li>
        </ul>
        <p class="small muted"><strong>Openingstijden:</strong> Di t/m Za 10:00 – 17:00 · Vrij binnenlopen</p>
        <div class="actions">
          <button type="button" class="btn btn-primary" onclick="openQr('BOX-104')">Demo: Open QR-Productpaspoort</button>
        </div>
      </div>

      <div class="card">
        <span class="badge badge-wood" style="margin-bottom:0.5rem;">Voorraad &amp; afhalen</span>
        <h2>2. Centrale Loods Boxtel</h2>
        <img src="images/studio/kamer-licht-rustig-studio.jpg" alt="Studio-opstelling Licht en Rustig" class="card-img" onclick="openLightbox('images/studio/kamer-licht-rustig-studio.jpg', 'Studio-opstelling Licht & Rustig')" />
        <ul style="margin:0 0 1rem 1.2rem; padding:0;">
          <li>Centraal in de studentendriehoek <strong>’s-Hertogenbosch – Eindhoven – Tilburg</strong> (20–25 min).</li>
          <li><strong>Gratis afhalen</strong> op donderdag &amp; zaterdag, of laten bezorgen &amp; monteren (€ 99 / € 129).</li>
          <li>Renovaties worden uitgevoerd i.s.m. sociale werkplaats <strong>WSD Boxtel</strong>.</li>
        </ul>
        <p class="small muted"><strong>Retour:</strong> Binnen 14 dagen gratis terugbrengen in Boxtel of ophalen voor € 49.</p>
        <div class="actions">
          <a href="#/pakketten" class="btn btn-primary">Bekijk voorraad pakketten</a>
          <a href="#/winkelmand" class="btn btn-secondary">Naar Winkelmand</a>
        </div>
      </div>
    </div>
  `;
}

/* ---------- 7. QR-PRODUCTPASPOORT ---------- */
function openQr(id) {
  STATE.qrId = id || "BOX-104";
  navigate("/qr-paspoort");
}

function renderQrPaspoort() {
  const item = getFurnitureById(STATE.qrId);
  return `
    <div class="breadcrumb">
      <a href="#/">Home</a> <span>›</span>
      <a href="#/showhoek">Showhoek</a> <span>›</span>
      <span>QR-Productpaspoort (${item.id})</span>
    </div>

    <div class="section-header">
      <div>
        <span class="badge badge-sage" style="margin-bottom:0.4rem;">Gescand QR-Paspoort · ${item.id}</span>
        <h1 style="margin:0;">${item.name}</h1>
      </div>
      <select aria-label="Kies ander QR-meubel" style="max-width:260px;" onchange="STATE.qrId = this.value; render();">
        ${DATA.furniture.map((f) => `<option value="${f.id}" ${f.id === item.id ? "selected" : ""}>${f.id} — ${f.name}</option>`).join("")}
      </select>
    </div>

    <div class="grid-2">
      <div>
        <img src="${item.img}" alt="${item.name}" class="gallery-main" onclick="openLightbox('${item.img}', '${item.name} (${item.id}) — ${item.condition}')" />
        <p class="small muted">Studiobeeld van dit meubel. Klik op de foto om het beeld te vergroten.</p>
      </div>
      <div class="card">
        <div class="table-plain" style="margin-bottom:1rem;">
          <table>
            <tbody>
              <tr><th>Meubel-ID</th><td><code>${item.id}</code> ${finishBadge(item)}</td></tr>
              <tr><th>Stijl</th><td>${item.style}</td></tr>
              <tr><th>Afmetingen</th><td>${item.dims}</td></tr>
              <tr><th>Kwaliteitscheck</th><td>✓ ${item.check}</td></tr>
              <tr><th>Gebruikssporen</th><td>${item.condition}</td></tr>
              <tr><th>Voorraad</th><td>${item.stock}</td></tr>
              <tr><th>Losse prijs</th><td><strong>${eur(item.price)}</strong> (of onderdeel van Pakket Basis € 499)</td></tr>
              <tr><th>Zekerheid</th><td>12 mnd garantie · 20–30% terugkoop in geld na 2–4 jr</td></tr>
            </tbody>
          </table>
        </div>
        <div class="actions">
          <button type="button" class="btn btn-primary" onclick="addFurnitureToCart('${item.id}'); navigate('/winkelmand');">Zet in Winkelmand (${eur(item.price)})</button>
          <button type="button" class="btn btn-secondary" onclick="openProduct('basis', '${item.style === "Warm Hout" ? "warm-hout" : "licht-rustig"}')">Bekijk compleet pakket (€ 499)</button>
          <a href="#/showhoek" class="btn btn-secondary">← Terug naar Showhoek</a>
        </div>
      </div>
    </div>
  `;
}

/* ---------- 8. WINKELMAND (ALLEEN "WINKELMAND" + APARTE 24U RESERVERINGSKNOP) ---------- */
function checkPostcode(val) {
  STATE.postcode = val;
  const digits = val.replace(/\D/g, "").slice(0, 4);
  const num = Number(digits);
  // Driehoek Den Bosch (52xx), Boxtel (528x), Tilburg (50xx), Eindhoven (56xx)
  STATE.postcodeValid = digits.length === 4 && ((num >= 5000 && num <= 5399) || (num >= 5500 && num <= 5799));
  render();
}

function submitOrder() {
  if (STATE.cart.length === 0) {
    showToast("Je Winkelmand is leeg.");
    return;
  }
  if (!STATE.termsAccepted) {
    showToast("Vink eerst de voorwaarden en het retourbeleid aan.");
    return;
  }
  const deliveryCost = getDeliveryCost();
  const total = getCartSubtotal() + deliveryCost;
  STATE.lastOrder = {
    orderNumber: "SK-2026-" + String(Math.floor(1000 + Math.random() * 8999)),
    items: [...STATE.cart],
    deliveryLabel:
      STATE.delivery === "afhalen"
        ? "Gratis afhalen bij loods Boxtel"
        : STATE.delivery === "bezorgen-trap"
        ? "Bezorgen & monteren zonder lift (€ 129)"
        : "Bezorgen & monteren begane grond/lift (€ 99)",
    timeslot: STATE.timeslot,
    total,
    payment: STATE.payment,
    email: STATE.customerEmail
  };
  STATE.termsAccepted = false;
  STATE.cart = [];
  STATE.reservationActive = false;
  STATE.reservationEndsAt = null;
  updateCartBadge();
  navigate("/bestelling-bevestigd");
}

function renderWinkelmand() {
  const subtotal = getCartSubtotal();
  const deliveryCost = STATE.cart.length > 0 ? getDeliveryCost() : 0;
  const grandTotal = subtotal + deliveryCost;
  const minBuyback = Math.round(getCartFurnitureValue() * 0.2);
  const maxBuyback = Math.round(getCartFurnitureValue() * 0.3);

  return `
    <div class="breadcrumb">
      <a href="#/">Home</a> <span>›</span>
      <a href="#/pakketten">Pakketten</a> <span>›</span>
      <span class="cart-heading">Winkelmand</span>
    </div>

    <h1 class="cart-heading">Winkelmand</h1>

    ${STATE.cart.length === 0 ? `
      <div class="card" style="text-align:center; padding: 2.5rem;">
        <h2>Je Winkelmand is nog leeg</h2>
        <p class="muted">Kies eerst een kamerpakket of gebruik de gratis keuzehulp.</p>
        <div class="actions" style="justify-content:center;">
          <a href="#/pakketten" class="btn btn-primary">Bekijk Pakketten (vanaf € 499)</a>
          <a href="#/ai-hulp" class="btn btn-secondary">Start de keuzehulp</a>
        </div>
      </div>
    ` : `
      <div class="grid-checkout">
        <div>
          <div class="card section">
            <h2>1. Jouw selectie (${STATE.cart.length})</h2>
            <div class="table-plain">
              <table>
                <tbody>
                  ${STATE.cart.map((item) => `
                    <tr>
                      <td style="width:70px;"><img src="${item.img}" alt="${item.title}" class="item-thumb" /></td>
                      <td><strong>${item.title}</strong></td>
                      <td style="white-space:nowrap;"><strong>${eur(item.price)}</strong></td>
                      <td style="width:90px;"><button type="button" class="btn btn-secondary btn-sm" onclick="removeFromCart('${item.uid}')">Verwijder</button></td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card section">
            <h2>2. Postcodecheck &amp; Levering</h2>
            <div class="field-group">
              <label for="wm-postcode">Postcode bestemming (studentenkamer)</label>
              <input id="wm-postcode" type="text" value="${STATE.postcode}" placeholder="Bijv. 5211 AB" onchange="checkPostcode(this.value)" />
              <p class="small" style="margin-top:0.35rem; color:${STATE.postcodeValid ? "var(--primary-mid)" : "#8C3B1A"};">
                ${STATE.postcodeValid ? "✓ Binnen ons vaste bezorggebied (driehoek Den Bosch – Eindhoven – Tilburg)." : "⚠ Buiten de standaard driehoek — kies gratis afhalen in Boxtel of neem contact op."}
              </p>
            </div>

            <div class="field-group">
              <label>Kies leveringsoptie</label>
              <div class="radio-stack">
                <label class="radio-card ${STATE.delivery === "afhalen" ? "selected" : ""}">
                  <input type="radio" name="del" ${STATE.delivery === "afhalen" ? "checked" : ""} onchange="STATE.delivery='afhalen'; render();" />
                  <span><strong>Gratis afhalen bij centrale loods Boxtel — € 0</strong><br><span class="small muted">Op afspraak (donderdag &amp; zaterdag)</span></span>
                </label>
                <label class="radio-card ${STATE.delivery === "bezorgen" ? "selected" : ""}">
                  <input type="radio" name="del" ${STATE.delivery === "bezorgen" ? "checked" : ""} onchange="STATE.delivery='bezorgen'; render();" />
                  <span><strong>Bezorgen &amp; monteren (begane grond of met lift) — € 99</strong><br><span class="small muted">Met elektrische bus op vaste rijdag</span></span>
                </label>
                <label class="radio-card ${STATE.delivery === "bezorgen-trap" ? "selected" : ""}">
                  <input type="radio" name="del" ${STATE.delivery === "bezorgen-trap" ? "checked" : ""} onchange="STATE.delivery='bezorgen-trap'; render();" />
                  <span><strong>Bezorgen &amp; monteren (zonder lift, + € 30 tiltoeslag) — € 129</strong><br><span class="small muted">Inclusief naar boven tillen &amp; monteren</span></span>
                </label>
              </div>
            </div>

            <div class="field-group">
              <label for="wm-slot">Kies vaste rijdag &amp; tijdslot</label>
              <select id="wm-slot" onchange="STATE.timeslot = this.value;">
                <option ${STATE.timeslot === "Donderdag 18 aug (09:00–13:00)" ? "selected" : ""}>Donderdag 18 aug (09:00–13:00)</option>
                <option ${STATE.timeslot === "Zaterdag 20 aug (13:00–17:00)" ? "selected" : ""}>Zaterdag 20 aug (13:00–17:00)</option>
                <option ${STATE.timeslot === "Donderdag 25 aug (09:00–13:00)" ? "selected" : ""}>Donderdag 25 aug (09:00–13:00)</option>
              </select>
            </div>
          </div>

          <div class="card">
            <h2>3. Gegevens besteller &amp; betaling</h2>
            <div class="grid-2">
              <div class="field-group">
                <label for="wm-name">Naam</label>
                <input id="wm-name" type="text" value="${STATE.customerName}" oninput="STATE.customerName=this.value" />
              </div>
              <div class="field-group">
                <label for="wm-email">E-mailadres</label>
                <input id="wm-email" type="email" value="${STATE.customerEmail}" oninput="STATE.customerEmail=this.value" />
              </div>
            </div>
            <div class="field-group">
              <label>Betaalmethode</label>
              <div class="pill-group">
                <button type="button" class="pill-btn ${STATE.payment === "iDEAL" ? "active" : ""}" onclick="STATE.payment='iDEAL'; render();">iDEAL</button>
                <button type="button" class="pill-btn ${STATE.payment === "Bankoverschrijving" ? "active" : ""}" onclick="STATE.payment='Bankoverschrijving'; render();">Bankoverschrijving</button>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div class="card" style="position: sticky; top: 88px;">
            <h2>Overzicht &amp; Totaalprijs</h2>
            <div class="table-plain" style="margin-bottom: 1rem;">
              <table>
                <tbody>
                  <tr><td>Subtotaal selectie</td><td>${eur(subtotal)}</td></tr>
                  <tr><td>Levering</td><td>${deliveryCost === 0 ? "Gratis (€ 0)" : eur(deliveryCost)}</td></tr>
                  <tr><th>Totaal (incl. btw / margeregeling)</th><th>${eur(grandTotal)}</th></tr>
                </tbody>
              </table>
            </div>

            <p class="small muted">
              <strong>Verwachte terugkoopwaarde (20–30% na 2–4 jr):</strong> ${eur(minBuyback)} – ${eur(maxBuyback)} in echt geld + gratis ophalen.
            </p>

            <div class="notice notice-sage small">
              ✓ 14 dagen wettelijke bedenktijd (verzegeld matras uitgezonderd na openen zegel)<br>
              ✓ Gratis terugbrengen in Boxtel of ophalen voor € 49<br>
              ✓ 12 maanden Startklaar-garantie
            </div>

            <label style="display:flex; gap:0.55rem; align-items:flex-start; margin-bottom:1rem; cursor:pointer; font-size:0.92rem;">
              <input type="checkbox" ${STATE.termsAccepted ? "checked" : ""} onchange="STATE.termsAccepted=this.checked; render();" style="margin-top:0.25rem; accent-color:var(--primary);" />
              <span>Ik ga akkoord met de algemene voorwaarden &amp; het retourbeleid.</span>
            </label>

            <button type="button" class="btn btn-primary btn-block" onclick="submitOrder()">Demobestelling bevestigen (${eur(grandTotal)})</button>

            <hr style="border:none; border-top:1px solid var(--border); margin: 1.25rem 0;" />

            <div class="notice" style="margin-bottom: 0.75rem;">
              <strong>Nog even overleggen met ouder of kind?</strong><br>
              ${STATE.reservationActive
                ? `Je reservering van 24 uur staat <strong>AAN</strong> (${formatRemainingTime()}).`
                : `Je spullen staan nog <em>niet</em> gereserveerd. Klik hieronder om de reservering van 24 uur aan te zetten.`}
            </div>
            <button type="button" class="btn btn-reserve btn-block cart-heading" onclick="activateReservationFromCart()">
              ${STATE.reservationActive ? "Bekijk reservering (24 uur)" : "Winkelmand 24 uur reserveren (Samen kiezen)"}
            </button>
          </div>
        </div>
      </div>
    `}
  `;
}

/* ---------- 9. BESTELBEVESTIGING ---------- */
function renderBevestigd() {
  const o = STATE.lastOrder || {
    orderNumber: "SK-2026-0042",
    items: [{ title: "Pakket Basis — Warm Hout" }],
    deliveryLabel: "Bezorgen & monteren begane grond/lift (€ 99)",
    timeslot: "Donderdag 18 aug (09:00–13:00)",
    total: 598,
    payment: "iDEAL",
    email: "erik@voorbeeld.nl"
  };

  return `
    <div class="breadcrumb">
      <a href="#/">Home</a> <span>›</span>
      <a href="#/winkelmand">Winkelmand</a> <span>›</span>
      <span>Bestelbevestiging</span>
    </div>

    <div class="card" style="max-width: 760px; margin: 0 auto;">
      <span class="badge badge-sage" style="margin-bottom:0.75rem;">✓ Demobestelling bevestigd</span>
      <h1>Bedankt! Je Startklaar-bestelling staat vast</h1>
      <p class="muted">Dit is een oefenbestelling. Er is geen betaling gedaan of e-mail verstuurd.</p>

      <div class="table-plain" style="margin: 1.25rem 0;">
        <table>
          <tbody>
            <tr><th>Ordernummer</th><td><strong>${o.orderNumber}</strong></td></tr>
            <tr><th>Bestelde items</th><td>${o.items.map((i) => i.title).join(", ")}</td></tr>
            <tr><th>Levering</th><td>${o.deliveryLabel}</td></tr>
            <tr><th>Gekozen tijdslot</th><td>${o.timeslot}</td></tr>
            <tr><th>Betaald totaal</th><td><strong>${eur(o.total)}</strong> (${o.payment})</td></tr>
            <tr><th>Nazorg &amp; garantie</th><td>12 maanden Startklaar-garantie · Korte CRM check-in 7 dagen na levering</td></tr>
            <tr><th>Circulaire terugkoop</th><td>Na 2–4 jaar met 1 klik aanmelden voor 20–30% terugkoop in geld + gratis ophalen</td></tr>
          </tbody>
        </table>
      </div>

      <div class="actions">
        <a href="#/" class="btn btn-primary">Terug naar Home</a>
        <a href="#/terugkoop" class="btn btn-secondary">Bekijk hoe terugkoop werkt</a>
        <a href="#/showhoek" class="btn btn-secondary">Contact &amp; Loods Boxtel</a>
      </div>
    </div>
  `;
}

/* ---------- 10. TERUGKOOP-PORTAAL ---------- */
function renderTerugkoop() {
  const pkg = DATA.packages[STATE.buybackPkg];
  const pct = STATE.buybackState === "goed" ? 0.3 : 0.2;
  const payout = Math.round(pkg.furnitureValue * pct);
  const orderNumber = STATE.buybackOrder.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  const pickupPreferences = ["Donderdag (09:00–13:00)", "Zaterdag (13:00–17:00)"];

  return `
    <div class="breadcrumb">
      <a href="#/">Home</a> <span>›</span> <span>Terugkoop-portaal</span>
    </div>
    <h1>Circulair Terugkoop-portaal</h1>
    <p class="muted">Na 2–4 jaar krijg je 20% tot 30% van de meubelwaarde terug.</p>

    <details class="notice notice-sage disclosure">
      <summary>Voorwaarden</summary>
      <ul class="bullet-list">
        <li>Geldig voor Startklaar-meubels, 2 tot 4 jaar na aankoop.</li>
        <li>Matrassen en beddengoed zijn uitgesloten vanwege hygiëne.</li>
        <li>Gratis ophalen op vaste rijdagen in de regio Den Bosch, Eindhoven en Tilburg.</li>
      </ul>
    </details>

    <div class="grid-2">
      <div class="card">
        <h2>1. 1-Klik Terugkoopcalculator &amp; Foto-check</h2>
        <div class="field-group">
          <label for="bb-order">Ordernummer</label>
          <input id="bb-order" type="text" value="${orderNumber}" oninput="STATE.buybackOrder=this.value" />
        </div>
        <div class="field-group">
          <label>Oorspronkelijk pakket</label>
          <div class="pill-group">
            <button type="button" class="pill-btn ${STATE.buybackPkg === "basis" ? "active" : ""}" onclick="STATE.buybackPkg='basis'; render();">Pakket Basis (€ 499)</button>
            <button type="button" class="pill-btn ${STATE.buybackPkg === "compleet" ? "active" : ""}" onclick="STATE.buybackPkg='compleet'; render();">Pakket Compleet (€ 699)</button>
          </div>
        </div>
        <div class="field-group">
          <label>Staat van de meubels</label>
          <div class="radio-stack">
            <label class="radio-card ${STATE.buybackState === "goed" ? "selected" : ""}">
              <input type="radio" name="bb-st" ${STATE.buybackState === "goed" ? "checked" : ""} onchange="STATE.buybackState='goed'; render();" />
              <span><strong>Goede staat — 30%</strong></span>
            </label>
            <label class="radio-card ${STATE.buybackState === "licht" ? "selected" : ""}">
              <input type="radio" name="bb-st" ${STATE.buybackState === "licht" ? "checked" : ""} onchange="STATE.buybackState='licht'; render();" />
              <span><strong>Lichte gebruikssporen — 20%</strong></span>
            </label>
          </div>
        </div>
        <div class="field-group">
          <strong>Vooraf foto-check</strong>
          <ul id="bb-photo-guide" class="bullet-list photo-instructions">
            <li>De voorkant van elk meubel, volledig in beeld.</li>
            <li>De linker- en rechterzijkant van elk meubel.</li>
            <li>Close-ups van krassen, vlekken of andere schade, als die er zijn.</li>
          </ul>
          <input id="bb-photos" type="file" accept="image/*" multiple hidden onchange="STATE.buybackPhotos = Array.from(this.files); document.getElementById('bb-photo-status').textContent = buybackPhotoStatus();" />
          <button type="button" class="btn btn-secondary btn-block" aria-describedby="bb-photo-guide" onclick="document.getElementById('bb-photos').click();">Upload foto’s</button>
          <p id="bb-photo-status" class="small muted" role="status">${buybackPhotoStatus()}</p>
        </div>
        <div class="field-group">
          <label for="bb-slot">Voorkeur voor ophalen (optioneel)</label>
          <select id="bb-slot" aria-describedby="bb-slot-help" onchange="STATE.buybackSlot=this.value">
            <option value="">Geen voorkeur</option>
            ${pickupPreferences.map((slot) => `<option ${STATE.buybackSlot === slot ? "selected" : ""}>${slot}</option>`).join("")}
          </select>
          <p id="bb-slot-help" class="small muted">We bevestigen het ophaalmoment pas als je aanvraag is goedgekeurd.</p>
        </div>
        <div class="actions">
          <button type="button" class="btn btn-primary" onclick="STATE.buybackSubmitted=true; showToast('Voorbeeld van je aanvraag staat klaar.'); render();">Terugkoop aanvragen</button>
        </div>
      </div>

      <div class="card">
        <h2>2. Verwachte uitbetaling</h2>
        <div class="notice notice-sage" style="text-align:center; padding: 1.5rem;">
          <span class="small muted">Geschatte uitbetaling op je bankrekening</span>
          <div class="kpi-num">${eur(payout)}</div>
          <span class="small">(${Math.round(pct * 100)}% van ${eur(pkg.furnitureValue)} meubelwaarde)</span>
        </div>

        ${STATE.buybackSubmitted ? `
          <div class="notice">
            <strong>Voorbeeld van je terugkoopaanvraag (${orderNumber})</strong><br>
            ${pickupPreferences.includes(STATE.buybackSlot) ? `Je voorkeur is <strong>${STATE.buybackSlot}</strong>.<br>` : ""}
            We beoordelen eerst je aanvraag en bevestigen daarna het ophaalmoment.
          </div>
        ` : ""}

        <h3>Zo werkt de circulaire lus</h3>
        <ol style="margin:0 0 1rem 1.2rem; padding:0; color:var(--text-muted);">
          <li>Vraag terugkoop aan met foto’s van je meubels.</li>
          <li>Na goedkeuring plannen we een gratis ophaalrit.</li>
          <li>Je ontvangt 20% tot 30% van de meubelwaarde op je bankrekening.</li>
          <li>De meubels gaan terug naar loods Boxtel (of WSD Boxtel) voor een volgende student.</li>
        </ol>
        <div class="actions">
          <a href="#/showhoek" class="btn btn-secondary btn-sm">Over onze loods in Boxtel</a>
        </div>
      </div>
    </div>
  `;
}

function buybackPhotoStatus() {
  const count = STATE.buybackPhotos.length;
  if (count === 0) return "In deze demo blijven de foto’s op je apparaat.";
  return `${count} ${count === 1 ? "foto gekozen" : "foto’s gekozen"}. De bestanden blijven op je apparaat.`;
}

/* ---------- 11. PARTNERS & B2B-TRENDDATA ---------- */
function renderPartners() {
  if (typeof window.renderPartnerPortal === "function") {
    return window.renderPartnerPortal({
      state: STATE,
      eur,
      showToast,
      render
    });
  }
  return `
    <div class="breadcrumb">
      <a href="#/">Home</a> <span>›</span> <span>Partners &amp; B2B-trenddata</span>
    </div>
    <div class="card">
      <h1>Partnerportaal</h1>
      <p class="muted">Het B2B-partnerportaal kon niet worden geladen. Vernieuw de pagina.</p>
    </div>
  `;
}

/* ---------- Main Render & Init ---------- */
function render() {
  const route = getRoute();
  const app = document.getElementById("app");
  if (!app) return;

  updateActiveNav(route);
  updateCartBadge();

  if (route === "/" || route === "") {
    app.innerHTML = renderHome();
  } else if (route === "/ai-hulp") {
    app.innerHTML = renderAiHulp();
  } else if (route === "/pakketten" || route === "/meubels") {
    app.innerHTML = renderPakketten(route === "/meubels");
    app.querySelector(".search-bar input").value = STATE.search;
  } else if (route.startsWith("/product")) {
    app.innerHTML = renderProductDetail();
  } else if (route === "/samen-kiezen") {
    app.innerHTML = renderSamenKiezen();
  } else if (route === "/showhoek") {
    app.innerHTML = renderShowhoek();
  } else if (route.startsWith("/qr-paspoort")) {
    app.innerHTML = renderQrPaspoort();
  } else if (route === "/winkelmand" || route === "/checkout") {
    app.innerHTML = renderWinkelmand();
  } else if (route === "/bestelling-bevestigd") {
    app.innerHTML = renderBevestigd();
  } else if (route === "/terugkoop") {
    app.innerHTML = renderTerugkoop();
  } else if (route === "/hulp") {
    app.innerHTML = `<h1>Hulp bij je aankoop</h1>
      <p>Meet de vrije ruimte langs de muur, de breedte van de deur en de draai van de trap. Vergelijk die maten met het <a href="#/qr-paspoort">meubelpaspoort</a>.</p>
      <div class="actions"><a href="#/ai-hulp" class="btn btn-primary">Gratis keuzehulp</a>
      <a href="#/showhoek" class="btn btn-secondary">Bekijk de showhoek</a></div>
      ${renderFaq()}`;
  } else if (route === "/partners") {
    app.innerHTML = renderPartners();
  } else {
    app.innerHTML = renderHome();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const nav = document.getElementById("main-nav");
  menuBtn.addEventListener("click", () => setMobileMenuOpen(!nav.classList.contains("open")));
  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-route]");
    if (link?.dataset.route === getRoute()) resetNavigation();
  });

  const lbClose = document.getElementById("lightbox-close");
  const lb = document.getElementById("lightbox");
  if (lbClose && lb) {
    lbClose.addEventListener("click", closeLightbox);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
  }

  window.addEventListener("hashchange", () => {
    document.querySelector(".swap-dialog")?.close();
    render();
    resetNavigation();
  });

  // Live timer-update voor 24 uur reservering wanneer actief
  setInterval(() => {
    if (STATE.reservationActive && Date.now() >= STATE.reservationEndsAt) {
      STATE.reservationActive = false;
      STATE.reservationEndsAt = null;
      if (["/samen-kiezen", "/winkelmand", "/checkout"].includes(getRoute())) render();
      showToast("De reservering van 24 uur is afgelopen.");
    }
    const t = document.getElementById("live-timer");
    if (t && STATE.reservationActive) {
      t.textContent = formatRemainingTime();
    }
  }, 1000);

  render();
});
