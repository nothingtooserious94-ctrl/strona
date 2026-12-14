import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Phone,
  MessageCircle,
  Mail,
  X,
  Check,
  ArrowRight,
  Menu,
  Copy,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const nav = {
  firmy: "Dla firm",
  filary: "Podejście",
  metoda: "Jak uczę",
  zajecia: "Zajęcia",
  jakosc: "Jakość",
  kontakt: "Kontakt",
};
const areas = [
  "Swobodna komunikacja w międzynarodowym środowisku pracy.",
  "Aktywny udział w spotkaniach biznesowych.",
  "Prowadzenie rozmów z klientami i dostawcami.",
  "Prezentowanie pomysłów, wyników i planów.",
  "Wyrażanie opinii, argumentowanie i negocjowanie.",
  "Słownictwo branżowe i komunikacja specjalistyczna.",
  "Budowanie relacji zawodowych i small talk.",
];
const pillars = [
  [
    "Komunikacja na pierwszym miejscu",
    "Rozmowa stanowi fundament zajęć, a gramatyka wspiera komunikację, zamiast ją zastępować.",
  ],
  [
    "Język dopasowany do pracy",
    "Materiały i sytuacje komunikacyjne dostosowane do branży oraz obowiązków zawodowych.",
  ],
  [
    "Informacja zwrotna",
    "Indywidualne wskazówki, korekta błędów i notatki umożliwiające utrwalanie materiału po zajęciach.",
  ],
  [
    "Rozwijanie samodzielności",
    "Budowanie umiejętności spontanicznego formułowania wypowiedzi bez ciągłego tłumaczenia z języka polskiego.",
  ],
  [
    "Praktyczne materiały",
    "Autentyczne sytuacje, naturalne słownictwo i zadania odzwierciedlające rzeczywiste potrzeby językowe.",
  ],
  [
    "Nauka ukierunkowana na cel",
    "Rozwijanie konkretnych kompetencji, a nie jedynie realizowanie kolejnych rozdziałów podręcznika.",
  ],
];
const ratings = [
  "Praktyczne wykorzystanie języka",
  "Aktywna komunikacja i czas wypowiedzi kursanta",
  "Prowadzenie angażujących zajęć",
  "Dostosowanie zajęć do umiejętności kursanta",
  "Jasność wyjaśniania zagadnień językowych",
  "Informacja zwrotna dotycząca postępów",
];
const firm = "Zapytaj o szkolenia dla firm",
  group = "Zapytaj o zajęcia grupowe",
  person = "Zapytaj o zajęcia indywidualne";
