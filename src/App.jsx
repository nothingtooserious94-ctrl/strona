import { Company, Privacy } from "./Legal";
import LearningPath from "./LearningPath";
import Consent from "./Consent";
import { track } from "./metrics";
import Inquiry from "./Inquiry";
import { optional } from "./site";
import { Method } from "./Method";
import { Library, Reviews, Blog } from "./Library";
import { Business, Adults } from "./Offers";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Mail, X, Menu, Copy } from "lucide-react";
import { site, labels, routes } from "./site";
import Home from "./Home";
const nav = {
  [routes.firm]: "Dla firm",
  [routes.person]: "Indywidualnie",
  [routes.group]: "Małe grupy",
  [routes.method]: "Jak uczę",
  [routes.contact]: "Kontakt",
};
const { firm, person, group } = labels;
export default function App({
  data = { materials: [], reviews: [] },
  path = location.pathname.replace(/\/$/, "") || "/",
}) {
  const [menu, toggle] = useState(false),
    [topic, setTopic] = useState(person),
    [status, setStatus] = useState("");
  const dialog = useRef();
  function ask(subject) {
    setStatus("");
    setTopic(subject);
    if (subject !== "Telefon") track(subject === firm ? "cta_b2b" : "cta_b2c");
    dialog.current.showModal();
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.phone);
      setStatus("Numer skopiowany");
    } catch {
      setStatus("Skopiuj numer ręcznie: " + site.phone);
    }
  }
  const subject =
    topic === firm
      ? "Szkolenia dla firm"
      : topic === group
        ? "Zajęcia grupowe"
        : "Zajęcia indywidualne";
  const Heading = path === routes.contact ? "h1" : "h2";
  const choices =
    path === routes.firm
      ? [firm]
      : path === routes.person
        ? [person]
        : path === routes.group
          ? [group]
          : [firm, person, group];
  return (
    <>
      <a className="skip" href="#tresc">
        Przejdź do treści
      </a>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            toggle(false);
            e.currentTarget.querySelector("button").focus();
          }
        }}
      >
        <div className="wrap">
          <a href="/" className="brand" onClick={() => toggle(false)}>
            {site.name}
            <small>Lektor języka angielskiego</small>
          </a>
          <button
            className="mobile"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <nav aria-label="Główna" className={menu ? "open" : ""}>
            {Object.entries(nav).map(([id, label]) => (
              <a
                key={id}
                href={id}
                aria-current={path === id ? "page" : undefined}
                onClick={() => toggle(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main id="tresc" tabIndex={-1}>
        {path === "/polityka-prywatnosci" ? (
          <Privacy />
        ) : (path === "/blog" || data.post) && data.articles?.length ? (
          <Blog data={data} path={path} ask={ask} />
        ) : path === routes.contact ? null : path === routes.method ? (
          <>
            <section className="intro">
              <div className="wrap">
                <h1>Jak uczę angielskiego</h1>
                <p>
                  Na lekcji interesuje mnie zwłaszcza ten moment, kiedy wiesz,
                  co chcesz powiedzieć, ale trudno Ci znaleźć słowa. Zobacz, jak
                  nad tym pracujemy.
                </p>
              </div>
            </section>
            <Method />
            <LearningPath />
          </>
        ) : path === "/materialy" && data.materials.length ? (
          <Library materials={data.materials} />
        ) : path === routes.firm ? (
          <Business ask={ask} />
        ) : [routes.person, routes.group].includes(path) ? (
          <Adults ask={ask} grouped={path === routes.group} />
        ) : path === "/" ? (
          <Home
            materials={data.materials}
            articles={Boolean(data.articles?.length)}
            ask={ask}
          />
        ) : (
          <section className="wrap">
            <h1>Nie znaleziono strony</h1>
            <a href="/">Wróć na stronę główną</a>
          </section>
        )}
        <Reviews items={data.reviews} />
        <section id="kontakt">
          <div className="wrap">
            <Heading>
              {path === routes.firm
                ? "Porozmawiajmy o potrzebach Twojego zespołu"
                : "Porozmawiajmy o współpracy"}
            </Heading>
            <p>
              Niezależnie od tego, czy szukasz szkolenia językowego dla swojego
              zespołu, czy chcesz rozwijać własne umiejętności językowe –
              porozmawiajmy o Twoich potrzebach.
            </p>
            <div className="actions">
              {choices.map((name) => (
                <Button
                  key={name}
                  className={name === choices[0] ? "cta" : "cta alt"}
                  onClick={() => ask(name)}
                >
                  {name}
                </Button>
              ))}
            </div>
            <div className="actions">
              <a
                href={"tel:+48" + site.phone}
                onClick={(e) => {
                  if (window.innerWidth > 768) {
                    e.preventDefault();
                    ask("Telefon");
                  }
                }}
              >
                <Phone />
                {site.phone.match(/.{3}/g).join(" ")}
              </a>
              <a href={"mailto:" + site.email}>
                <Mail />
                {site.email}
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        {import.meta.env.VITE_COUNTS === "true" && <Consent />}
        {data.articles?.length > 0 && (
          <a className="link" href="/blog">
            Baza wiedzy
          </a>
        )}{" "}
        {data.materials.length > 0 && (
          <a className="link" href="/materialy">
            Materiały
          </a>
        )}{" "}
        Marcin Kierzkowski
        <div className="legal-info">
          <p>Usługi świadczy, umowy zawiera i faktury wystawia</p>
          <Company />
          <a className="link" href="/polityka-prywatnosci">
            Polityka prywatności
          </a>
        </div>
      </footer>
      <dialog
        ref={dialog}
        aria-labelledby="topic"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="p-7">
          <button
            aria-label="Zamknij"
            className="float-right"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
          <h2 id="topic">
            {topic === "Telefon"
              ? site.phone.match(/.{3}/g).join(" ")
              : subject}
          </h2>
          {topic !== "Telefon" && (
            <>
              <a
                className="cta"
                target="_blank"
                rel="noopener noreferrer"
                href={
                  "https://wa.me/48" +
                  site.phone +
                  "?text=" +
                  encodeURIComponent(
                    "Dzień dobry, interesują mnie " +
                      subject.toLowerCase() +
                      ". Czy mogę prosić o szczegóły?",
                  )
                }
              >
                <MessageCircle />
                WhatsApp
              </a>
              <a
                className="cta alt"
                href={
                  "mailto:" +
                  site.email +
                  "?subject=" +
                  encodeURIComponent(subject)
                }
              >
                <Mail />
                E-mail
              </a>
            </>
          )}
          <a className="cta alt" href={"tel:+48" + site.phone}>
            <Phone />
            {site.phone.match(/.{3}/g).join(" ")}
          </a>
          <button className="cta alt" onClick={copy}>
            <Copy />
            Kopiuj numer
          </button>
          <p role="status">{status}</p>
          {optional.calendar?.startsWith("https://") && (
            <a href={optional.calendar}>Umów konsultację</a>
          )}
          {optional.forms && topic !== "Telefon" && (
            <Inquiry key={topic} business={topic === firm} track={track} />
          )}
        </div>
      </dialog>
    </>
  );
}
