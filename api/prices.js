// Top Design price store endpoint (Vercel serverless function).
// Storage: Upstash-compatible KV over REST (env: KV_REST_API_URL, KV_REST_API_TOKEN).
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Setup-Token",
  "Cache-Control": "no-store",
};

async function kvCmd(cmd) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) throw new Error("no_kv_env");
  const r = await fetch(url, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
  });
  const j = await r.json();
  return j.result;
}

module.exports = async (req, res) => {
  Object.entries(CORS).forEach(([k, v]) => res.setHeader(k, v));
  if (req.method === "OPTIONS") { res.status(204).end(); return; }

  const send = (code, obj) => { res.status(code).setHeader("Content-Type", "application/json; charset=utf-8"); res.end(JSON.stringify(obj)); };

  try {
    const pin = await kvCmd(["GET", "pin"]);
    const hasPin = !!pin;

    if (req.method === "GET") {
      const keys = (await kvCmd(["KEYS", "p:*"])) || [];
      const prices = {};
      for (const k of keys) {
        const v = await kvCmd(["GET", k]);
        if (v != null) prices[String(k).slice(2)] = v;
      }
      return send(200, { ok: true, hasPin, prices, updated: new Date().toISOString() });
    }

    if (req.method !== "POST") return send(405, { ok: false, error: "method_not_allowed" });

    let body = req.body;
    if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = null; } }
    if (!body || typeof body !== "object") return send(400, { ok: false, error: "bad_request" });

    const isSetup = (req.url || "").split("?")[0].replace(/\/+$/, "").endsWith("/setup");
    if (isSetup) {
      if (hasPin) return send(409, { ok: false, error: "already_setup" });
      const tok = req.headers["x-setup-token"] || "";
      if (!process.env.SETUP_TOKEN || tok !== process.env.SETUP_TOKEN) return send(403, { ok: false, error: "bad_token" });
      const ph = String(body.pinHash || "").trim().toLowerCase();
      if (!/^[0-9a-f]{64}$/.test(ph)) return send(400, { ok: false, error: "bad_hash" });
      await kvCmd(["SET", "pin", ph]);
      return send(200, { ok: true, setup: true });
    }

    const ph = String(body.pinHash || "").trim().toLowerCase();
    if (!hasPin) return send(409, { ok: false, error: "no_pin_set" });
    if (ph !== String(pin).trim().toLowerCase()) return send(403, { ok: false, error: "bad_pin" });

    const code = String(body.code || "").trim().slice(0, 40);
    const price = String(body.price == null ? "" : body.price).trim().slice(0, 40);
    if (!code) return send(400, { ok: false, error: "bad_code" });
    if (price === "") await kvCmd(["DEL", "p:" + code]);
    else await kvCmd(["SET", "p:" + code, price]);
    return send(200, { ok: true, code, price });
  } catch (e) {
    return send(500, { ok: false, error: String(e.message || e) });
  }
};
