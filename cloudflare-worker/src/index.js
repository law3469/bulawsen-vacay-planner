/**
 * A BuLawSen Kinda Vacay Planner — Cloudflare Worker + D1 API
 *
 * Environment Secrets (set in Cloudflare Dashboard -> Worker -> Settings -> Variables & Secrets):
 *   - FAMILY_PASSCODE (e.g. "family2027")
 *   - ADMIN_PIN       (e.g. "2027")
 *
 * D1 Binding:
 *   - DB -> bulawsen-vacay-db
 */

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = env.ALLOWED_ORIGIN || "*";
  const allowOrigin = allowed === "*" || origin === allowed || origin.startsWith("http://localhost")
    ? (origin || "*")
    : allowed;
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Passcode, X-Admin-Pin",
    "Access-Control-Max-Age": "86400"
  };
}

function json(data, status, request, env) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders(request, env)
    }
  });
}

async function ensureTable(env) {
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS app_state (id TEXT PRIMARY KEY, state_json TEXT NOT NULL, updated_at TEXT NOT NULL)"
  ).run();
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request, env) });
    }

    const url = new URL(request.url);
    const familyPasscode = env.FAMILY_PASSCODE || "family2027";
    const adminPin = env.ADMIN_PIN || "2027";

    try {
      await ensureTable(env);

      if (request.method === "GET" && url.pathname === "/health") {
        return json({ ok: true, service: "A BuLawSen Kinda Vacay Planner API (D1)" }, 200, request, env);
      }

      if (request.method === "GET" && url.pathname === "/api/state") {
        const provided = request.headers.get("X-Passcode") || url.searchParams.get("passcode") || "";
        if (provided !== familyPasscode) {
          return json({ ok: false, error: "Incorrect family passcode." }, 401, request, env);
        }
        const row = await env.DB.prepare("SELECT state_json, updated_at FROM app_state WHERE id = 'main'").first();
        if (!row) {
          return json({ ok: true, state: null, updatedAt: null }, 200, request, env);
        }
        const state = JSON.parse(row.state_json);
        // Never leak secrets to clients
        if (state.settings) {
          delete state.settings.familyPasscode;
          delete state.settings.adminPin;
        }
        return json({ ok: true, state, updatedAt: row.updated_at }, 200, request, env);
      }

      if (request.method === "POST" && url.pathname === "/api/state") {
        const body = await request.json();
        const provided = request.headers.get("X-Passcode") || body.passcode || "";
        if (provided !== familyPasscode) {
          return json({ ok: false, error: "Unauthorized passcode." }, 401, request, env);
        }
        if (!body.state) {
          return json({ ok: false, error: "Missing state payload." }, 400, request, env);
        }
        const sanitized = JSON.parse(JSON.stringify(body.state));
        if (sanitized.settings) {
          delete sanitized.settings.familyPasscode;
          delete sanitized.settings.adminPin;
        }
        const now = new Date().toISOString();
        await env.DB.prepare(
          "INSERT INTO app_state (id, state_json, updated_at) VALUES ('main', ?, ?) " +
          "ON CONFLICT(id) DO UPDATE SET state_json = excluded.state_json, updated_at = excluded.updated_at"
        ).bind(JSON.stringify(sanitized), now).run();
        return json({ ok: true, updatedAt: now }, 200, request, env);
      }

      if (request.method === "POST" && url.pathname === "/api/admin/verify") {
        const body = await request.json().catch(() => ({}));
        const provided = request.headers.get("X-Admin-Pin") || body.pin || "";
        if (provided !== adminPin) {
          return json({ ok: false, error: "Incorrect Admin PIN." }, 401, request, env);
        }
        return json({ ok: true }, 200, request, env);
      }

      return json({ ok: false, error: "Not found." }, 404, request, env);
    } catch (err) {
      return json({ ok: false, error: String(err) }, 500, request, env);
    }
  }
};
