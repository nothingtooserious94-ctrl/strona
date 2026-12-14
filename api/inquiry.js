import { createHmac } from "node:crypto";
export function valid(b) {
  return (
    b &&
    typeof b.business === "boolean" &&
    !b.website &&
    typeof b.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) &&
    (!b.count || /^[1-9]\d{0,5}$/.test(b.count)) &&
    Object.entries(b).every(
      ([k, v]) =>
        k === "business" ||
        ([
          "name",
          "email",
          "website",
          "goal",
          "message",
          ...(b.business ? ["company", "count"] : ["mode"]),
        ].includes(k) &&
          typeof v === "string" &&
          v.length <= (["goal", "message"].includes(k) ? 1500 : 150)),
    )
  );
}
export default async function handler(req, res) {
  const {
    FORM_ENABLED,
    FORM_ORIGIN,
    MAIL_FROM,
    MAIL_TO,
    RESEND_KEY,
    REDIS_URL,
    REDIS_TOKEN,
  } = process.env;
  const end = (status) => res.status(status).json({ accepted: status === 202 });
  if (
    FORM_ENABLED !== "true" ||
    ![
      FORM_ORIGIN,
      MAIL_FROM,
      MAIL_TO,
      RESEND_KEY,
      REDIS_URL,
      REDIS_TOKEN,
    ].every(Boolean)
  )
    return end(404);
  if (
    req.method !== "POST" ||
    req.headers.origin !== FORM_ORIGIN ||
    req.headers["content-type"] !== "application/json" ||
    Number(req.headers["content-length"]) > 16000
  )
    return end(403);
  try {
    const b = req.body;
    if (!valid(b)) return end(400);
    const key = createHmac("sha256", REDIS_TOKEN)
      .update(req.headers["x-vercel-forwarded-for"] || req.socket.remoteAddress)
      .digest("hex");
    const post = (url, token, body) =>
      fetch(url, {
        method: "POST",
        signal: AbortSignal.timeout(6000),
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
    const limit = await post(REDIS_URL, REDIS_TOKEN, [
      "SET",
      "form:" + key,
      "1",
      "NX",
      "EX",
      120,
    ]);
    if (!limit.ok || (await limit.json()).result !== "OK") return end(429);
    const r = await post("https://api.resend.com/emails", RESEND_KEY, {
      from: MAIL_FROM,
      to: MAIL_TO,
      reply_to: b.email,
      subject: b.business ? "Zapytanie firmy" : "Zapytanie o zajęcia",
      text: JSON.stringify(b, null, 2),
    });
    return end(r.ok && (await r.json()).id ? 202 : 502);
  } catch {
    return end(503);
  }
}
