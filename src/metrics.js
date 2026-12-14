export const events = [
  "whatsapp",
  "phone",
  "email",
  "cta_b2b",
  "cta_b2c",
  "form_start",
  "form_accepted",
  "pdf_download",
  "social_click",
];
export const campaigns = {
  utm_source: ["google", "instagram", "linkedin", "tiktok", "youtube"],
  utm_medium: ["cpc", "social", "email", "organic"],
  utm_campaign: ["business", "individual", "groups"],
};
export function safeTags(query) {
  const tags = new URLSearchParams(query);
  return Object.fromEntries(
    Object.entries(campaigns)
      .filter(([k, v]) => v.includes(tags.get(k)))
      .map(([k]) => [k, tags.get(k)]),
  );
}
export function track(event) {
  if (
    import.meta.env.VITE_COUNTS !== "true" ||
    sessionStorage.getItem("measurement") !== "yes" ||
    !events.includes(event)
  )
    return;
  fetch("/api/count", {
    method: "POST",
    keepalive: true,
    referrerPolicy: "no-referrer",
    credentials: "omit",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      event,
      ...JSON.parse(sessionStorage.getItem("tags") || "{}"),
    }),
  }).catch(() => {});
}
