import { useState, useRef } from "react";
export default function Inquiry({ business, track }) {
  const [state, set] = useState(""),
    started = useRef(false);
  const fields = {
    name: business ? "Imię i nazwisko" : "Imię",
    email: "Adres e-mail (wymagany)",
    ...(business
      ? {
          company: "Nazwa firmy",
          count: "Orientacyjna liczba uczestników",
          goal: "Potrzeby szkoleniowe",
        }
      : { mode: "Preferowana forma zajęć", goal: "Cel nauki" }),
    message: "Dodatkowa wiadomość",
  };
  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    set("Wysyłanie…");
    try {
      const r = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form)),
          business,
        }),
      });
      if (!r.ok || !(await r.json()).accepted) throw Error();
      set("Operator poczty przyjął wiadomość do wysłania.");
      form.reset();
      track("form_accepted");
      started.current = false;
    } catch {
      set(
        "Nie udało się potwierdzić wysyłki. Skontaktuj się ze mną e-mailem lub telefonicznie.",
      );
    }
  }
  return (
    <form
      onSubmit={send}
      onInput={() => {
        if (!started.current) {
          started.current = true;
          track("form_start");
        }
      }}
    >
      <input hidden name="website" autoComplete="off" />
      {Object.entries(fields).map(([name, label]) => (
        <label key={name} className="block my-3">
          {label}
          {["goal", "message"].includes(name) ? (
            <textarea
              className="block w-full border p-2"
              name={name}
              maxLength={1500}
            />
          ) : (
            <input
              className="block w-full border p-2"
              name={name}
              required={name === "email"}
              maxLength={150}
              type={
                name === "email"
                  ? "email"
                  : name === "count"
                    ? "number"
                    : "text"
              }
              min="1"
            />
          )}
        </label>
      ))}
      <button className="cta" disabled={state === "Wysyłanie…"}>
        Wyślij zapytanie
      </button>
      <p role="status">{state}</p>
    </form>
  );
}
