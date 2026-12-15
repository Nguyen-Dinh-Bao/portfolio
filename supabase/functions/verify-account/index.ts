// Turnstile runs before sign-in, so callers have no Supabase session yet.
const origins = new Set([
  "https://portfolio.nguyendinhbaolop68.workers.dev",
  "https://nguyen-dinh-bao.github.io",
]);

Deno.serve(async request => {
  const origin = request.headers.get("origin");
  if (!origin || !origins.has(origin)) return new Response(null, { status: 403 });

  const headers = {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, apikey, authorization, x-client-info",
    "Cache-Control": "no-store",
    "Vary": "Origin",
  };
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "POST") return new Response(null, { status: 405, headers });

  const reply = (success: boolean, status: number) => Response.json({ success }, { status, headers });
  const payload = await request.json().catch(() => null);
  const token = payload?.token;
  if (typeof token !== "string" || !token || token.length > 2048) return reply(false, 400);

  const secret = Deno.env.get("TURNSTILE_SECRET_KEY");
  if (!secret) return reply(false, 503);
  try {
    const result = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token }),
      signal: AbortSignal.timeout(8000),
    });
    const verification = await result.json();
    if (!result.ok || verification.success !== true) return reply(false, 403);
    if (verification.hostname !== new URL(origin).hostname) return reply(false, 403);
    if (verification.action !== "account") return reply(false, 403);
    return reply(true, 200);
  } catch {
    return reply(false, 502);
  }
});
