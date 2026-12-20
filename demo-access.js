/* Alleen voor de openbare schooldemo. De bronbestanden blijven publiek. */
(() => {
  const key = "startklaar-demo-" + document.body.dataset.prototype;
  const open = () => document.body.classList.remove("demo-locked");
  try {
    if (sessionStorage.getItem(key) === "open") {
      open();
      return;
    }
  } catch { /* Ook zonder browseropslag kan de bezoeker de demo openen. */ }

  const gate = document.createElement("section");
  gate.id = "demo-access";
  gate.setAttribute("aria-labelledby", "demo-title");
  gate.innerHTML = `
    <form>
      <img src="logo.png" alt="Startklaar">
      <h1 id="demo-title">Open het prototype</h1>
      <p>Vul het wachtwoord in om Startklaar ${document.body.dataset.prototype} te bekijken.</p>
      <label for="demo-password">Wachtwoord</label>
      <input id="demo-password" type="password" autocomplete="current-password" required aria-describedby="demo-error">
      <div id="demo-error" role="alert"></div>
      <button class="btn btn-primary" type="submit">Open website</button>
    </form>`;
  document.body.append(gate);
  const input = gate.querySelector("input");
  const error = gate.querySelector("#demo-error");
  gate.querySelector("form").addEventListener("submit", async event => {
    event.preventDefault();
    const data = new TextEncoder().encode(input.value);
    const digest = await crypto.subtle.digest("SHA-256", data);
    const hash = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
    if (hash !== "64f7d4666aab4df631f46215c92b0bd04137492bb4a656db3811fe2223d20e05") {
      input.setAttribute("aria-invalid", "true");
      error.textContent = "Het wachtwoord klopt niet. Probeer het opnieuw.";
      input.focus();
      input.select();
      return;
    }
    try { sessionStorage.setItem(key, "open"); } catch { /* Alleen deze pagina. */ }
    gate.remove();
    open();
    document.querySelector("#cookie-notice:not([hidden]) h2, .brand")?.focus({preventScroll:true});
  });
})();
