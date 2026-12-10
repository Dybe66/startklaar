/* Startklaar — B2B Partnerportaal (#/partners)
   100% statisch, offline & GitHub Pages compatibel, geen externe bibliotheken.
   Alle consumentendata is strikt geanonimiseerd (AVG-proof, k-anonimiteit n >= 25)
   en betreft realistische voorbeelddata / demo zonder echt geld.
*/
(function () {
  "use strict";

  const AVG_MIN = 25;
  const TAB_ORDER = ["kpi", "crm", "data"];

  let HOST = {
    state: null,
    eur: (n) => "€ " + Number(n).toLocaleString("nl-NL"),
    showToast: () => {},
    render: () => {}
  };

  function syncHost(ctx) {
    if (ctx && typeof ctx === "object") {
      if (ctx.state) HOST.state = ctx.state;
      if (typeof ctx.eur === "function") HOST.eur = ctx.eur;
      if (typeof ctx.showToast === "function") HOST.showToast = ctx.showToast;
      if (typeof ctx.render === "function") HOST.render = ctx.render;
    }
  }

  function isLoggedIn() {
    if (HOST.state) return Boolean(HOST.state.partnerLoggedIn);
    return false;
  }

  function setLoggedIn(val, msg) {
    if (HOST.state) HOST.state.partnerLoggedIn = Boolean(val);
    if (msg) HOST.showToast(msg);
    HOST.render();
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtEur(n) {
    return HOST.eur(Math.round(Number(n) || 0));
  }

  function fmtDec(n, digits) {
    return Number(n).toLocaleString("nl-NL", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });
  }

  function isSafeN(n) {
    return Number(n) >= AVG_MIN;
  }

  function fmtSafeCount(n) {
    return isSafeN(n) ? Number(n).toLocaleString("nl-NL") : "< 25 (afgeschermd · AVG)";
  }

  function fmtSafeShort(n) {
    return isSafeN(n) ? Number(n).toLocaleString("nl-NL") : "< 25 (AVG)";
  }

  /* ---------- Partnerrollen (demo) ---------- */
  const ROLES = [
    {
      id: "bsw",
      label: "BrabantStudent Wonen — Pro Data-abonnement",
      short: "BrabantStudent Wonen",
      plan: "Pro Data-abonnement",
      defaultUnlocked: ["kwartaal", "pro-api"]
    },
    {
      id: "avans",
      label: "Avans & Onderwijsregio — Kwartaalrapport",
      short: "Avans & Onderwijsregio",
      plan: "Kwartaalrapport",
      defaultUnlocked: ["kwartaal"]
    },
    {
      id: "wsd",
      label: "Kringloop & WSD Boxtel — Inkooppartner",
      short: "Kringloop & WSD Boxtel",
      plan: "Inkoop- & Renovatiepartner",
      defaultUnlocked: ["inkoop-wsd"]
    }
  ];

  /* ---------- Geanonimiseerde basis- & cohortdata (n >= 25) ---------- */
  const CITIES = {
    "den-bosch": {
      id: "den-bosch",
      name: "’s-Hertogenbosch",
      short: "Den Bosch",
      weight: 0.34,
      avgSqm: 13.4,
      renovationPct: 36,
      deliveryPct: 74,
      noLiftPct: 34,
      buybackPct: 69,
      basisShare: 0.56,
      warmShare: 0.64,
      avgOrderBase: 672
    },
    eindhoven: {
      id: "eindhoven",
      name: "Eindhoven",
      short: "Eindhoven",
      weight: 0.39,
      avgSqm: 14.3,
      renovationPct: 31,
      deliveryPct: 79,
      noLiftPct: 28,
      buybackPct: 66,
      basisShare: 0.50,
      warmShare: 0.59,
      avgOrderBase: 694
    },
    tilburg: {
      id: "tilburg",
      name: "Tilburg",
      short: "Tilburg",
      weight: 0.27,
      avgSqm: 13.6,
      renovationPct: 35,
      deliveryPct: 74,
      noLiftPct: 32,
      buybackPct: 70,
      basisShare: 0.58,
      warmShare: 0.63,
      avgOrderBase: 664
    }
  };

  const PERIODS = {
    jaar: { id: "jaar", label: "Studiejaar 2025/26", mult: 1.0, months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], defaultMonth: 1 },
    q3: { id: "q3", label: "Q3 Verhuispiek (jul–sep)", mult: 0.48, months: [0, 1, 2], defaultMonth: 1 },
    q4: { id: "q4", label: "Q4 (okt–dec)", mult: 0.22, months: [3, 4, 5], defaultMonth: 3 },
    q1: { id: "q1", label: "Q1 (jan–mrt)", mult: 0.19, months: [6, 7, 8], defaultMonth: 7 }
  };

  const PACKAGES = {
    all: { id: "all", label: "Alle pakketten", mult: 1.0, orderDelta: 0, sqmDelta: 0, renoDelta: 0 },
    basis: { id: "basis", label: "Pakket Basis (€ 499)", mult: 0.54, orderDelta: -92, sqmDelta: -1.1, renoDelta: -3 },
    compleet: { id: "compleet", label: "Pakket Compleet (€ 699)", mult: 0.46, orderDelta: 108, sqmDelta: 1.3, renoDelta: 4 }
  };

  // 12 maanden studiejaar (jul t/m jun), totale basis = 842 aanvragen, 364 pakketten
  const MONTHLY_BASE = [
    { key: "jul", label: "Jul", full: "Juli", req: 118, ord: 54, note: "Vroege verhuisgolf & kamertoewijzing" },
    { key: "aug", label: "Aug", full: "Augustus", req: 176, ord: 86, note: "Hoogste verhuispiek (introductieweken)" },
    { key: "sep", label: "Sep", full: "September", req: 112, ord: 52, note: "Naleveringen & last-minute starters" },
    { key: "okt", label: "Okt", full: "Oktober", req: 68, ord: 28, note: "Aanvullende modules & kamerwissels" },
    { key: "nov", label: "Nov", full: "November", req: 61, ord: 25, note: "Rustige periode, hoog aandeel showhoek" },
    { key: "dec", label: "Dec", full: "December", req: 54, ord: 21, note: "Voorbereiding 2e semester" },
    { key: "jan", label: "Jan", full: "Januari", req: 62, ord: 26, note: "Instroom februari-semester" },
    { key: "feb", label: "Feb", full: "Februari", req: 56, ord: 24, note: "Nieuwe lichting & tussenjaar-starters" },
    { key: "mrt", label: "Mrt", full: "Maart", req: 44, ord: 17, note: "Stabiele vraag, stijgende terugkoopvragen" },
    { key: "apr", label: "Apr", full: "April", req: 34, ord: 13, note: "Oriëntatie voor komend studiejaar" },
    { key: "mei", label: "Mei", full: "Mei", req: 31, ord: 10, note: "Eerste terugkoop-meldingen afstudeerders" },
    { key: "jun", label: "Jun", full: "Juni", req: 26, ord: 8, note: "Ophalen terugkoop & voorraadopbouw Boxtel" }
  ];

  // Geanonimiseerde cohort-dataset (uitsluitend rijen met n >= 25)
  const COHORTS = [
    { code: "DB-Q3-BASIS", city: "den-bosch", cityName: "’s-Hertogenbosch", period: "q3", periodLabel: "Q3 (jul–sep)", pkg: "basis", pkgLabel: "Basis (€ 499)", roomRange: "11–13 m²", renoPct: 33, delivPct: 72, noLiftPct: 34, buybackPct: 68, convPct: 47, peakIndex: "Hoog (verhuispiek)", avgBudget: 585, n: 64 },
    { code: "DB-Q3-COMP", city: "den-bosch", cityName: "’s-Hertogenbosch", period: "q3", periodLabel: "Q3 (jul–sep)", pkg: "compleet", pkgLabel: "Compleet (€ 699)", roomRange: "14–16 m²", renoPct: 41, delivPct: 78, noLiftPct: 33, buybackPct: 71, convPct: 49, peakIndex: "Hoog (verhuispiek)", avgBudget: 765, n: 52 },
    { code: "EHV-Q3-BASIS", city: "eindhoven", cityName: "Eindhoven", period: "q3", periodLabel: "Q3 (jul–sep)", pkg: "basis", pkgLabel: "Basis (€ 499)", roomRange: "12–14 m²", renoPct: 29, delivPct: 77, noLiftPct: 28, buybackPct: 65, convPct: 46, peakIndex: "Hoog (verhuispiek)", avgBudget: 605, n: 74 },
    { code: "EHV-Q3-COMP", city: "eindhoven", cityName: "Eindhoven", period: "q3", periodLabel: "Q3 (jul–sep)", pkg: "compleet", pkgLabel: "Compleet (€ 699)", roomRange: "15–18 m²", renoPct: 35, delivPct: 83, noLiftPct: 27, buybackPct: 69, convPct: 48, peakIndex: "Hoog (verhuispiek)", avgBudget: 790, n: 68 },
    { code: "TLB-Q3-BASIS", city: "tilburg", cityName: "Tilburg", period: "q3", periodLabel: "Q3 (jul–sep)", pkg: "basis", pkgLabel: "Basis (€ 499)", roomRange: "10–13 m²", renoPct: 34, delivPct: 71, noLiftPct: 32, buybackPct: 69, convPct: 45, peakIndex: "Hoog (verhuispiek)", avgBudget: 575, n: 58 },
    { code: "TLB-Q3-COMP", city: "tilburg", cityName: "Tilburg", period: "q3", periodLabel: "Q3 (jul–sep)", pkg: "compleet", pkgLabel: "Compleet (€ 699)", roomRange: "13–16 m²", renoPct: 38, delivPct: 76, noLiftPct: 31, buybackPct: 72, convPct: 47, peakIndex: "Hoog (verhuispiek)", avgBudget: 750, n: 44 },
    { code: "DB-Q4-MIX", city: "den-bosch", cityName: "’s-Hertogenbosch", period: "q4", periodLabel: "Q4 (okt–dec)", pkg: "basis", pkgLabel: "Basis (€ 499)", roomRange: "12–14 m²", renoPct: 35, delivPct: 73, noLiftPct: 34, buybackPct: 68, convPct: 41, peakIndex: "Normaal", avgBudget: 590, n: 36 },
    { code: "EHV-Q4-COMP", city: "eindhoven", cityName: "Eindhoven", period: "q4", periodLabel: "Q4 (okt–dec)", pkg: "compleet", pkgLabel: "Compleet (€ 699)", roomRange: "14–17 m²", renoPct: 32, delivPct: 81, noLiftPct: 29, buybackPct: 67, convPct: 42, peakIndex: "Normaal", avgBudget: 775, n: 41 },
    { code: "TLB-Q4-BASIS", city: "tilburg", cityName: "Tilburg", period: "q4", periodLabel: "Q4 (okt–dec)", pkg: "basis", pkgLabel: "Basis (€ 499)", roomRange: "11–14 m²", renoPct: 36, delivPct: 74, noLiftPct: 33, buybackPct: 70, convPct: 40, peakIndex: "Normaal", avgBudget: 580, n: 29 },
    { code: "DB-Q1-COMP", city: "den-bosch", cityName: "’s-Hertogenbosch", period: "q1", periodLabel: "Q1 (jan–mrt)", pkg: "compleet", pkgLabel: "Compleet (€ 699)", roomRange: "13–16 m²", renoPct: 39, delivPct: 75, noLiftPct: 34, buybackPct: 70, convPct: 43, peakIndex: "2e semester-piek", avgBudget: 760, n: 31 },
    { code: "EHV-Q1-BASIS", city: "eindhoven", cityName: "Eindhoven", period: "q1", periodLabel: "Q1 (jan–mrt)", pkg: "basis", pkgLabel: "Basis (€ 499)", roomRange: "12–15 m²", renoPct: 30, delivPct: 78, noLiftPct: 28, buybackPct: 66, convPct: 42, peakIndex: "2e semester-piek", avgBudget: 595, n: 38 },
    { code: "TLB-Q1-COMP", city: "tilburg", cityName: "Tilburg", period: "q1", periodLabel: "Q1 (jan–mrt)", pkg: "compleet", pkgLabel: "Compleet (€ 699)", roomRange: "14–16 m²", renoPct: 37, delivPct: 75, noLiftPct: 32, buybackPct: 71, convPct: 41, peakIndex: "2e semester-piek", avgBudget: 745, n: 27 }
  ];

  // Dataproducten voor gesimuleerde B2B dataverkoop (demo, geen echt geld)
  const DATA_PRODUCTS = [
    {
      id: "kwartaal",
      title: "Kwartaalrapport Studentenkamertrends Brabant",
      price: 350,
      billingLabel: "€ 350 / kwartaal",
      audience: "Studentenhuisvesters & onderwijs",
      desc: "Kamerformaten, budgetbandbreedtes, bezorgingsaandeel en verhuispiek-indicator per studentenstad (n ≥ 25 per cohort).",
      fields: ["Regio & kwartaal", "Kameroppervlakte (m²)", "Gem. budget", "Bezorging %", "Verhuispiek-index"]
    },
    {
      id: "pro-api",
      title: "Pro Live Data-Abonnement & API-feed",
      price: 650,
      billingLabel: "€ 650 / maand",
      audience: "Woningcorporaties & campusbeheerders",
      desc: "Uitgebreide cohortfeed met lift vs. trappenhuis, afhalen Boxtel, conversiepercentage en CSV-export voor capaciteitsplanning.",
      fields: ["Lift vs. trappenhuis %", "Afhalen Boxtel %", "Conversie AI-Hulp -> Pakket", "Cohort CSV-feed"]
    },
    {
      id: "impact",
      title: "Circulaire Impact & Terugkoop Benchmark",
      price: 450,
      billingLabel: "€ 450 eenmalig",
      audience: "Gemeenten, onderwijs & ESG-rapportage",
      desc: "Overzicht van WSD-renovatie-aandeel, verwachte terugkoop (20–30%), hergebruikte meubels en geschatte CO₂-besparing.",
      fields: ["Renovatie WSD %", "Verwachte terugkoop %", "CO₂-besparing (kg)", "Hergebruikte meubels"]
    },
    {
      id: "inkoop-wsd",
      title: "Inkoop- & Renovatieplanning Boxtel",
      price: 0,
      billingLabel: "Gratis voor kringloop / WSD",
      audience: "Kringlooppartners & WSD Boxtel",
      desc: "Direct inzicht in meest gevraagde meubelmaten, voorraaddruk per item en benodigde werkplaatscapaciteit in Boxtel.",
      fields: ["Meubeltype & maatprofiel", "Vraagindex %", "Voorraaddruk-status", "Renovatie WSD %"]
    }
  ];

  /* ---------- 8 fictieve Brabantse B2B-partners (CRM) ---------- */
  const INITIAL_PARTNERS = [
    {
      id: "p-bsw",
      name: "BrabantStudent Wonen",
      type: "Studentenhuisvester",
      city: "’s-Hertogenbosch",
      plan: "Pro Live Data-Abonnement",
      status: "Actief",
      monthlyValue: 650,
      valueLabel: "€ 650 / mnd",
      lastContact: "2 dagen geleden",
      nextAction: "Kwartaalreview Q3-verhuispiek inplannen",
      hasActionThisWeek: true,
      contact: {
        person: "S. van den Berg (fictief)",
        role: "Manager Woonbeleving",
        email: "demo-wonen@brabantstudent.example",
        phone: "073-000 01 10 (demo)"
      },
      downloads: [
        { date: "08 dec 2026", file: "brabant-pro-feed-2026-q4.csv" },
        { date: "14 okt 2026", file: "studentenkamertrends-q3-2026.csv" }
      ],
      timeline: [
        { date: "08 dec 2026", tag: "Gesprek", text: "Positief over lift/trap-data voor nieuwe complexen in Paleiskwartier." },
        { date: "14 okt 2026", tag: "Rapport", text: "Q3-verhuispiekrapport gedeeld met afdeling Vastgoed." }
      ]
    },
    {
      id: "p-dommel",
      name: "Woonstichting DommelCampus",
      type: "Studentenhuisvester",
      city: "Eindhoven",
      plan: "Kwartaalrapport + Benchmark",
      status: "Actief",
      monthlyValue: 450,
      valueLabel: "€ 450 / mnd",
      lastContact: "5 dagen geleden",
      nextAction: "Proef-API voor 2026/27 bespreken",
      hasActionThisWeek: true,
      contact: {
        person: "M. Hendriks (fictief)",
        role: "Assetmanager Studentenhuisvesting",
        email: "demo-campus@dommelcampus.example",
        phone: "040-000 02 24 (demo)"
      },
      downloads: [
        { date: "03 dec 2026", file: "eindhoven-kamerformaten-q4.csv" }
      ],
      timeline: [
        { date: "05 dec 2026", tag: "Mail", text: "Vroeg om uitsplitsing 15–18 m² kamers voor renovatieplan Woensel." }
      ]
    },
    {
      id: "p-avans",
      name: "Avans Hogeschool — Studentzaken",
      type: "Onderwijs",
      city: "’s-Hertogenbosch",
      plan: "Kwartaalrapport Studentenkamertrends",
      status: "Actief",
      monthlyValue: 117,
      valueLabel: "€ 350 / kwartaal",
      lastContact: "1 week geleden",
      nextAction: "Introductiepakket nieuwe lichting afstemmen",
      hasActionThisWeek: false,
      contact: {
        person: "L. Vermeer (fictief)",
        role: "Coördinator Welzijn & Huisvesting",
        email: "demo-studentzaken@avans-regio.example",
        phone: "088-000 03 18 (demo)"
      },
      downloads: [
        { date: "28 nov 2026", file: "studentenkamertrends-brabant-q3.csv" }
      ],
      timeline: [
        { date: "02 dec 2026", tag: "Evaluatie", text: "Gebruikt geanonimiseerde budgetdata in voorlichting voor ouders." }
      ]
    },
    {
      id: "p-fontys",
      name: "Fontys & Campus Tilburg",
      type: "Onderwijs",
      city: "Tilburg",
      plan: "Pro Data-abonnement (30d proef)",
      status: "Proefperiode",
      monthlyValue: 650,
      valueLabel: "€ 650 / mnd (proef)",
      lastContact: "3 dagen geleden",
      nextAction: "Proefperiode evalueren vóór vrijdag",
      hasActionThisWeek: true,
      contact: {
        person: "R. de Vries (fictief)",
        role: "Programmamanager Duurzame Campus",
        email: "demo-campus@fontys-tilburg.example",
        phone: "013-000 04 42 (demo)"
      },
      downloads: [
        { date: "06 dec 2026", file: "tilburg-proefdataset-q4.csv" }
      ],
      timeline: [
        { date: "07 dec 2026", tag: "Proef", text: "Proefaccount geactiveerd; interesse in circulaire CO₂-benchmark." }
      ]
    },
    {
      id: "p-kringloop-hvb",
      name: "Kringloop Hart van Brabant",
      type: "Kringlooppartner",
      city: "Tilburg",
      plan: "Inkoop- & Renovatieplanning Boxtel",
      status: "Actief",
      monthlyValue: 0,
      valueLabel: "Gratis (partnerruil)",
      lastContact: "4 dagen geleden",
      nextAction: "Wekelijkse voorraadlijst bureaus synchroniseren",
      hasActionThisWeek: true,
      contact: {
        person: "J. Koster (fictief)",
        role: "Bedrijfsleider Inname",
        email: "demo-inname@kringloophvb.example",
        phone: "013-000 05 11 (demo)"
      },
      downloads: [
        { date: "04 dec 2026", file: "inkoop-voorraaddruk-tilburg.csv" }
      ],
      timeline: [
        { date: "06 dec 2026", tag: "Logistiek", text: "14 extra compacte bureaus (120×60) gereserveerd voor loods Boxtel." }
      ]
    },
    {
      id: "p-wsd",
      name: "WSD Boxtel — Werkplaats Circulair",
      type: "WSD Boxtel",
      city: "Boxtel",
      plan: "Inkoop- & Renovatieplanning Boxtel",
      status: "Actief",
      monthlyValue: 0,
      valueLabel: "Gratis (sociaal partner)",
      lastContact: "Gisteren",
      nextAction: "Capaciteit renovatie-upgrades Q1 vastleggen",
      hasActionThisWeek: true,
      contact: {
        person: "T. Peeters (fictief)",
        role: "Werkleider Hout & Montage",
        email: "demo-werkplaats@wsd-boxtel.example",
        phone: "0411-000 06 09 (demo)"
      },
      downloads: [
        { date: "09 dec 2026", file: "wsd-renovatieplanning-dec.csv" }
      ],
      timeline: [
        { date: "09 dec 2026", tag: "Werkplaats", text: "34% van bestellingen kiest renovatie-upgrade; doorlooptijd blijft 3 werkdagen." }
      ]
    },
    {
      id: "p-kempen",
      name: "Kringloop De Kempen",
      type: "Kringlooppartner",
      city: "Eindhoven",
      plan: "Inkoop- & Voorraadsignaal",
      status: "Offerte",
      monthlyValue: 0,
      valueLabel: "Partnerruil (voorstel)",
      lastContact: "6 dagen geleden",
      nextAction: "Afspraken aanlevering bedframes bevestigen",
      hasActionThisWeek: false,
      contact: {
        person: "A. Smits (fictief)",
        role: "Coördinator Meubelafdeling",
        email: "demo-meubels@kringloopkempen.example",
        phone: "040-000 07 30 (demo)"
      },
      downloads: [],
      timeline: [
        { date: "04 dec 2026", tag: "Offerte", text: "Samenwerkingsvoorstel met gratis inkoopdata verstuurd." }
      ]
    },
    {
      id: "p-gem-db",
      name: "Gemeente ’s-Hertogenbosch — Circulaire Stad",
      type: "Gemeente/Netwerk",
      city: "’s-Hertogenbosch",
      plan: "Circulaire Impact Benchmark",
      status: "Lead",
      monthlyValue: 0,
      valueLabel: "€ 450 eenmalig (lead)",
      lastContact: "9 dagen geleden",
      nextAction: "Demo-presentatie circulaire CO₂-cijfers plannen",
      hasActionThisWeek: false,
      contact: {
        person: "E. Brouwers (fictief)",
        role: "Beleidsadviseur Circulaire Economie",
        email: "demo-circulair@s-hertogenbosch.example",
        phone: "073-000 08 55 (demo)"
      },
      downloads: [],
      timeline: [
        { date: "01 dec 2026", tag: "Kennismaking", text: "Interesse in geanonimiseerde terugkoop- en CO₂-rapportage voor studentenwijken." }
      ]
    }
  ];

  /* ---------- Interne portaal-state ---------- */
  const PSTATE = {
    tab: "kpi",
    role: "bsw",
    region: "all",
    period: "jaar",
    pkg: "all",
    selectedMonth: 1, // Augustus
    donutMode: "package", // "package" | "style"
    crmSearch: "",
    crmType: "Alle",
    crmStatus: "Alle",
    selectedPartnerId: "p-bsw",
    partners: INITIAL_PARTNERS.map((p) => ({
      ...p,
      contact: { ...p.contact },
      downloads: p.downloads.map((d) => ({ ...d })),
      timeline: p.timeline.map((t) => ({ ...t }))
    })),
    purchasedByRole: {
      bsw: [],
      avans: [],
      wsd: []
    },
    demoOrdersByRole: {
      bsw: [],
      avans: [],
      wsd: []
    },
    orderCounter: 104,
    previewProductId: null
  };

  /* ---------- Rol- & ontgrendelhelpers (zonder dubbeltelling) ---------- */
  function getActiveRole(roleId) {
    const id = roleId || PSTATE.role;
    return ROLES.find((r) => r.id === id) || ROLES[0];
  }

  function isProductUnlocked(prodId, roleId) {
    const role = getActiveRole(roleId);
    const purchased = PSTATE.purchasedByRole[role.id] || [];
    return role.defaultUnlocked.includes(prodId) || purchased.includes(prodId);
  }

  function getDemoRevenueStats() {
    const role = getActiveRole();
    const activePartnerMonthly = PSTATE.partners
      .filter((p) => p.status === "Actief")
      .reduce((s, p) => s + p.monthlyValue, 0);

    // Sommeer alleen unieke gekochte dataproducten per rol (nooit dubbeltelling)
    let unlockedExtra = 0;
    Object.keys(PSTATE.purchasedByRole).forEach((rId) => {
      const ids = PSTATE.purchasedByRole[rId] || [];
      ids.forEach((pid) => {
        const prod = DATA_PRODUCTS.find((d) => d.id === pid);
        if (prod) unlockedExtra += prod.price;
      });
    });

    const unlockedCount = DATA_PRODUCTS.filter((p) => isProductUnlocked(p.id, role.id)).length;
    const roleOrders = PSTATE.demoOrdersByRole[role.id] || [];
    return {
      activePartnerMonthly,
      unlockedExtra,
      totalMonthlyAndDemo: activePartnerMonthly + unlockedExtra,
      unlockedCount,
      roleOrders
    };
  }

  /* ---------- Berekeningen op basis van filters (consistente k-anonimiteit) ---------- */
  function getFilteredCohorts() {
    return COHORTS.filter((row) => {
      if (row.n < AVG_MIN) return false;
      if (PSTATE.region !== "all" && row.city !== PSTATE.region) return false;
      if (PSTATE.period !== "jaar" && row.period !== PSTATE.period) return false;
      if (PSTATE.pkg !== "all" && row.pkg !== PSTATE.pkg) return false;
      return true;
    });
  }

  function getFilteredMetrics() {
    const cityKeys = PSTATE.region === "all" ? Object.keys(CITIES) : [PSTATE.region];
    const totalWeight = cityKeys.reduce((s, k) => s + CITIES[k].weight, 0);
    const period = PERIODS[PSTATE.period] || PERIODS.jaar;
    const pkg = PACKAGES[PSTATE.pkg] || PACKAGES.all;

    let avgSqm = 0;
    let renoPct = 0;
    let delivPct = 0;
    let noLiftPct = 0;
    let buybackPct = 0;
    let basisShare = 0;
    let warmShare = 0;
    let avgOrder = 0;

    cityKeys.forEach((k) => {
      const c = CITIES[k];
      const w = c.weight / totalWeight;
      avgSqm += c.avgSqm * w;
      renoPct += c.renovationPct * w;
      delivPct += c.deliveryPct * w;
      noLiftPct += c.noLiftPct * w;
      buybackPct += c.buybackPct * w;
      basisShare += c.basisShare * w;
      warmShare += c.warmShare * w;
      avgOrder += c.avgOrderBase * w;
    });

    avgSqm = Math.round((avgSqm + pkg.sqmDelta) * 10) / 10;
    renoPct = Math.max(15, Math.min(60, Math.round(renoPct + pkg.renoDelta)));
    delivPct = Math.round(delivPct + (PSTATE.pkg === "compleet" ? 4 : PSTATE.pkg === "basis" ? -3 : 0));
    noLiftPct = Math.round(noLiftPct);
    buybackPct = Math.round(buybackPct + (PSTATE.period === "q3" ? 2 : 0));
    avgOrder = Math.round(avgOrder + pkg.orderDelta);

    if (PSTATE.pkg === "basis") basisShare = 1;
    if (PSTATE.pkg === "compleet") basisShare = 0;

    const scale = totalWeight * pkg.mult;
    const months = MONTHLY_BASE.map((m, idx) => {
      const inPeriod = period.months.includes(idx);
      return {
        ...m,
        idx,
        inPeriod,
        req: Math.max(4, Math.round(m.req * scale)),
        ord: Math.max(2, Math.round(m.ord * scale))
      };
    });

    const activeMonths = months.filter((m) => m.inPeriod);
    const scaledReq = activeMonths.reduce((s, m) => s + m.req, 0);
    const scaledOrders = activeMonths.reduce((s, m) => s + m.ord, 0);

    // Trek steekproef gelijk met COHORTS zodat steekproef n nooit lager is dan getoonde cohortrijen
    const matchingCohorts = getFilteredCohorts();
    const cohortSum = matchingCohorts.reduce((s, c) => s + c.n, 0);
    const totalReq = cohortSum > 0 ? Math.max(scaledReq, cohortSum) : scaledReq;
    const ratio = scaledReq > 0 ? totalReq / scaledReq : 1;
    const totalOrders = Math.min(totalReq, Math.round(scaledOrders * ratio));
    const co2Ton = isSafeN(totalOrders) ? Math.round((totalOrders * (PSTATE.pkg === "compleet" ? 0.128 : 0.113)) * 10) / 10 : null;

    const cityBars = Object.keys(CITIES).map((k) => {
      const c = CITIES[k];
      const cityScale = c.weight * period.mult * pkg.mult;
      const req = Math.max(12, Math.round(842 * cityScale));
      const ord = Math.max(6, Math.round(364 * cityScale));
      const deliv = Math.round(ord * (c.deliveryPct / 100));
      return {
        id: c.id,
        name: c.short,
        fullName: c.name,
        req,
        ord,
        deliv,
        delivPct: c.deliveryPct,
        highlighted: PSTATE.region === "all" || PSTATE.region === c.id
      };
    });

    const thinkShow = Math.round(totalReq * 0.67);
    const think48 = Math.round(totalReq * 0.54);
    const careCount = Math.round(totalOrders * (buybackPct / 100));

    const funnel = [
      { stage: "SEE", label: "AI-Hulp gestart", count: totalReq, pct: 100 },
      { stage: "THINK", label: "Showhoek / QR-Paspoort", count: thinkShow, pct: 67 },
      { stage: "THINK", label: "48u Samen kiezen", count: think48, pct: 81 },
      { stage: "DO", label: "Bestelling afgerond", count: totalOrders, pct: Math.round((totalOrders / Math.max(1, think48)) * 100) },
      { stage: "CARE", label: "Nazorg & Terugkoop", count: careCount, pct: buybackPct }
    ];

    const customerPhases = [
      { label: "AI-Hulp", count: totalReq, desc: "Kamerprofiel zonder persoonsgegevens" },
      { label: "48u-reservering", count: think48, desc: "Ouder & student kiezen samen" },
      { label: "Levering gepland", count: Math.round(totalOrders * 0.24), desc: "Ingepland vanuit loods Boxtel" },
      { label: "7-dagen nazorg", count: Math.round(totalOrders * 0.61), desc: "Check-in op maat & montage" },
      { label: "Terugkoop aangemeld", count: Math.round(totalOrders * 0.19), desc: "20–30% retourwaarde aangevraagd" }
    ];

    const budgetBands = PSTATE.pkg === "basis"
      ? [
          { label: "< € 550", pct: 46 },
          { label: "€ 550–€ 650", pct: 39 },
          { label: "€ 650–€ 800", pct: 12 },
          { label: "> € 800", pct: 3 }
        ]
      : PSTATE.pkg === "compleet"
      ? [
          { label: "< € 550", pct: 4 },
          { label: "€ 550–€ 650", pct: 18 },
          { label: "€ 650–€ 800", pct: 54 },
          { label: "> € 800", pct: 24 }
        ]
      : [
          { label: "< € 550", pct: 26 },
          { label: "€ 550–€ 650", pct: 31 },
          { label: "€ 650–€ 800", pct: 30 },
          { label: "> € 800", pct: 13 }
        ];

    const furnitureDemand = [
      { name: "Bedframe 90×200 cm", spec: "Direct-Flip + nieuw matras", pct: 94, status: "Hoog", tone: "terracotta" },
      { name: "Bureau 120×60 cm", spec: "Compact voor 10–14 m²", pct: 89, status: "Krapte", tone: "terracotta" },
      { name: "Kledingkast (2-deurs)", spec: "Max. 90 cm breed", pct: 84, status: "Hoog", tone: "oker" },
      { name: "Bureaustoel ergonomisch", spec: "Gereinigd & getest", pct: 78, status: "Stabiel", tone: "sage" },
      { name: "Nachtkastje & wandplank", spec: "Vooral Pakket Compleet", pct: PSTATE.pkg === "basis" ? 32 : 66, status: "Stabiel", tone: "sage" }
    ];

    const roomSizes = [
      { label: "9–11 m²", pct: PSTATE.region === "tilburg" ? 26 : 22 },
      { label: "12–14 m²", pct: 41 },
      { label: "15–18 m²", pct: PSTATE.region === "eindhoven" ? 30 : 26 },
      { label: "> 18 m²", pct: 11 }
    ];

    return {
      totalReq,
      totalOrders,
      avgOrder,
      avgSqm,
      renoPct,
      delivPct,
      noLiftPct,
      pickupPct: 100 - delivPct,
      liftPct: Math.max(10, delivPct - noLiftPct),
      buybackPct,
      co2Ton,
      basisShare,
      warmShare,
      months,
      cityBars,
      funnel,
      customerPhases,
      budgetBands,
      furnitureDemand,
      roomSizes,
      matchingCohorts
    };
  }

  /* ---------- Productspecifieke datasets (CSV + Voorbeelddata) ---------- */
  function buildProductDataset(productId, metrics) {
    const cohorts = metrics.matchingCohorts;
    const regionLabel = PSTATE.region === "all"
      ? "Alle steden (Brabant)"
      : (CITIES[PSTATE.region] ? CITIES[PSTATE.region].name : PSTATE.region);
    const periodLabel = (PERIODS[PSTATE.period] || PERIODS.jaar).label;

    if (productId === "inkoop-wsd") {
      if (!isSafeN(metrics.totalReq)) {
        return {
          available: false,
          reason: "Steekproef valt onder de AVG-drempel (n < 25) voor deze filters. Verruim regio, periode of pakket om te exporteren.",
          headers: ["Meubeltype", "Maatprofiel", "Vraagindex_pct", "Voorraaddruk_status", "Renovatie_WSD_pct", "Regio", "Periode", "Steekproef_n"],
          rows: []
        };
      }
      return {
        available: true,
        reason: "",
        headers: ["Meubeltype", "Maatprofiel", "Vraagindex_pct", "Voorraaddruk_status", "Renovatie_WSD_pct", "Regio", "Periode", "Steekproef_n"],
        rows: metrics.furnitureDemand.map((f) => [
          f.name,
          f.spec,
          `${f.pct}%`,
          f.status,
          `${metrics.renoPct}%`,
          regionLabel,
          periodLabel,
          metrics.totalReq
        ])
      };
    }

    if (cohorts.length === 0) {
      return {
        available: false,
        reason: "Geen exporteerbare cohorten (n ≥ 25) voor deze filtercombinatie. Verruim regio, periode of pakket.",
        headers: [],
        rows: []
      };
    }

    if (productId === "kwartaal") {
      return {
        available: true,
        reason: "",
        headers: ["Cohortcode", "Stad", "Periode", "Kamergrootte", "Pakket", "Gem_budget_EUR", "Bezorging_pct", "Verhuispiek_indicator", "Steekproef_n"],
        rows: cohorts.map((c) => [
          c.code,
          c.cityName,
          c.periodLabel,
          c.roomRange,
          c.pkgLabel,
          c.avgBudget,
          `${c.delivPct}%`,
          c.peakIndex,
          c.n
        ])
      };
    }

    if (productId === "pro-api") {
      const periodTrendMap = {
        q3: "Verhuispiek jul–sep (Brabantse referentie)",
        q4: "Rustigere instroom okt–dec (Brabantse referentie)",
        q1: "2e semester-instroom jan–mrt (Brabantse referentie)"
      };
      return {
        available: true,
        reason: "",
        headers: ["Cohortcode", "Stad", "Periode", "Pakket", "Maandtrend_periode", "Lift_of_BG_pct", "Zonder_lift_pct", "Afhalen_Boxtel_pct", "Conversie_pct", "Gem_budget_EUR", "Steekproef_n"],
        rows: cohorts.map((c) => {
          const pickup = Math.max(0, 100 - c.delivPct);
          const lift = Math.max(0, c.delivPct - c.noLiftPct);
          return [
            c.code,
            c.cityName,
            c.periodLabel,
            c.pkgLabel,
            periodTrendMap[c.period] || "Stabiel studiejaarverloop",
            `${lift}%`,
            `${c.noLiftPct}%`,
            `${pickup}%`,
            `${c.convPct}%`,
            c.avgBudget,
            c.n
          ];
        })
      };
    }

    if (productId === "impact") {
      return {
        available: true,
        reason: "",
        headers: ["Cohortcode", "Stad", "Periode", "Pakket", "Renovatie_WSD_pct", "Verwachte_terugkoop_pct", "Geschatte_CO2_besparing_kg", "Hergebruikte_meubels_est", "Steekproef_n"],
        rows: cohorts.map((c) => {
          const co2PerRoom = c.pkg === "compleet" ? 128 : 104;
          const itemsPerRoom = c.pkg === "compleet" ? 6 : 4;
          return [
            c.code,
            c.cityName,
            c.periodLabel,
            c.pkgLabel,
            `${c.renoPct}%`,
            `${c.buybackPct}%`,
            c.n * co2PerRoom,
            c.n * itemsPerRoom,
            c.n
          ];
        })
      };
    }

    // Standaard gefilterde cohorttabel-export
    return {
      available: true,
      reason: "",
      headers: ["Cohortcode", "Stad", "Periode", "Kamergrootte", "Pakket", "Renovatie_pct", "Bezorging_pct", "Gem_budget_EUR", "Steekproef_n"],
      rows: cohorts.map((c) => [
        c.code,
        c.cityName,
        c.periodLabel,
        c.roomRange,
        c.pkgLabel,
        `${c.renoPct}%`,
        `${c.delivPct}%`,
        c.avgBudget,
        c.n
      ])
    };
  }

  /* ---------- Inline SVG helpers (leesbaar op 375px én 1280px+) ---------- */
  function renderSparkline(values, color, label) {
    const w = 88;
    const h = 28;
    const pad = 3;
    const max = Math.max.apply(null, values);
    const min = Math.min.apply(null, values);
    const span = max - min || 1;
    const pts = values.map((v, i) => {
      const x = pad + (i / (values.length - 1)) * (w - pad * 2);
      const y = h - pad - ((v - min) / span) * (h - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    const last = pts[pts.length - 1].split(",");
    return `
      <svg class="bp-sparkline" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
        <polyline fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${pts.join(" ")}" />
        <circle cx="${last[0]}" cy="${last[1]}" r="2.8" fill="${color}" />
      </svg>
    `;
  }

  function renderSeasonChart(metrics) {
    const months = metrics.months;
    const selIdx = PSTATE.selectedMonth >= 0 && PSTATE.selectedMonth < months.length ? PSTATE.selectedMonth : 1;
    const sel = months[selIdx];

    // Compacte viewBox (350) + font-size >= 12 zodat alle labels op 375px >= 10px gerenderd worden
    const W = 350;
    const H = 240;
    const padL = 38;
    const padR = 12;
    const padT = 38;
    const padB = 34;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const baseY = padT + chartH;
    const maskedY = baseY - 10; // Vaste constante positie voor elke waarde < 25 (niet afleidbaar)

    const safeReqs = months.filter((m) => isSafeN(m.req)).map((m) => m.req);
    const maxVal = Math.max(40, Math.ceil((safeReqs.length ? Math.max.apply(null, safeReqs) : 40) / 20) * 20);
    const xAt = (i) => padL + (i / (months.length - 1)) * chartW;
    const yAt = (v) => padT + chartH - (v / maxVal) * chartH;

    // Bouw uitsluitend lijn- en vlaksegmenten voor aaneengesloten reeksen met n >= 25
    function buildSafeSegments(key, strokeColor, fillOpacity) {
      let runs = [];
      let cur = [];
      months.forEach((m, i) => {
        if (isSafeN(m[key])) {
          cur.push({ x: xAt(i), y: yAt(m[key]) });
        } else if (cur.length) {
          runs.push(cur);
          cur = [];
        }
      });
      if (cur.length) runs.push(cur);

      return runs.map((run) => {
        if (run.length < 2) return "";
        const pts = run.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
        const area = `${run[0].x.toFixed(1)},${baseY.toFixed(1)} ${pts} ${run[run.length - 1].x.toFixed(1)},${baseY.toFixed(1)}`;
        return `
          <polygon points="${area}" fill="${strokeColor}" opacity="${fillOpacity}" />
          <polyline fill="none" stroke="${strokeColor}" stroke-width="2.4" stroke-linejoin="round" points="${pts}" />
        `;
      }).join("");
    }

    const reqSegments = buildSafeSegments("req", "#163A2A", 0.11);
    const ordSegments = buildSafeSegments("ord", "#B2623E", 0.14);

    const ticks = [0, 0.25, 0.5, 0.75, 1];
    const gridLines = ticks.map((t) => {
      const val = Math.round(maxVal * t);
      const y = yAt(val).toFixed(1);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E6E3DC" stroke-dasharray="${t === 0 ? "" : "3 3"}" />
        <text x="${padL - 7}" y="${Number(y) + 4}" text-anchor="end" font-size="12" fill="#4E5E54">${val}</text>
      `;
    }).join("");

    // Markeer verhuispiek jul-sep met badge ruim boven padT (geen overlap met augustuslijn)
    const peakX = xAt(0) - 5;
    const peakW = xAt(2) - xAt(0) + 10;
    const badgeW = Math.max(96, peakW);
    const badgeX = Math.max(padL, peakX + (peakW - badgeW) / 2);

    const dots = months.map((m, i) => {
      const cx = xAt(i).toFixed(1);
      const reqSafe = isSafeN(m.req);
      const ordSafe = isSafeN(m.ord);
      const isSel = i === selIdx;
      const opacity = m.inPeriod ? 1 : 0.38;
      const showLabel = i % 2 === 0 || isSel;

      const reqDot = reqSafe
        ? `<circle cx="${cx}" cy="${yAt(m.req).toFixed(1)}" r="${isSel ? 5 : 3.4}" fill="#163A2A" stroke="#FFFFFF" stroke-width="1.5" />`
        : `<circle cx="${cx}" cy="${maskedY.toFixed(1)}" r="${isSel ? 4.4 : 3.2}" fill="#F8F7F4" stroke="#9BA8A0" stroke-width="1.5" stroke-dasharray="2 1.5" data-avg-masked="true" />`;

      const ordDot = ordSafe
        ? `<circle cx="${cx}" cy="${yAt(m.ord).toFixed(1)}" r="${isSel ? 5 : 3.4}" fill="#B2623E" stroke="#FFFFFF" stroke-width="1.5" />`
        : (reqSafe ? `<circle cx="${cx}" cy="${maskedY.toFixed(1)}" r="${isSel ? 4.2 : 3}" fill="#F8F7F4" stroke="#9BA8A0" stroke-width="1.4" stroke-dasharray="2 1.5" data-avg-masked="true" />` : "");

      return `
        <g opacity="${opacity}" style="cursor:pointer;" onclick="BP.selectMonth(${i})">
          ${isSel ? `<line x1="${cx}" y1="${padT}" x2="${cx}" y2="${baseY}" stroke="#163A2A" stroke-width="1.4" stroke-dasharray="3 3" />` : ""}
          ${reqDot}
          ${ordDot}
          ${showLabel ? `<text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="12" font-weight="${isSel ? "700" : "500"}" fill="${isSel ? "#163A2A" : "#4E5E54"}">${m.label}</text>` : ""}
        </g>
      `;
    }).join("");

    const allActiveMasked = months.filter((m) => m.inPeriod).every((m) => !isSafeN(m.req));
    const selBothSafe = isSafeN(sel.req) && isSafeN(sel.ord);
    const conv = Math.round((sel.ord / Math.max(1, sel.req)) * 100);

    return `
      <div class="bp-chart-card">
        <div class="bp-chart-head">
          <div>
            <h3>Seizoensverloop &amp; Verhuispieken</h3>
            <p class="small muted">12 maanden studiejaar — klik een maand voor exacte cijfers</p>
          </div>
          <div class="bp-legend-inline">
            <span><i class="bp-dot" style="background:#163A2A;"></i> AI-Hulp aanvragen</span>
            <span><i class="bp-dot" style="background:#B2623E;"></i> Geplaatste pakketten</span>
          </div>
        </div>

        <div class="bp-month-detail" aria-live="polite">
          <div>
            <strong>${esc(sel.full)}</strong>
            <span class="small muted"> · ${esc(sel.note)}</span>
          </div>
          <div class="bp-month-stats">
            <span class="bp-chip bp-chip-green">${isSafeN(sel.req) ? `${sel.req} aanvragen` : "< 25 aanvragen (AVG)"}</span>
            <span class="bp-chip bp-chip-terra">${isSafeN(sel.ord) ? `${sel.ord} pakketten` : "< 25 pakketten (AVG)"}</span>
            <span class="bp-chip bp-chip-neutral">${selBothSafe ? `${conv}% conversie` : "Conversie afgeschermd (n < 25)"}</span>
          </div>
        </div>

        <svg class="bp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Lijn- en vlakgrafiek van AI-Hulp aanvragen en geplaatste pakketten over 12 maanden met verhuispiek in juli tot en met september">
          <rect x="${peakX.toFixed(1)}" y="${padT}" width="${peakW.toFixed(1)}" height="${chartH}" rx="6" fill="#EDF4F0" opacity="0.9" />
          <rect x="${badgeX.toFixed(1)}" y="6" width="${badgeW.toFixed(1)}" height="21" rx="10" fill="#EDF4F0" stroke="#D2E3DA" />
          <text x="${(badgeX + badgeW / 2).toFixed(1)}" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#163A2A">VERHUISPIEK</text>
          ${gridLines}
          ${reqSegments}
          ${ordSegments}
          ${dots}
          ${allActiveMasked ? `
            <rect x="${padL + 16}" y="${padT + chartH / 2 - 18}" width="${chartW - 32}" height="34" rx="8" fill="#FFFFFF" stroke="#D2E3DA" opacity="0.96" />
            <text x="${padL + chartW / 2}" y="${padT + chartH / 2 + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#4E5E54">Maandwaarden &lt; 25 afgeschermd (AVG)</text>
          ` : ""}
        </svg>

        <div class="bp-month-pills" role="group" aria-label="Selecteer maand">
          ${months.map((m, i) => `
            <button type="button" class="bp-month-btn ${i === selIdx ? "active" : ""} ${!m.inPeriod ? "dimmed" : ""}" onclick="BP.selectMonth(${i})">${m.label}</button>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderDonutChart(metrics) {
    const mode = PSTATE.donutMode;
    const total = metrics.totalOrders;
    const safeTotal = isSafeN(total);
    let slices;
    let centerSub;

    if (mode === "package") {
      const basisCount = Math.round(total * metrics.basisShare);
      const compCount = Math.max(0, total - basisCount);
      const basisPct = total ? Math.round((basisCount / total) * 100) : 0;
      const compPct = total ? 100 - basisPct : 0;
      centerSub = "pakketten";
      slices = [
        { label: "Pakket Basis (€ 499)", count: basisCount, pct: basisPct, color: "#163A2A" },
        { label: "Pakket Compleet (€ 699)", count: compCount, pct: compPct, color: "#B2623E" }
      ];
    } else {
      const warmCount = Math.round(total * metrics.warmShare);
      const lightCount = Math.max(0, total - warmCount);
      const warmPct = total ? Math.round((warmCount / total) * 100) : 0;
      const lightPct = total ? 100 - warmPct : 0;
      centerSub = "voorkeuren";
      slices = [
        { label: "Warm Hout", count: warmCount, pct: warmPct, color: "#C78B36" },
        { label: "Licht & Rustig", count: lightCount, pct: lightPct, color: "#5C8D76" }
      ];
    }

    // Maskeer volledige ring en percentages zodra totaal < 25 of een niet-lege slice < 25 is
    const isMasked = !safeTotal || slices.some((s) => s.count > 0 && !isSafeN(s.count));

    const r = 64;
    const circ = 2 * Math.PI * r;
    let offset = 0;
    const segments = isMasked ? "" : slices.map((s) => {
      const len = (s.pct / 100) * circ;
      const seg = `<circle cx="90" cy="90" r="${r}" fill="none" stroke="${s.color}" stroke-width="24" stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 90 90)" />`;
      offset += len;
      return seg;
    }).join("");

    return `
      <div class="bp-chart-card">
        <div class="bp-chart-head">
          <div>
            <h3>Pakketmix &amp; Stijlverdeling</h3>
            <p class="small muted">Verdeling binnen actieve filters</p>
          </div>
          <div class="bp-seg-toggle" role="group" aria-label="Wissel weergave ringgrafiek">
            <button type="button" class="bp-seg-btn ${mode === "package" ? "active" : ""}" onclick="BP.setDonutMode('package')">Pakketmix</button>
            <button type="button" class="bp-seg-btn ${mode === "style" ? "active" : ""}" onclick="BP.setDonutMode('style')">Stijlvoorkeur</button>
          </div>
        </div>

        <div class="bp-donut-layout">
          <svg class="bp-donut-svg" viewBox="0 0 180 180" role="img" aria-label="Ringgrafiek ${mode === "package" ? "Pakketmix Basis en Compleet" : "Stijlvoorkeur Warm Hout en Licht en Rustig"}">
            <circle cx="90" cy="90" r="${r}" fill="none" stroke="${isMasked ? "#DCE5DF" : "#EDF4F0"}" stroke-width="24" />
            ${segments}
            <text x="90" y="86" text-anchor="middle" font-size="${isMasked ? "20" : "24"}" font-weight="800" fill="#163A2A">${isMasked ? "&lt; 25" : total}</text>
            <text x="90" y="105" text-anchor="middle" font-size="12" fill="#4E5E54">${isMasked ? "AVG-afgeschermd" : centerSub}</text>
          </svg>

          <div class="bp-donut-legend">
            ${slices.map((s) => `
              <div class="bp-donut-row">
                <div class="bp-donut-label">
                  <i class="bp-dot" style="background:${isMasked ? "#9BA8A0" : s.color};"></i>
                  <span>${esc(s.label)}</span>
                </div>
                <div class="bp-donut-vals">
                  ${isMasked
                    ? `<span class="small muted"><strong>Afgeschermd (&lt; 25)</strong></span>`
                    : `<strong>${s.pct}%</strong> <span class="small muted">(${s.count})</span>`
                  }
                </div>
              </div>
            `).join("")}
            <div class="bp-donut-note small muted">
              ${isMasked
                ? "Verdeling is afgeschermd volgens k-anonimiteit (n ≥ 25) zodat kleine subgroepen niet herleidbaar zijn."
                : (mode === "package"
                  ? "Pakket Compleet stijgt vooral bij kamers vanaf 14 m² en ouders die in één keer klaar willen zijn."
                  : "Warm Hout blijft favoriet in alle drie de studentensteden; Licht & Rustig groeit in kleinere kamers.")}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderCityChart(metrics) {
    const cities = metrics.cityBars;
    // Compacte viewBox (340) + font-size >= 12 zodat labels op 375px >= 10px blijven
    const W = 340;
    const H = 236;
    const padL = 36;
    const padR = 10;
    const padT = 26;
    const padB = 48;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const baseY = padT + chartH;
    const maskedH = 16; // Vaste uniforme staafhoogte voor waarden < 25 (niet afleidbaar)

    const safeVals = [];
    cities.forEach((c) => {
      if (isSafeN(c.req)) safeVals.push(c.req);
      if (isSafeN(c.ord)) safeVals.push(c.ord);
      if (isSafeN(c.deliv)) safeVals.push(c.deliv);
    });
    const maxVal = Math.max(40, Math.ceil((safeVals.length ? Math.max.apply(null, safeVals) : 40) / 25) * 25);
    const yAt = (v) => padT + chartH - (v / maxVal) * chartH;

    const gridLines = [0, 0.25, 0.5, 0.75, 1].map((t) => {
      const val = Math.round(maxVal * t);
      const y = yAt(val).toFixed(1);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E6E3DC" stroke-dasharray="${t === 0 ? "" : "3 3"}" />
        <text x="${padL - 6}" y="${Number(y) + 4}" text-anchor="end" font-size="12" fill="#4E5E54">${val}</text>
      `;
    }).join("");

    const groupW = chartW / cities.length;
    const barW = 20;
    const gap = 6;

    const bars = cities.map((c, idx) => {
      const center = padL + groupW * idx + groupW / 2;
      const startX = center - (barW * 3 + gap * 2) / 2;
      const items = [
        { val: c.req, color: "#163A2A" },
        { val: c.ord, color: "#2E6F4E" },
        { val: c.deliv, color: "#C78B36" }
      ];
      const op = c.highlighted ? 1 : 0.35;
      const rects = items.map((it, j) => {
        const x = startX + j * (barW + gap);
        if (!isSafeN(it.val)) {
          const y = baseY - maskedH;
          return `
            <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${maskedH}" rx="4" fill="#E6E3DC" stroke="#9BA8A0" stroke-width="1" stroke-dasharray="3 2" data-avg-masked="true" />
            <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#4E5E54">&lt;25</text>
          `;
        }
        const y = yAt(it.val);
        const h = Math.max(4, baseY - y);
        return `
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="4" fill="${it.color}" />
          <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1B241E">${it.val}</text>
        `;
      }).join("");

      const subLabel = isSafeN(c.ord) && isSafeN(c.deliv) ? `${c.delivPct}% bezorging` : "AVG (n < 25)";

      return `
        <g opacity="${op}">
          ${rects}
          <text x="${center.toFixed(1)}" y="${H - 25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#163A2A">${esc(c.name)}</text>
          <text x="${center.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#4E5E54">${esc(subLabel)}</text>
        </g>
      `;
    }).join("");

    return `
      <div class="bp-chart-card">
        <div class="bp-chart-head">
          <div>
            <h3>Vergelijking per Studentenstad</h3>
            <p class="small muted">Aanvragen, afgeronde pakketten en bezorgingsaandeel</p>
          </div>
          <div class="bp-legend-inline">
            <span><i class="bp-dot" style="background:#163A2A;"></i> Aanvragen</span>
            <span><i class="bp-dot" style="background:#2E6F4E;"></i> Pakketten</span>
            <span><i class="bp-dot" style="background:#C78B36;"></i> Bezorgd</span>
          </div>
        </div>

        <svg class="bp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gegroepeerde staafgrafiek voor Den Bosch, Eindhoven en Tilburg op aanvragen, pakketten en bezorging">
          ${gridLines}
          ${bars}
        </svg>
      </div>
    `;
  }

  /* Echte 4e inline-SVG grafiek: 2-regelige rijen (geen overlap op 375px/1280px+) + niet-afleidbare AVG-afscherming */
  function renderFunnelChart(metrics) {
    const steps = metrics.funnel;
    const maxCount = Math.max(1, steps[0].count);
    const colors = ["#163A2A", "#21543A", "#2E6F4E", "#5C8D76", "#B2623E"];

    const W = 340;
    const rowH = 54;
    const padT = 6;
    const H = padT + steps.length * rowH + 6;
    const barH = 22;
    const maskedBarW = 112; // Vaste uniforme breedte voor stappen < 25 (niet afleidbaar)

    const rowsSvg = steps.map((st, idx) => {
      const y = padT + idx * rowH;
      const barY = y + 26;
      const safe = isSafeN(st.count);
      const pctLabel = !safe ? "AVG (n < 25)" : (idx === 0 ? "100%" : `${st.pct}%`);

      let barMarkup;
      if (!safe) {
        barMarkup = `
          <rect x="0" y="${barY}" width="${maskedBarW}" height="${barH}" rx="11" fill="#E6E3DC" stroke="#9BA8A0" stroke-width="1" stroke-dasharray="3 2" data-avg-masked="true" />
          <text x="${maskedBarW / 2}" y="${barY + 15}" text-anchor="middle" font-size="12" font-weight="700" fill="#4E5E54">&lt; 25 (AVG)</text>
        `;
      } else {
        const fillW = Math.max(64, Math.round((st.count / maxCount) * W));
        barMarkup = `
          <rect x="0" y="${barY}" width="${fillW}" height="${barH}" rx="11" fill="${colors[idx]}" />
          <text x="${fillW - 10}" y="${barY + 15}" text-anchor="end" font-size="12" font-weight="700" fill="#FFFFFF">${st.count.toLocaleString("nl-NL")}</text>
        `;
      }

      return `
        <g>
          <rect x="0" y="${y + 2}" width="46" height="19" rx="4" fill="#F3EDE4" />
          <text x="23" y="${y + 15.5}" text-anchor="middle" font-size="12" font-weight="800" fill="#163A2A">${st.stage}</text>
          <text x="54" y="${y + 16}" font-size="12.5" font-weight="600" fill="#1B241E">${esc(st.label)}</text>
          <text x="${W - 2}" y="${y + 16}" text-anchor="end" font-size="12" font-weight="700" fill="#4E5E54">${esc(pctLabel)}</text>
          <rect x="0" y="${barY}" width="${W}" height="${barH}" rx="11" fill="#F1EFEA" />
          ${barMarkup}
        </g>
      `;
    }).join("");

    const hasShielded = steps.some((st) => !isSafeN(st.count));

    return `
      <div class="bp-chart-card">
        <div class="bp-chart-head">
          <div>
            <h3>Klantreis Conversiefunnel (SEE–THINK–DO–CARE)</h3>
            <p class="small muted">Van eerste AI-Hulp tot nazorg en circulaire terugkoop (SVG)</p>
          </div>
        </div>

        <svg class="bp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Conversiefunnel van klantreis: AI-Hulp, Showhoek en QR-Paspoort, 48u Samen kiezen, Bestelling afgerond en Nazorg en Terugkoop">
          ${rowsSvg}
        </svg>
        ${hasShielded ? `<p class="small muted" style="margin:0.45rem 0 0;">Stappen met minder dan 25 waarnemingen worden met vaste balkbreedte en zonder percentage afgeschermd (AVG).</p>` : ""}
      </div>
    `;
  }

  /* ---------- Tab 1: KPI-Overzicht ---------- */
  function renderTabKpi(metrics) {
    const reqSafe = isSafeN(metrics.totalReq);
    const kpis = [
      {
        label: "Geanalyseerde kameraanvragen",
        value: reqSafe ? metrics.totalReq.toLocaleString("nl-NL") : "< 25",
        trend: reqSafe ? "+18%" : "AVG-afgeschermd",
        trendTone: reqSafe ? "up" : "neutral",
        sub: reqSafe ? "AI-Hulp & pakketconfiguraties" : "Afgeschermd onder AVG-drempel (n < 25)",
        spark: [24, 38, 62, 85, 58, 49, 55, 64],
        color: "#163A2A"
      },
      {
        label: "Gem. orderwaarde incl. service",
        value: fmtEur(metrics.avgOrder),
        trend: "+6%",
        trendTone: "up",
        sub: "Pakket + renovatie + bezorging",
        spark: [610, 625, 640, 655, 650, 668, 672, metrics.avgOrder],
        color: "#2E6F4E"
      },
      {
        label: "Gem. kameroppervlakte",
        value: `${fmtDec(metrics.avgSqm, 1)} m²`,
        trend: "+0,4 m²",
        trendTone: "neutral",
        sub: "Mediaan 13,5 m² · bereik 9–22 m²",
        spark: [13.1, 13.2, 13.5, 13.4, 13.6, 13.7, 13.8, metrics.avgSqm],
        color: "#5C8D76"
      },
      {
        label: "Renovatie-Upgrade (WSD Boxtel)",
        value: `${metrics.renoPct}%`,
        trend: "+5% pt",
        trendTone: "up",
        sub: "Opknapbeurt sociale werkplaats",
        spark: [24, 26, 28, 29, 31, 32, 33, metrics.renoPct],
        color: "#B2623E"
      },
      {
        label: "Bezorging & montage",
        value: `${metrics.delivPct}%`,
        trend: `${metrics.noLiftPct}% zonder lift`,
        trendTone: "warn",
        sub: `${metrics.pickupPct}% kiest gratis afhalen Boxtel`,
        spark: [68, 70, 72, 75, 74, 75, 76, metrics.delivPct],
        color: "#C78B36"
      },
      {
        label: "Circulaire terugkoopintentie",
        value: `${metrics.buybackPct}%`,
        trend: metrics.co2Ton === null ? "CO₂ afgeschermd (AVG)" : `~${fmtDec(metrics.co2Ton, 1)} t CO₂`,
        trendTone: metrics.co2Ton === null ? "neutral" : "up",
        sub: metrics.co2Ton === null ? "20–30% terugkoop · CO₂ onder AVG-drempel (n < 25)" : "20–30% terugkoop · geschatte besparing",
        spark: [54, 58, 60, 63, 64, 66, 67, metrics.buybackPct],
        color: "#2E6F4E"
      }
    ];

    return `
      <div class="bp-kpi-grid">
        ${kpis.map((k) => `
          <article class="bp-kpi-card">
            <div class="bp-kpi-top">
              <span class="bp-kpi-label">${esc(k.label)}</span>
              <span class="bp-trend bp-trend-${k.trendTone}">${esc(k.trend)}</span>
            </div>
            <div class="bp-kpi-main">
              <div class="bp-kpi-value">${esc(k.value)}</div>
              ${renderSparkline(k.spark, k.color, `Trendlijn ${k.label}`)}
            </div>
            <p class="bp-kpi-sub small muted">${esc(k.sub)}</p>
          </article>
        `).join("")}
      </div>

      <div class="bp-charts-grid">
        ${renderSeasonChart(metrics)}
        ${renderDonutChart(metrics)}
        ${renderCityChart(metrics)}
        ${renderFunnelChart(metrics)}
      </div>
    `;
  }

  /* ---------- Tab 2: CRM-Overzicht ---------- */
  function getStatusClass(status) {
    if (status === "Actief") return "bp-status-active";
    if (status === "Proefperiode") return "bp-status-trial";
    if (status === "Offerte") return "bp-status-quote";
    return "bp-status-lead";
  }

  function renderTabCrm(metrics) {
    const rev = getDemoRevenueStats();
    const activeCount = PSTATE.partners.filter((p) => p.status === "Actief").length;
    const pipelineCount = PSTATE.partners.filter((p) => p.status === "Offerte" || p.status === "Proefperiode").length;
    const actionsCount = PSTATE.partners.filter((p) => p.hasActionThisWeek).length;

    const q = PSTATE.crmSearch.trim().toLowerCase();
    const filtered = PSTATE.partners.filter((p) => {
      if (PSTATE.crmType !== "Alle" && p.type !== PSTATE.crmType) return false;
      if (PSTATE.crmStatus !== "Alle" && p.status !== PSTATE.crmStatus) return false;
      if (q) {
        const hay = `${p.name} ${p.city} ${p.type} ${p.plan} ${p.contact.person}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    // Selecteer uitsluitend een partner uit de gefilterde lijst; anders nette lege staat
    const selected = filtered.find((p) => p.id === PSTATE.selectedPartnerId) || filtered[0] || null;
    const partnerTypes = ["Alle", "Studentenhuisvester", "Onderwijs", "Kringlooppartner", "WSD Boxtel", "Gemeente/Netwerk"];
    const statuses = ["Alle", "Actief", "Proefperiode", "Offerte", "Lead"];
    const hasShieldedPhases = metrics.customerPhases.some((ph) => !isSafeN(ph.count));

    return `
      <div class="bp-mini-kpi-grid">
        <div class="bp-mini-kpi">
          <span class="small muted">Actieve B2B-partners</span>
          <strong>${activeCount} / ${PSTATE.partners.length}</strong>
        </div>
        <div class="bp-mini-kpi">
          <span class="small muted">Maandelijkse datalicentie-omzet (demo)</span>
          <strong>${fmtEur(rev.activePartnerMonthly)}</strong>
        </div>
        <div class="bp-mini-kpi">
          <span class="small muted">Openstaande offertes &amp; proeven</span>
          <strong>${pipelineCount}</strong>
        </div>
        <div class="bp-mini-kpi">
          <span class="small muted">Opvolgacties deze week</span>
          <strong>${actionsCount}</strong>
        </div>
      </div>

      <div class="bp-crm-toolbar">
        <label class="bp-search-wrap">
          <span class="bp-sr-only">Zoek B2B-partner</span>
          <input id="bp-crm-search" type="search" class="bp-input" placeholder="Zoek op organisatie, stad of contact..." value="${esc(PSTATE.crmSearch)}" oninput="BP.setCrmSearch(this)" />
        </label>
        <select class="bp-select" aria-label="Filter op partnertype" onchange="BP.setCrmType(this.value)">
          ${partnerTypes.map((t) => `<option value="${esc(t)}" ${PSTATE.crmType === t ? "selected" : ""}>Type: ${esc(t)}</option>`).join("")}
        </select>
        <select class="bp-select" aria-label="Filter op status" onchange="BP.setCrmStatus(this.value)">
          ${statuses.map((s) => `<option value="${esc(s)}" ${PSTATE.crmStatus === s ? "selected" : ""}>Status: ${esc(s)}</option>`).join("")}
        </select>
      </div>

      <div class="bp-crm-layout">
        <div class="bp-crm-list-card">
          <div class="bp-table-wrap">
            <table class="bp-table">
              <thead>
                <tr>
                  <th>Organisatie</th>
                  <th>Sector &amp; Stad</th>
                  <th>Datapakket</th>
                  <th>Status</th>
                  <th>Demowaarde</th>
                  <th>Laatste contact</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.length === 0 ? `
                  <tr><td colspan="6" class="muted" style="text-align:center; padding:1.5rem;">Geen voorbeeldpartners gevonden voor dit filter.</td></tr>
                ` : filtered.map((p) => `
                  <tr class="bp-crm-row ${selected && selected.id === p.id ? "selected" : ""}">
                    <td>
                      <button type="button" class="bp-row-btn" onclick="BP.selectPartner('${esc(p.id)}')">
                        <strong>${esc(p.name)}</strong>
                      </button>
                    </td>
                    <td>
                      <div>${esc(p.type)}</div>
                      <span class="small muted">${esc(p.city)}</span>
                    </td>
                    <td>${esc(p.plan)}</td>
                    <td><span class="bp-status-badge ${getStatusClass(p.status)}">${esc(p.status)}</span></td>
                    <td><strong>${esc(p.valueLabel)}</strong></td>
                    <td class="small muted">${esc(p.lastContact)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        ${selected ? `
          <aside class="bp-crm-detail" aria-label="Partnerdetails">
            <div class="bp-crm-detail-head">
              <div>
                <span class="small muted">${esc(selected.type)} · ${esc(selected.city)}</span>
                <h3 style="margin:0.15rem 0 0;">${esc(selected.name)}</h3>
              </div>
              <span class="bp-status-badge ${getStatusClass(selected.status)}">${esc(selected.status)}</span>
            </div>

            <div class="bp-crm-status-row">
              <label for="bp-partner-status" class="small"><strong>Status bijwerken:</strong></label>
              <select id="bp-partner-status" class="bp-select bp-select-sm" onchange="BP.updatePartnerStatus('${esc(selected.id)}', this.value)">
                ${["Lead", "Offerte", "Proefperiode", "Actief"].map((st) => `
                  <option value="${st}" ${selected.status === st ? "selected" : ""}>${st}</option>
                `).join("")}
              </select>
            </div>

            <div class="bp-detail-block">
              <h4>Zakelijk contact (fictief voorbeeld)</h4>
              <p class="small" style="margin:0;">
                <strong>${esc(selected.contact.person)}</strong> — ${esc(selected.contact.role)}<br />
                ${esc(selected.contact.email)} · ${esc(selected.contact.phone)}
              </p>
            </div>

            <div class="bp-detail-block">
              <h4>Actief datapakket &amp; opvolging</h4>
              <p class="small" style="margin:0 0 0.35rem;"><strong>Pakket:</strong> ${esc(selected.plan)} (${esc(selected.valueLabel)})</p>
              <p class="small muted" style="margin:0;"><strong>Volgende actie:</strong> ${esc(selected.nextAction)}</p>
            </div>

            <div class="bp-detail-block">
              <h4>Downloadhistorie (geanonimiseerd)</h4>
              ${selected.downloads.length === 0
                ? `<p class="small muted" style="margin:0;">Nog geen datasets gedownload.</p>`
                : `<ul class="bp-mini-list">${selected.downloads.map((d) => `<li><span>${esc(d.file)}</span><span class="small muted">${esc(d.date)}</span></li>`).join("")}</ul>`
              }
            </div>

            <div class="bp-detail-block">
              <h4>Contacttijdlijn &amp; notitie toevoegen</h4>
              <ul class="bp-timeline">
                ${selected.timeline.map((t) => `
                  <li>
                    <div class="bp-timeline-meta">
                      <span class="bp-stage-tag">${esc(t.tag)}</span>
                      <span class="small muted">${esc(t.date)}</span>
                    </div>
                    <p class="small" style="margin:0.2rem 0 0;">${esc(t.text)}</p>
                  </li>
                `).join("")}
              </ul>

              <form class="bp-note-form" onsubmit="BP.addPartnerNote(event, '${esc(selected.id)}')">
                <label class="bp-sr-only" for="bp-note-input">Nieuwe CRM-notitie of opvolgactie</label>
                <input id="bp-note-input" type="text" class="bp-input" placeholder="Voeg CRM-notitie of opvolgactie toe..." required />
                <div class="bp-note-actions">
                  <label class="small bp-check-inline">
                    <input id="bp-note-week" type="checkbox" checked />
                    Opvolgactie deze week
                  </label>
                  <button type="submit" class="btn btn-primary btn-sm">Notitie opslaan</button>
                </div>
              </form>
            </div>
          </aside>
        ` : `
          <aside class="bp-crm-detail bp-crm-empty" aria-label="Geen partner geselecteerd">
            <h3 style="margin-top:0;">Geen partner gevonden</h3>
            <p class="small muted">Geen partner gevonden voor deze zoekopdracht of filters. Pas je zoekterm aan of reset de CRM-filters om een partnerprofiel te openen.</p>
            <button type="button" class="btn btn-secondary btn-sm" onclick="BP.resetCrmFilters()">CRM-filters resetten</button>
          </aside>
        `}
      </div>

      <section class="bp-avg-phases">
        <div class="bp-chart-head">
          <div>
            <h3>Geanonimiseerd Klantfases-overzicht (consumenten-CRM)</h3>
            <p class="small muted">Strikt AVG-gescheiden van B2B-relaties: uitsluitend geaggregeerde aantallen (n ≥ 25) zonder namen, e-mails of adressen van ouders of studenten.</p>
          </div>
          <span class="bp-badge-avg">Geen persoonsgegevens · n ≥ 25</span>
        </div>

        <div class="bp-phases-grid">
          ${metrics.customerPhases.map((ph) => `
            <div class="bp-phase-card">
              <span class="small muted">${esc(ph.label)}</span>
              <strong class="${isSafeN(ph.count) ? "" : "bp-avg-shield"}">${esc(fmtSafeCount(ph.count))}</strong>
              <p class="small muted" style="margin:0;">${esc(ph.desc)}</p>
            </div>
          `).join("")}
        </div>
        ${hasShieldedPhases ? `<p class="small muted" style="margin:0.65rem 0 0;">Deelgroepen onder 25 personen worden automatisch afgeschermd volgens k-anonimiteit (AVG).</p>` : ""}
      </section>
    `;
  }

  /* ---------- Tab 3: Klantdata & B2B Dataverkoop ---------- */
  function renderBudgetChart(metrics) {
    const bands = metrics.budgetBands;
    const W = 320;
    const H = 196;
    const padL = 14;
    const padR = 10;
    const padT = 26;
    const padB = 34;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const maxPct = Math.max(40, Math.ceil(Math.max.apply(null, bands.map((b) => b.pct)) / 10) * 10);
    const barW = 44;
    const step = chartW / bands.length;
    const colors = ["#5C8D76", "#2E6F4E", "#163A2A", "#C78B36"];

    const bars = bands.map((b, i) => {
      const cx = padL + step * i + step / 2;
      const x = cx - barW / 2;
      const h = Math.max(4, (b.pct / maxPct) * chartH);
      const y = padT + chartH - h;
      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="6" fill="${colors[i]}" />
          <text x="${cx.toFixed(1)}" y="${(y - 7).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#163A2A">${b.pct}%</text>
          <text x="${cx.toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#4E5E54">${esc(b.label)}</text>
        </g>
      `;
    }).join("");

    return `
      <div class="bp-chart-card">
        <h3>Budgetbandbreedtes</h3>
        <p class="small muted">Ouder (45–60) &amp; student (18–24) · totaalbudget inrichting</p>
        <svg class="bp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Staafdiagram budgetbandbreedtes van minder dan 550 euro tot meer dan 800 euro">
          <line x1="${padL}" y1="${padT + chartH}" x2="${W - padR}" y2="${padT + chartH}" stroke="#DFDDD6" />
          ${bars}
        </svg>
      </div>
    `;
  }

  function renderTabData(metrics) {
    const cohorts = metrics.matchingCohorts;
    const rev = getDemoRevenueStats();
    const role = getActiveRole();

    return `
      <div class="bp-data-cards-grid">
        ${renderBudgetChart(metrics)}

        <div class="bp-chart-card">
          <h3>Meest gevraagde meubels &amp; voorraaddruk</h3>
          <p class="small muted">Inkoop- en renovatiesignaal voor kringlooppartners &amp; WSD Boxtel</p>
          <div class="bp-bars-list">
            ${metrics.furnitureDemand.map((f) => `
              <div class="bp-bar-item">
                <div class="bp-bar-item-head">
                  <div>
                    <strong>${esc(f.name)}</strong>
                    <span class="small muted"> · ${esc(f.spec)}</span>
                  </div>
                  <span class="bp-pressure bp-pressure-${f.tone}">${esc(f.status)} (${f.pct}%)</span>
                </div>
                <div class="bp-bar-track">
                  <div class="bp-bar-fill bp-fill-${f.tone}" style="width:${f.pct}%;"></div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="bp-chart-card">
          <h3>Woonsituatie &amp; Leveringsvoorkeur</h3>
          <p class="small muted">Verdeling levertype en studentenkamer-oppervlakte</p>

          <div class="bp-sublabel">Levering &amp; toegang</div>
          <div class="bp-stacked-bar" role="img" aria-label="Leveringsvoorkeur: ${metrics.liftPct}% begane grond of lift, ${metrics.noLiftPct}% trappenhuis zonder lift, ${metrics.pickupPct}% afhalen Boxtel">
            <div style="width:${metrics.liftPct}%; background:#163A2A;" title="Begane grond / lift"></div>
            <div style="width:${metrics.noLiftPct}%; background:#B2623E;" title="Trappenhuis zonder lift"></div>
            <div style="width:${metrics.pickupPct}%; background:#C78B36;" title="Afhalen Boxtel"></div>
          </div>
          <div class="bp-legend-stack small">
            <span><i class="bp-dot" style="background:#163A2A;"></i> Begane grond / lift: <strong>${metrics.liftPct}%</strong></span>
            <span><i class="bp-dot" style="background:#B2623E;"></i> Trappenhuis (geen lift): <strong>${metrics.noLiftPct}%</strong></span>
            <span><i class="bp-dot" style="background:#C78B36;"></i> Afhalen Loods Boxtel: <strong>${metrics.pickupPct}%</strong></span>
          </div>

          <div class="bp-sublabel" style="margin-top:1rem;">Kamergroottes</div>
          <div class="bp-room-bars">
            ${metrics.roomSizes.map((r) => `
              <div class="bp-room-row">
                <span class="small">${esc(r.label)}</span>
                <div class="bp-bar-track"><div class="bp-bar-fill bp-fill-sage" style="width:${r.pct * 2}%;"></div></div>
                <strong class="small">${r.pct}%</strong>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <section class="bp-section-card">
        <div class="bp-chart-head">
          <div>
            <h3>Geanonimiseerde Cohort-datatabel (voorbeeld leverbare dataset)</h3>
            <p class="small muted">k-anonimiteit actief: uitsluitend cohorten met steekproef n ≥ 25 worden getoond en geëxporteerd. Geen persoonsgegevens.</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" onclick="BP.downloadCsv('gefilterde-cohorten')" ${cohorts.length === 0 ? "disabled title=\"Geen cohorten (n ≥ 25) voor deze filters\"" : ""}>
            Download gefilterde CSV
          </button>
        </div>

        <div class="bp-table-wrap">
          <table class="bp-table">
            <thead>
              <tr>
                <th>Cohortcode</th>
                <th>Stad</th>
                <th>Periode</th>
                <th>Kamergrootte</th>
                <th>Pakket</th>
                <th>Renovatie %</th>
                <th>Bezorging %</th>
                <th>Gem. budget</th>
                <th>Steekproef</th>
              </tr>
            </thead>
            <tbody>
              ${cohorts.length === 0 ? `
                <tr><td colspan="9" class="muted" style="text-align:center; padding:1.25rem;">Geen cohorten (n ≥ 25) voor deze exacte filtercombinatie. Verruim regio, periode of pakket om te bekijken of exporteren.</td></tr>
              ` : cohorts.map((c) => `
                <tr>
                  <td><code>${esc(c.code)}</code></td>
                  <td>${esc(c.cityName)}</td>
                  <td>${esc(c.periodLabel)}</td>
                  <td>${esc(c.roomRange)}</td>
                  <td>${esc(c.pkgLabel)}</td>
                  <td>${c.renoPct}%</td>
                  <td>${c.delivPct}%</td>
                  <td><strong>${fmtEur(c.avgBudget)}</strong></td>
                  <td><span class="bp-chip bp-chip-green">n = ${c.n}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="bp-section-card">
        <div class="bp-catalog-banner">
          <div>
            <span class="bp-badge-avg">Gesimuleerde B2B Dataverkoop · Demo (geen echt geld)</span>
            <h3 style="margin:0.35rem 0 0.2rem;">Datacatalogus voor ${esc(role.short)}</h3>
            <p class="small muted" style="margin:0;">Ontgrendelde datasets blijven per partnerrol bewaard zonder dubbeltelling. Er vindt geen echte betaling plaats.</p>
          </div>
          <div class="bp-revenue-box">
            <span class="small muted">Totale demo-dataomzet</span>
            <strong>${fmtEur(rev.totalMonthlyAndDemo)}</strong>
            <span class="small muted">${rev.unlockedCount} / ${DATA_PRODUCTS.length} datasets ontgrendeld (${esc(role.short)})</span>
          </div>
        </div>

        ${rev.roleOrders.length > 0 ? `
          <div class="bp-invoice-box" role="status">
            <strong>Laatste demofactuur voor ${esc(role.short)} (simulatie — geen echte betaling):</strong>
            ${esc(rev.roleOrders[0].title)} · Bedrag: <strong>${rev.roleOrders[0].price === 0 ? "€ 0 (partnerruil)" : fmtEur(rev.roleOrders[0].price)}</strong> · Referentie: <code>${esc(rev.roleOrders[0].ref)}</code> · Status: <em>Ontgrendeld in demo</em>
          </div>
        ` : ""}

        <div class="bp-catalog-grid">
          ${DATA_PRODUCTS.map((prod) => {
            const unlocked = isProductUnlocked(prod.id, role.id);
            const previewOpen = PSTATE.previewProductId === prod.id;
            const dataset = buildProductDataset(prod.id, metrics);
            return `
              <article class="bp-product-card ${unlocked ? "unlocked" : ""}">
                <div class="bp-product-top">
                  <span class="bp-status-badge ${unlocked ? "bp-status-active" : "bp-status-quote"}">
                    ${unlocked ? "Ontgrendeld" : "Beschikbaar"}
                  </span>
                  <strong class="bp-product-price">${esc(prod.billingLabel)}</strong>
                </div>
                <h4>${esc(prod.title)}</h4>
                <p class="small muted" style="margin-bottom:0.5rem;"><strong>Doelgroep:</strong> ${esc(prod.audience)}</p>
                <p class="small" style="margin-bottom:0.75rem;">${esc(prod.desc)}</p>

                <div class="bp-field-chips">
                  ${prod.fields.map((f) => `<span class="bp-chip bp-chip-neutral">${esc(f)}</span>`).join("")}
                </div>

                <div class="bp-product-actions">
                  ${unlocked
                    ? `<button type="button" class="btn btn-primary btn-sm" onclick="BP.downloadCsv('${esc(prod.id)}')" ${!dataset.available ? "disabled title=\"Verruim filters voor n ≥ 25\"" : ""}>Download CSV</button>`
                    : `<button type="button" class="btn btn-primary btn-sm" onclick="BP.unlockProduct('${esc(prod.id)}')">Ontgrendel / Bestel (demo)</button>`
                  }
                  <button type="button" class="btn btn-secondary btn-sm" onclick="BP.togglePreview('${esc(prod.id)}')">
                    ${previewOpen ? "Voorbeeld verbergen" : "Voorbeelddata bekijken"}
                  </button>
                  ${!unlocked
                    ? `<button type="button" class="btn btn-secondary btn-sm" onclick="BP.downloadCsv('${esc(prod.id)}')" ${!dataset.available ? "disabled title=\"Verruim filters voor n ≥ 25\"" : ""}>Voorbeeld-CSV</button>`
                    : ""
                  }
                </div>
                ${!dataset.available ? `<p class="small muted" style="margin:0.5rem 0 0;">Export geblokkeerd voor huidige filters (n &lt; 25 · AVG).</p>` : ""}

                ${previewOpen ? `
                  <div class="bp-preview-drawer">
                    <div class="small" style="margin-bottom:0.4rem;"><strong>Productspecifieke voorbeeldregels (gefilterd · 100% geanonimiseerd):</strong></div>
                    ${!dataset.available ? `
                      <p class="small muted" style="margin:0;">${esc(dataset.reason)}</p>
                    ` : `
                      <div class="bp-table-wrap">
                        <table class="bp-table bp-table-compact">
                          <thead>
                            <tr>${dataset.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>
                          </thead>
                          <tbody>
                            ${dataset.rows.slice(0, 3).map((row) => `
                              <tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>
                            `).join("")}
                          </tbody>
                        </table>
                      </div>
                    `}
                  </div>
                ` : ""}
              </article>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  /* ---------- Login-weergave (normale gebruiker) ---------- */
  function renderLoggedOut() {
    return `
      <div class="bp-login-grid">
        <div class="bp-login-card">
          <span class="bp-badge-avg" style="margin-bottom:0.6rem;">Besloten B2B-omgeving · Niet zichtbaar voor consumenten</span>
          <h2 style="margin-top:0;">Inloggen bij het Startklaar Partnerportaal</h2>
          <p class="muted">
            Je bekijkt de website nu als <strong>normale bezoeker</strong>. Ouders en studenten zien dit portaal niet. Alleen geautoriseerde B2B-partners (studentenhuisvesters, onderwijsinstellingen, kringlooppartners en WSD Boxtel) krijgen toegang tot geanonimiseerde markttrends en dataproducten.
          </p>

          <form class="bp-login-form" onsubmit="BP.demoLogin(event)">
            <div class="bp-form-row">
              <label for="bp-demo-email">Zakelijk e-mailadres (vooringevuld demo-account)</label>
              <input id="bp-demo-email" type="email" class="bp-input" value="partner-demo@brabantstudentwonen.example" readonly />
            </div>
            <div class="bp-form-row">
              <label for="bp-demo-org">Partnerrol voor demo</label>
              <select id="bp-demo-org" class="bp-select" onchange="BP.setRole(this.value, true)">
                ${ROLES.map((r) => `<option value="${r.id}" ${PSTATE.role === r.id ? "selected" : ""}>${esc(r.label)}</option>`).join("")}
              </select>
            </div>
            <p class="small muted" style="margin-bottom:0.85rem;">Geen echt wachtwoord vereist — klik hieronder om de interactieve partnerdemo te openen.</p>
            <div class="actions">
              <button type="submit" class="btn btn-primary">Partnerdemo openen</button>
              <a href="#/" class="btn btn-secondary">Terug naar Home</a>
            </div>
          </form>
        </div>

        <aside class="bp-login-aside">
          <h3>Wat B2B-partners zien na inloggen</h3>
          <ul class="bp-check-list">
            <li><strong>KPI-Overzicht &amp; Markttrends:</strong> verhuispieken, pakketmix, kamerformaten en conversiefunnel per stad.</li>
            <li><strong>CRM-Overzicht:</strong> beheer van Brabantse partners, licentiestatus, contacttijdlijn en geanonimiseerde klantfases.</li>
            <li><strong>Klantdata &amp; Dataverkoop (demo):</strong> cohorttabellen (n ≥ 25), gesimuleerde rapportverkoop en directe CSV-export.</li>
          </ul>
          <div class="bp-avg-box small">
            <strong>AVG-proof ontwerp:</strong> consumentengegevens (naam, e-mail, volledig adres) komen nooit in het partnerportaal voor. Alle getoonde cijfers zijn geanonimiseerde voorbeelddata.
          </div>
        </aside>
      </div>
    `;
  }

  /* ---------- Hoofdrender Partnerportaal ---------- */
  function renderPartnerPortal(ctx) {
    syncHost(ctx);
    const loggedIn = isLoggedIn();
    const metrics = getFilteredMetrics();
    const activeRole = getActiveRole();
    const hasCustomFilters = PSTATE.region !== "all" || PSTATE.period !== "jaar" || PSTATE.pkg !== "all";

    return `
      <div class="bp-portal">
        <div class="breadcrumb">
          <a href="#/">Home</a> <span>›</span> <span>Partners &amp; B2B-trenddata</span>
        </div>

        <div class="section-header bp-top-header">
          <div>
            <span class="badge badge-terracotta" style="margin-bottom:0.4rem;">Alleen voor ingelogde partners (B2B)</span>
            <h1 style="margin:0;">Partnerportaal</h1>
          </div>
          <div class="pill-group" role="group" aria-label="Wissel weergave gebruiker of partner">
            <button type="button" class="pill-btn ${!loggedIn ? "active" : ""}" onclick="BP.toggleLogin(false)">Normale gebruiker</button>
            <button type="button" class="pill-btn ${loggedIn ? "active" : ""}" onclick="BP.toggleLogin(true)">Ingelogd als partner (demo)</button>
          </div>
        </div>

        <div class="notice">
          <strong>Demo-toelichting:</strong> Deze pagina staat alleen in het prototype zodat docent en testpanel het B2B-partnerportaal kunnen bekijken. Normale klanten zien dit scherm niet; alle cijfers zijn <strong>100% geanonimiseerde voorbeelddata (geen echt geld)</strong>.
        </div>

        ${!loggedIn ? renderLoggedOut() : `
          <div class="bp-session-bar">
            <div class="bp-role-picker">
              <label for="bp-role-select" class="small"><strong>Actieve partnerrol:</strong></label>
              <select id="bp-role-select" class="bp-select" onchange="BP.setRole(this.value)">
                ${ROLES.map((r) => `<option value="${r.id}" ${PSTATE.role === r.id ? "selected" : ""}>${esc(r.label)}</option>`).join("")}
              </select>
            </div>
            <div class="bp-session-meta">
              <span class="bp-badge-avg">AVG-proof · 100% geanonimiseerd · Demo (geen echt geld)</span>
              <button type="button" class="btn btn-secondary btn-sm" onclick="BP.toggleLogin(false)">Uitloggen</button>
            </div>
          </div>

          <section class="bp-filter-bar" aria-label="Globale filters partnerportaal">
            <div class="bp-filter-group">
              <label for="bp-filter-region">Regio</label>
              <select id="bp-filter-region" class="bp-select" onchange="BP.setFilter('region', this.value)">
                <option value="all" ${PSTATE.region === "all" ? "selected" : ""}>Alle steden (Brabant)</option>
                <option value="den-bosch" ${PSTATE.region === "den-bosch" ? "selected" : ""}>’s-Hertogenbosch</option>
                <option value="eindhoven" ${PSTATE.region === "eindhoven" ? "selected" : ""}>Eindhoven</option>
                <option value="tilburg" ${PSTATE.region === "tilburg" ? "selected" : ""}>Tilburg</option>
              </select>
            </div>

            <div class="bp-filter-group">
              <label for="bp-filter-period">Periode</label>
              <select id="bp-filter-period" class="bp-select" onchange="BP.setFilter('period', this.value)">
                <option value="jaar" ${PSTATE.period === "jaar" ? "selected" : ""}>Studiejaar 2025/26</option>
                <option value="q3" ${PSTATE.period === "q3" ? "selected" : ""}>Q3 Verhuispiek (jul–sep)</option>
                <option value="q4" ${PSTATE.period === "q4" ? "selected" : ""}>Q4 (okt–dec)</option>
                <option value="q1" ${PSTATE.period === "q1" ? "selected" : ""}>Q1 (jan–mrt)</option>
              </select>
            </div>

            <div class="bp-filter-group">
              <label for="bp-filter-pkg">Pakketfilter</label>
              <select id="bp-filter-pkg" class="bp-select" onchange="BP.setFilter('pkg', this.value)">
                <option value="all" ${PSTATE.pkg === "all" ? "selected" : ""}>Alle pakketten</option>
                <option value="basis" ${PSTATE.pkg === "basis" ? "selected" : ""}>Pakket Basis (€ 499)</option>
                <option value="compleet" ${PSTATE.pkg === "compleet" ? "selected" : ""}>Pakket Compleet (€ 699)</option>
              </select>
            </div>

            <div class="bp-filter-actions">
              <span class="small muted">Steekproef: <strong>${isSafeN(metrics.totalReq) ? `n = ${metrics.totalReq}` : "&lt; 25 (afgeschermd · AVG)"}</strong></span>
              <button type="button" class="btn btn-secondary btn-sm" onclick="BP.resetFilters()" ${!hasCustomFilters ? "disabled" : ""}>Reset filters</button>
            </div>
          </section>

          <div class="bp-tabs" role="tablist" aria-label="Onderdelen partnerportaal">
            <button type="button" role="tab" id="bp-tab-kpi" aria-controls="bp-panel-kpi" aria-selected="${PSTATE.tab === "kpi"}" tabindex="${PSTATE.tab === "kpi" ? "0" : "-1"}" class="bp-tab-btn ${PSTATE.tab === "kpi" ? "active" : ""}" onclick="BP.setTab('kpi', true)" onkeydown="BP.onTabKeydown(event, 'kpi')">
              KPI-Overzicht &amp; Markttrends
            </button>
            <button type="button" role="tab" id="bp-tab-crm" aria-controls="bp-panel-crm" aria-selected="${PSTATE.tab === "crm"}" tabindex="${PSTATE.tab === "crm" ? "0" : "-1"}" class="bp-tab-btn ${PSTATE.tab === "crm" ? "active" : ""}" onclick="BP.setTab('crm', true)" onkeydown="BP.onTabKeydown(event, 'crm')">
              CRM-Overzicht
            </button>
            <button type="button" role="tab" id="bp-tab-data" aria-controls="bp-panel-data" aria-selected="${PSTATE.tab === "data"}" tabindex="${PSTATE.tab === "data" ? "0" : "-1"}" class="bp-tab-btn ${PSTATE.tab === "data" ? "active" : ""}" onclick="BP.setTab('data', true)" onkeydown="BP.onTabKeydown(event, 'data')">
              Klantdata &amp; Dataverkoop (demo)
            </button>
          </div>

          <div class="bp-tab-panel" role="tabpanel" id="bp-panel-kpi" aria-labelledby="bp-tab-kpi" ${PSTATE.tab !== "kpi" ? "hidden" : ""}>
            ${PSTATE.tab === "kpi" ? renderTabKpi(metrics) : ""}
          </div>
          <div class="bp-tab-panel" role="tabpanel" id="bp-panel-crm" aria-labelledby="bp-tab-crm" ${PSTATE.tab !== "crm" ? "hidden" : ""}>
            ${PSTATE.tab === "crm" ? renderTabCrm(metrics) : ""}
          </div>
          <div class="bp-tab-panel" role="tabpanel" id="bp-panel-data" aria-labelledby="bp-tab-data" ${PSTATE.tab !== "data" ? "hidden" : ""}>
            ${PSTATE.tab === "data" ? renderTabData(metrics) : ""}
          </div>

          <p class="small muted bp-footnote">
            Ingelogd als <strong>${esc(activeRole.short)}</strong> (${esc(activeRole.plan)}) · Alle consumentendata is geaggregeerd (n ≥ 25) en uitsluitend bedoeld voor de Startklaar-demo.
          </p>
        `}
      </div>
    `;
  }

  /* ---------- CSV-export (productspecifiek + strikte filter- & AVG-bewaking) ---------- */
  function csvCell(val) {
    const s = String(val == null ? "" : val);
    if (/[",;\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  }

  function downloadCsv(productId) {
    const metrics = getFilteredMetrics();
    const dataset = buildProductDataset(productId, metrics);

    if (!dataset.available || dataset.rows.length === 0) {
      HOST.showToast(dataset.reason || "Geen exporteerbare data (n ≥ 25) voor deze filters.");
      return false;
    }

    const regionLabel = PSTATE.region === "all"
      ? "Alle steden (Brabant)"
      : (CITIES[PSTATE.region] ? CITIES[PSTATE.region].name : PSTATE.region);
    const periodLabel = (PERIODS[PSTATE.period] || PERIODS.jaar).label;
    const pkgLabel = (PACKAGES[PSTATE.pkg] || PACKAGES.all).label;
    const prod = DATA_PRODUCTS.find((p) => p.id === productId);
    const datasetName = prod ? prod.title : "Gefilterde Cohortdata Brabant";

    const lines = [
      ["Startklaar B2B Geanonimiseerde Demo-dataset", datasetName],
      ["AVG-status", "100% geanonimiseerd (geen persoonsgegevens, n >= 25) - Voorbeelddata"],
      ["Filters", `${regionLabel} | ${periodLabel} | ${pkgLabel}`],
      [],
      dataset.headers
    ];

    dataset.rows.forEach((r) => lines.push(r));

    const csvText = "\uFEFF" + lines.map((r) => r.map(csvCell).join(";")).join("\r\n");
    const blob = new Blob([csvText], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const safeSlug = String(productId || "cohortdata").replace(/[^a-z0-9-]/gi, "-").toLowerCase();
    const filename = `startklaar-b2b-${safeSlug}-${PSTATE.region}-${PSTATE.period}.csv`;

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    HOST.showToast(`CSV gedownload: ${filename} (${dataset.rows.length} rijen, geanonimiseerd)`);
    return true;
  }

  /* ---------- Publieke interactie-API ---------- */
  window.BP = {
    toggleLogin(val) {
      setLoggedIn(val, val ? "Ingelogd als B2B-partner (demo)" : "Uitgelogd — terug naar normale gebruiker");
    },
    demoLogin(e) {
      if (e && e.preventDefault) e.preventDefault();
      setLoggedIn(true, "Partnerdemo geopend (100% geanonimiseerde voorbeelddata)");
    },
    setRole(roleId, silent) {
      const role = ROLES.find((r) => r.id === roleId);
      if (!role) return;
      PSTATE.role = role.id;
      if (!silent) {
        HOST.showToast(`Partnerrol gewisseld: ${role.short}`);
        HOST.render();
      }
    },
    setTab(tabId, focusTab) {
      if (!TAB_ORDER.includes(tabId)) return;
      PSTATE.tab = tabId;
      HOST.render();
      if (focusTab) {
        const btn = document.getElementById(`bp-tab-${tabId}`);
        if (btn) btn.focus();
      }
    },
    onTabKeydown(e, currentTab) {
      const idx = TAB_ORDER.indexOf(currentTab);
      if (idx === -1) return;
      let nextIdx = null;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % TAB_ORDER.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = TAB_ORDER.length - 1;

      if (nextIdx !== null) {
        e.preventDefault();
        this.setTab(TAB_ORDER[nextIdx], true);
      }
    },
    setFilter(key, val) {
      PSTATE[key] = val;
      if (key === "period" && PERIODS[val]) {
        PSTATE.selectedMonth = PERIODS[val].defaultMonth;
      }
      HOST.render();
    },
    resetFilters() {
      PSTATE.region = "all";
      PSTATE.period = "jaar";
      PSTATE.pkg = "all";
      PSTATE.selectedMonth = 1;
      HOST.showToast("Filters teruggezet naar heel Brabant (2025/26)");
      HOST.render();
    },
    selectMonth(idx) {
      PSTATE.selectedMonth = idx;
      HOST.render();
    },
    setDonutMode(mode) {
      PSTATE.donutMode = mode;
      HOST.render();
    },
    setCrmSearch(inputEl) {
      const val = typeof inputEl === "string" ? inputEl : (inputEl ? inputEl.value : "");
      const start = inputEl && typeof inputEl.selectionStart === "number" ? inputEl.selectionStart : val.length;
      const end = inputEl && typeof inputEl.selectionEnd === "number" ? inputEl.selectionEnd : val.length;
      PSTATE.crmSearch = val;
      HOST.render();
      const nextInput = document.getElementById("bp-crm-search");
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(start, end);
      }
    },
    setCrmType(val) {
      PSTATE.crmType = val;
      HOST.render();
    },
    setCrmStatus(val) {
      PSTATE.crmStatus = val;
      HOST.render();
    },
    resetCrmFilters() {
      PSTATE.crmSearch = "";
      PSTATE.crmType = "Alle";
      PSTATE.crmStatus = "Alle";
      PSTATE.selectedPartnerId = PSTATE.partners[0] ? PSTATE.partners[0].id : null;
      HOST.showToast("CRM-filters gereset");
      HOST.render();
    },
    selectPartner(id) {
      PSTATE.selectedPartnerId = id;
      HOST.render();
    },
    updatePartnerStatus(id, newStatus) {
      const partner = PSTATE.partners.find((p) => p.id === id);
      if (!partner) return;
      partner.status = newStatus;
      partner.lastContact = "Zojuist";
      partner.timeline.unshift({
        date: "Vandaag",
        tag: "Status",
        text: `Partnerstatus bijgewerkt naar ${newStatus}.`
      });
      HOST.showToast(`Status van ${partner.name} gewijzigd naar ${newStatus}`);
      HOST.render();
    },
    addPartnerNote(e, id) {
      if (e && e.preventDefault) e.preventDefault();
      const input = document.getElementById("bp-note-input");
      const check = document.getElementById("bp-note-week");
      const text = input ? input.value.trim() : "";
      if (!text) return;
      const partner = PSTATE.partners.find((p) => p.id === id);
      if (!partner) return;
      partner.timeline.unshift({
        date: "Vandaag",
        tag: "Notitie",
        text
      });
      partner.lastContact = "Zojuist";
      partner.nextAction = text;
      if (check && check.checked) partner.hasActionThisWeek = true;
      HOST.showToast(`CRM-notitie opgeslagen bij ${partner.name}`);
      HOST.render();
    },
    unlockProduct(prodId) {
      const role = getActiveRole();
      const prod = DATA_PRODUCTS.find((p) => p.id === prodId);
      if (!prod) return;
      if (isProductUnlocked(prodId, role.id)) {
        HOST.showToast(`"${prod.title}" is al ontgrendeld voor ${role.short}.`);
        return;
      }
      if (!PSTATE.purchasedByRole[role.id]) PSTATE.purchasedByRole[role.id] = [];
      if (!PSTATE.demoOrdersByRole[role.id]) PSTATE.demoOrdersByRole[role.id] = [];
      PSTATE.purchasedByRole[role.id].push(prodId);

      const ref = `DEMO-2026-${String(PSTATE.orderCounter++).padStart(3, "0")}`;
      PSTATE.demoOrdersByRole[role.id].unshift({
        id: prod.id,
        title: prod.title,
        price: prod.price,
        ref
      });
      HOST.showToast(`Ontgrendeld in demo voor ${role.short}: ${prod.title} (geen echt geld)`);
      HOST.render();
    },
    togglePreview(prodId) {
      PSTATE.previewProductId = PSTATE.previewProductId === prodId ? null : prodId;
      HOST.render();
    },
    downloadCsv
  };

  window.renderPartnerPortal = renderPartnerPortal;
})();
