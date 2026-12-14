// register-sw.js
window.swReady = (async () => {
  if (!("serviceWorker" in navigator)) throw new Error("no service worker support");
  const reg = await navigator.serviceWorker.register("/Sell-Lemons/sw.js", { scope: "/Sell-Lemons/view/" });
  await navigator.serviceWorker.ready;
  return reg;
})();
