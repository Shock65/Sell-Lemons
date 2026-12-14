// uv.config.js
// IMPORTANT: replace BARE_URL with your Cloudflare Worker URL once deployed.
// Example: "https://lemons-bare.yourname.workers.dev/v3/"
self.__uv$config = {
  prefix: "/view/",
  bare: "https://REPLACE-ME.workers.dev/v3/",
  encodeUrl: (str) => encodeURIComponent(
    [...new TextEncoder().encode(str)]
      .map((b, i) => String.fromCharCode(b ^ "lemons".charCodeAt(i % 6)))
      .join("")
  ),
  decodeUrl: (str) => new TextDecoder().decode(
    new Uint8Array(
      [...decodeURIComponent(str)]
        .map((c, i) => c.charCodeAt(0) ^ "lemons".charCodeAt(i % 6))
    )
  ),
  handler: "https://cdn.jsdelivr.net/npm/@titaniumnetwork-dev/ultraviolet@3.2.10/dist/uv.handler.js",
  client: "https://cdn.jsdelivr.net/npm/@titaniumnetwork-dev/ultraviolet@3.2.10/dist/uv.client.js",
  bundle: "https://cdn.jsdelivr.net/npm/@titaniumnetwork-dev/ultraviolet@3.2.10/dist/uv.bundle.js",
  config: "/uv.config.js",
  sw:     "https://cdn.jsdelivr.net/npm/@titaniumnetwork-dev/ultraviolet@3.2.10/dist/uv.sw.js",
};
