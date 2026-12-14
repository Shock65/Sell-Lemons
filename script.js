// script.js
const form = document.getElementById("go");
const addr = document.getElementById("addr");
const status = document.getElementById("status");
const frame = document.getElementById("frame");

function log(msg) {
  console.log("[lemons]", msg);
  status.textContent = msg;
}

function toUrl(value) {
  value = value.trim();
  if (/^https?:\/\//i.test(value)) return value;
  if (/^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(value)) return `https://${value}`;
  return `https://duckduckgo.com/?q=${encodeURIComponent(value)}`;
}

// show SW state on page load
(async () => {
  try {
    log("registering service worker…");
    await window.swReady;
    const regs = await navigator.serviceWorker.getRegistrations();
    const active = regs.filter(r => r.active).length;
    log(`ready. SW active: ${active}. config prefix: ${self.__uv$config?.prefix ?? "MISSING"}`);
  } catch (err) {
    log(`SW setup error: ${err.message}`);
  }
})();

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (typeof __uv$config === "undefined") {
    log("ERROR: __uv$config not loaded (uv.config.js failed)");
    return;
  }

  log("waiting for SW…");
  try {
    await Promise.race([
      window.swReady,
      new Promise((_, rej) => setTimeout(() => rej(new Error("SW timeout after 10s")), 10000)),
    ]);
  } catch (err) {
    log(`SW failed: ${err.message}`);
    return;
  }

  let target, encoded, path;
  try {
    target = toUrl(addr.value);
    log(`target: ${target}`);
    encoded = __uv$config.encodeUrl(target);
    path = __uv$config.prefix + encoded;
    log(`loading: ${path}`);
  } catch (err) {
    log(`encode error: ${err.message}`);
    return;
  }

  frame.hidden = false;
  frame.onload = () => log(`frame loaded (${target})`);
  frame.onerror = () => log(`frame error`);
  frame.src = path;
});
