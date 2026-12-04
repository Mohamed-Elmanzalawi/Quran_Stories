// "New content" notice. Every deploy stamps the pages with its version
// (<meta name="qs-version">) and publishes version.json. A page that stays open checks
// version.json now and then; when a newer version is live it offers a refresh.
// Locally (version "dev") nothing is checked.
(function () {
  const meta = document.querySelector('meta[name="qs-version"]');
  const mine = meta && meta.content;
  window.QS_VERSION = mine && mine !== "dev" ? mine : "";
  if (!window.QS_VERSION) return;

  let shown = false, last = 0;
  async function check() {
    if (shown || Date.now() - last < 60 * 1000) return;
    last = Date.now();
    try {
      const r = await fetch(`version.json?t=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) return;
      const { version } = await r.json();
      if (version && version !== mine) show();
    } catch (e) { /* offline: try again later */ }
  }
  function show() {
    shown = true;
    const t = (k) => (window.I18N ? I18N.t(k) : k);
    const box = document.createElement("div");
    box.className = "update-toast";
    box.setAttribute("role", "status");
    box.innerHTML = `<span>${t("new_content")}</span>
      <button class="btn gold" data-u="reload">${t("refresh")}</button>
      <button class="btn icon" data-u="close" aria-label="${t("close")}">✕</button>`;
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-u]");
      if (!b) return;
      if (b.dataset.u === "reload") location.reload();
      else box.remove();
    });
    document.body.appendChild(box);
  }
  setInterval(check, 5 * 60 * 1000);
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && check());
  addEventListener("focus", check);
})();
