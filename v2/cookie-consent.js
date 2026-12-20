(() => {
  const notice = document.getElementById("cookie-notice");
  const heading = document.getElementById("cookie-title");
  const settings = document.getElementById("cookie-settings");
  const customize = document.getElementById("cookie-customize");
  const preferences = document.getElementById("cookie-preferences");
  const analytics = document.getElementById("cookie-analytics");
  const ads = document.getElementById("cookie-ads");
  const save = document.getElementById("cookie-save");
  const storageKey = "startklaar-cookie-preference";
  let choice;
  let openedFromFooter = false;

  try {
    choice = localStorage.getItem(storageKey);
  } catch {
    // De keuze blijft bruikbaar als de browser opslag blokkeert.
  }
  window.cookieChoice = choice;
  notice.hidden = ["analytics", "ads", "all", "necessary"].includes(choice);

  function setPreferencesOpen(open) {
    if (open) {
      analytics.checked = choice === "analytics" || choice === "all";
      ads.checked = choice === "ads" || choice === "all";
    }
    preferences.hidden = !open;
    customize.setAttribute("aria-expanded", String(open));
  }

  function saveChoice(value) {
    choice = value;
    window.cookieChoice = value;
    window.dispatchEvent(new Event("cookiechange"));
    try {
      localStorage.setItem(storageKey, choice);
    } catch {
      // De voorkeur geldt tot de pagina opnieuw wordt geladen.
    }
    notice.hidden = true;
    setPreferencesOpen(false);
    if (openedFromFooter) settings.focus({ preventScroll: true });
    openedFromFooter = false;
  }

  settings.addEventListener("click", () => {
    openedFromFooter = true;
    notice.hidden = false;
    setPreferencesOpen(true);
    heading.focus({ preventScroll: true });
  });

  customize.addEventListener("click", () => setPreferencesOpen(preferences.hidden));
  save.addEventListener("click", () => {
    if (analytics.checked && ads.checked) saveChoice("all");
    else if (analytics.checked) saveChoice("analytics");
    else if (ads.checked) saveChoice("ads");
    else saveChoice("necessary");
  });
  for (const button of notice.querySelectorAll("[data-cookie-choice]")) {
    button.addEventListener("click", () => saveChoice(button.dataset.cookieChoice));
  }
})();
