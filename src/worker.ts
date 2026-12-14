interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

interface WorkerEnv {
  ASSETS: AssetsBinding;
}

const CANONICAL_HOST = "chisa.fyi";
const WWW_HOST = "www.chisa.fyi";

const worker = {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    // Canonical 301 redirect from www.chisa.fyi -> https://chisa.fyi
    if (url.hostname.toLowerCase() === WWW_HOST) {
      const target = new URL(request.url);
      target.protocol = "https:";
      target.hostname = CANONICAL_HOST;
      return Response.redirect(target.toString(), 301);
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);

    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("X-Frame-Options", "SAMEORIGIN");

    if (
      url.pathname.startsWith("/_next/static/") ||
      url.pathname.startsWith("/images/")
    ) {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
    }

    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};

export default worker;
