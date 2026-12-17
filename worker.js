export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/cards") {
      if (!env.DB) {
        return Response.json({ error: "D1 not bound" }, { status: 503 });
      }

      if (request.method === "POST") {
        try {
          const body = await request.json();
          const { category, from, to, message } = body || {};
          if (!category || !from || !to || !message) {
            return Response.json({ error: "Missing fields" }, { status: 400 });
          }

          const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
          const bytes = new Uint8Array(6);
          crypto.getRandomValues(bytes);
          let id = "";
          for (const b of bytes) id += alphabet[b % alphabet.length];

          const expiresAt = Date.now() + 14 * 24 * 60 * 60 * 1000;
          await env.DB.prepare(
            "INSERT INTO cards (id, category, from_name, to_name, message, expires_at) VALUES (?, ?, ?, ?, ?, ?)"
          )
            .bind(id, String(category), String(from), String(to), String(message), expiresAt)
            .run();

          return Response.json({ id });
        } catch {
          return Response.json({ error: "Failed to save" }, { status: 500 });
        }
      }

      if (request.method === "GET") {
        const id = url.searchParams.get("id");
        if (!id) {
          return Response.json({ error: "Missing id" }, { status: 400 });
        }
        const row = await env.DB.prepare(
          "SELECT category, from_name, to_name, message, expires_at FROM cards WHERE id = ?"
        )
          .bind(id)
          .first();

        if (!row || row.expires_at < Date.now()) {
          return Response.json({ error: "Not found" }, { status: 404 });
        }

        return Response.json({
          category: row.category,
          from: row.from_name,
          to: row.to_name,
          message: row.message,
        });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
