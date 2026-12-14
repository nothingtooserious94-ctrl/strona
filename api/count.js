import { events, safeTags } from "../src/metrics.js";
export default async function handler(req, res) {
  const { COUNTS_ORIGIN, REDIS_URL, REDIS_TOKEN } = process.env;
  if (!COUNTS_ORIGIN || !REDIS_URL || !REDIS_TOKEN)
    return res.status(404).end();
  if (
    req.method !== "POST" ||
    req.headers.origin !== COUNTS_ORIGIN ||
    req.headers["content-type"] !== "application/json" ||
    !events.includes(req.body?.event)
  )
    return res.status(400).end();
  const key = [
    new Date().toISOString().slice(0, 7),
    req.body.event,
    new URLSearchParams(safeTags(req.body)),
  ].join(":");
  const r = await fetch(REDIS_URL, {
    method: "POST",
    headers: { Authorization: "Bearer " + REDIS_TOKEN },
    body: JSON.stringify(["INCR", key]),
  });
  return res.status(r.ok ? 204 : 503).end();
}
