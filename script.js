// script.js
const form = document.getElementById("go");
const addr = document.getElementById("addr");
const status = document.getElementById("status");
const frame = document.getElementById("frame");

function toUrl(value) {
  value = value.trim();
  if (/^https?:\/\//i.test(value)) return value;
  if (/^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(value)) return `https://${value}`;
  return `https://duckduckgo.com/?q=${encodeURIComponent(value)}`;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.textContent = "loading…";
  try {
    await window.swReady;
  } catch (err) {
    status.textContent = `service worker failed: ${err.message}`;
    return;
  }
  const target = toUrl(addr.value);
  const path = __uv$config.prefix + __uv$config.encodeUrl(target);
  frame.hidden = false;
  frame.src = path;
  status.textContent = "";
});