function Presentation() {
  const [playing, play] = useState(false);
  const [poster, showPoster] = useState(true);
  return playing ? (
    <iframe
      className="absolute inset-0 w-full h-full"
      src="https://www.youtube.com/embed/nEQekcQjJsI?autoplay=1&rel=0&modestbranding=1"
      title="Poznaj mnie i mój styl pracy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  ) : (
    <button
      className="absolute inset-0 w-full bg-sky-50 flex items-center justify-center"
      aria-label="Odtwórz film prezentacyjny"
      onClick={() => play(true)}
    >
      {poster && (
        <img
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          alt=""
          src="https://i.ytimg.com/vi/nEQekcQjJsI/hqdefault.jpg"
          onError={() => showPoster(false)}
        />
      )}
      <span
        className="relative bg-blue-700 text-white rounded-xl px-6 py-3"
        aria-hidden="true"
      >
        ▶{!poster && " Odtwórz film"}
      </span>
    </button>
  );
}
export default function App() {
  const [menu, toggle] = useState(false),
    [topic, setTopic] = useState(person),
    [status, setStatus] = useState("");
  const dialog = useRef(),
    reduced = useReducedMotion();
  function ask(subject) {
    setStatus("");
    setTopic(subject);
    dialog.current.showModal();
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText("737671073");
      setStatus("Numer skopiowany");
    } catch {
      setStatus("Skopiuj numer ręcznie: 737 671 073");
    }
  }
  const subject =
    topic === firm
      ? "Szkolenia dla firm"
      : topic === group
        ? "Zajęcia grupowe"
        : "Zajęcia indywidualne";
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <div className="wrap">
          <a href="#start" className="brand" onClick={() => toggle(false)}>
            Marcin Kierzkowski
          </a>
          <button
            className="mobile"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <nav className={menu ? "open" : ""}>
            {Object.entries(nav).map(([id, label]) => (
              <a key={id} href={"#" + id} onClick={() => toggle(false)}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main>
        <section id="start">
          <div className="wrap">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p lang="en" className="tag">
                English for Life. English for Business.
              </p>
              <h1>
                Ucz się języka, którego <span>naprawdę potrzebujesz.</span>
              </h1>
              <p className="lead">
                Angielski, który przekłada się na realną komunikację.
              </p>
              <p>
                Kursy języka angielskiego dla firm i klientów indywidualnych.
                Rozwijaj swobodę wypowiedzi, pewność siebie i umiejętność
                skutecznego porozumiewania się w środowisku zawodowym oraz w
                codziennym życiu.
              </p>
              <div className="actions">
                <a className="cta" href="#firmy">
                  Oferta dla firm <ArrowRight />
                </a>
                <a className="cta alt" href="#zajecia">
                  Zajęcia indywidualne
                </a>
              </div>
            </motion.div>
            <img alt="" src="/london.svg" width="520" height="460" />
          </div>
        </section>
        <section id="firmy">
          <div className="wrap">
            <h2>Kursy języka angielskiego dla firm</h2>
            <div className="pair">
              <div>
                <h3>Skuteczna komunikacja w środowisku zawodowym</h3>
                <p>
                  Znajomość języka angielskiego to nie tylko znajomość
                  słownictwa i zasad gramatycznych. To przede wszystkim
                  umiejętność wykorzystania języka w rzeczywistych sytuacjach –
                  podczas spotkań, negocjacji, rozmów z klientami czy codziennej
                  współpracy z międzynarodowym zespołem.
                </p>
                <p>
                  Prowadzę szkolenia językowe dla firm, koncentrując się na
                  rozwijaniu praktycznych kompetencji komunikacyjnych
                  pracowników. Program zajęć dostosowuję do specyfiki branży,
                  obowiązków zawodowych oraz rzeczywistych potrzeb uczestników.
                </p>
              </div>
              <div>
                <h3>Obszary, nad którymi pracujemy:</h3>
                <ul>
                  {areas.map((a) => (
                    <li key={a}>
                      <Check />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="note">
              Celem szkolenia jest nie tylko poszerzanie wiedzy językowej, ale
              przede wszystkim rozwijanie umiejętności jej samodzielnego
              wykorzystania w praktyce.
            </p>
            <Button className="cta" onClick={() => ask(firm)}>
              {firm}
              <ArrowRight />
            </Button>
          </div>
        </section>
        <section id="filary">
          <div className="wrap">
            <h2>Co wyróżnia moje podejście?</h2>
            <div className="pillars">
              {pillars.map(([title, text], i) => (
                <motion.article
                  key={title}
                  initial={reduced ? false : { y: 12 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                >
                  <b>0{i + 1}</b>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
        <section id="metoda">
          <div className="wrap">
            <h2>Poznaj moje podejście do nauczania</h2>
            <div className="pair">
              <div>
                <p>
                  Wieloletnia praca z osobami dorosłymi oraz prowadzenie szkoleń
                  językowych dla firm pozwoliły mi dostrzec, że jednym z
                  największych wyzwań w nauce języka angielskiego nie jest brak
                  wiedzy, lecz trudność w jej wykorzystaniu podczas rzeczywistej
                  rozmowy.
                </p>
                <p>
                  Wielu kursantów zna zasady gramatyczne i posiada odpowiedni
                  zasób słownictwa, jednak nadal odczuwa niepewność, gdy musi
                  spontanicznie wyrazić swoją opinię, zareagować na pytanie czy
                  poprowadzić rozmowę w języku angielskim.
                </p>
                <p>
                  Dlatego w swojej pracy kładę szczególny nacisk na aktywną
                  komunikację, naturalne konstrukcje językowe oraz stopniowe
                  rozwijanie samodzielności językowej.
                </p>
                <p>
                  Każde zajęcia są okazją do wykorzystania języka w praktyce.
                  Tematy, materiały i ćwiczenia dobieram w oparciu o potrzeby
                  kursantów, ich zainteresowania oraz środowisko zawodowe.
                </p>
              </div>
              <div>
                <div className="relative aspect-video overflow-hidden rounded-xl">
                  <Presentation />
                </div>
                <a
                  className="video-link"
                  href="https://youtu.be/nEQekcQjJsI"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Obejrzyj film na YouTube ↗
                </a>
              </div>
            </div>
            <p className="note">
              Zależy mi na tym, aby zdobywana wiedza nie pozostawała wyłącznie w
              notatkach, lecz stawała się częścią aktywnej komunikacji.
            </p>
          </div>
        </section>
        <section id="zajecia">
          <div className="wrap">
            <h2>Zajęcia indywidualne i grupowe</h2>
            <div className="pair">
              <Card className="rounded-2xl shadow-none border-sky-200 h-full">
                <CardContent className="p-6 h-full flex flex-col">
                  <h3 className="text-xl font-bold mb-4">
                    Zajęcia indywidualne
                  </h3>
                  <ul className="space-y-3 text-gray-600 flex-1">
                    <li className="flex items-start gap-2">
                      <Check size={16} className="text-black mt-1 shrink-0" />{" "}
                      Nauka dopasowana do Twoich celów
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={16} className="text-black mt-1 shrink-0" />{" "}
                      Konwersacje i praktyczne scenariusze
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={16} className="text-black mt-1 shrink-0" />{" "}
                      Rozwijanie swobody wypowiedzi
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={16} className="text-black mt-1 shrink-0" />{" "}
                      Informacja zwrotna po każdej lekcji
                    </li>
                  </ul>
                  <Button onClick={() => ask(person)} className="mt-6 cta alt">
                    {person}
                  </Button>
                </CardContent>
              </Card>
              <Card className="rounded-2xl shadow-none border-sky-200 h-full">
                <CardContent className="p-6 h-full flex flex-col">
                  <h3 className="text-xl font-bold mb-4">
                    Zajęcia w małych grupach (2–3 osoby)
                  </h3>
                  <ul className="space-y-3 text-gray-600 flex-1">
                    <li className="flex items-start gap-2">
                      <Check size={16} className="text-black mt-1 shrink-0" />{" "}
                      Dobór uczestników o zbliżonym poziomie językowym
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={16} className="text-black mt-1 shrink-0" />{" "}
                      Dynamiczne konwersacje
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={16} className="text-black mt-1 shrink-0" />{" "}
                      Materiały dopasowane do potrzeb grupy
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={16} className="text-black mt-1 shrink-0" />{" "}
                      Nauka przez interakcję
                    </li>
                  </ul>
                  <Button onClick={() => ask(group)} className="mt-6 cta alt">
                    {group}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        <section id="jakosc">
          <div className="wrap">
            <h2>Jakość nauczania potwierdzona w praktyce</h2>
            <div className="metrics">
              <p>
                <strong>2140</strong>Lekcji w 2026 roku
              </p>
              <p>
                <strong>5,0/5,0</strong>Ogólna ocena zajęć
                <span aria-hidden="true" className="stars">
                  ★★★★★
                </span>
              </p>
            </div>
            {ratings.map((label, i) => (
              <div className="rating" key={label}>
                {label}
                <b>{i === 5 ? "4,9" : "5,0"}/5</b>
                <div>
                  <div style={{ width: i === 5 ? "98%" : "100%" }} />
                </div>
              </div>
            ))}
            <p className="text-sm mt-8">
              Dane na podstawie statystyk dydaktycznych oraz ocen jakości
              nauczania w ramach realizowanych lekcji i kursów językowych. Stan
              na 14 grudnia 2026 r.
            </p>
          </div>
        </section>
        <section id="kontakt">
          <div className="wrap">
            <h2>Porozmawiajmy o współpracy</h2>
            <p>
              Niezależnie od tego, czy szukasz szkolenia językowego dla swojego
              zespołu, czy chcesz rozwijać własne umiejętności językowe –
              porozmawiajmy o Twoich potrzebach.
            </p>
            <div className="actions">
              {[firm, person].map((name) => (
                <Button
                  key={name}
                  className={name === firm ? "cta" : "cta alt"}
                  onClick={() => ask(name)}
                >
                  {name}
                </Button>
              ))}
            </div>
            <div className="actions">
              <a
                href="tel:+48737671073"
                onClick={(e) => {
                  if (window.innerWidth > 768) {
                    e.preventDefault();
                    ask("Telefon");
                  }
                }}
              >
                <Phone />
                737 671 073
              </a>
              <a href="mailto:kiemar246@gmail.com">
                <Mail />
                kiemar246@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>Marcin Kierzkowski</footer>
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
          <h3 id="topic">{topic === "Telefon" ? "737 671 073" : subject}</h3>
          {topic !== "Telefon" && (
            <>
              <a
                className="cta"
                target="_blank"
                rel="noopener noreferrer"
                href={
                  "https://wa.me/48737671073?text=" +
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
                  "mailto:kiemar246@gmail.com?subject=" +
                  encodeURIComponent(subject)
                }
              >
                <Mail />
                E-mail
              </a>
            </>
          )}
          <a className="cta alt" href="tel:+48737671073">
            <Phone />
            737 671 073
          </a>
          <button className="cta alt" onClick={copy}>
            <Copy />
            Kopiuj numer
          </button>
          <p role="status">{status}</p>
        </div>
      </dialog>
    </>
  );
}
