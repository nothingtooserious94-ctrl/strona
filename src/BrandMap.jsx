import { ConsentVideo } from "./Method";
import {
  ArrowRight,
  Briefcase,
  BookOpen,
  Handshake, UserRound, UsersRound, MessagesSquare, NotebookPen, MessageSquareText, Repeat2, Globe2,
  MessageCircle,
} from "lucide-react";
import { routes } from "./site";
const icons = [
  [Briefcase, Handshake, BookOpen],
  [UserRound, UsersRound, MessagesSquare],
  [BookOpen, NotebookPen, MessageSquareText],
  [MessageCircle, Repeat2, Globe2],
];
export default function BrandMap({ articles }) {
  const entries = [
    [
      "office",
      "Angielski dla firm",
      "Od spotkań zespołu po negocjacje z dostawcami.",
      routes.firm,
    ],
    [
      "talk",
      "Angielski dla dorosłych",
      "Porównaj lekcje indywidualne i grupy 2–3 osób.",
      "#dorosli",
    ],
    [
      "marcin",
      "Poznaj mój sposób pracy",
      "Obejrzyj film i poznaj sześć filarów nauczania.",
      routes.method,
    ],
    [
      "faq",
      articles ? "Baza wiedzy" : "Najczęstsze pytania",
      articles
        ? "Sięgnij po artykuły o praktycznym angielskim."
        : "Odpowiedzi na pytania o rozmowę, powtórki i dopasowanie zajęć do pracy.",
      articles ? "/blog" : "#wiedza",
    ],
  ];
  const topics = [
    ["Business English", "Spotkania i negocjacje", "Słownictwo branżowe"],
    [
      "Zajęcia indywidualne",
      "Zajęcia w małych grupach",
      "Praktyczne konwersacje",
    ],
    ["Metodyka nauczania", "Praca z materiałami", "Informacja zwrotna"],
    articles
      ? ["Artykuły edukacyjne"]
      : [
          "Swoboda wypowiedzi",
          "Powtórki po lekcji",
          "Angielski w pracy i w podróży",
        ],
  ];
  return (
    <section className="brandmap" aria-labelledby="map-title">
      <div className="wrap">
        <h2 id="map-title">Angielski dopasowany do Twoich potrzeb</h2>
        <div className="mapgrid">
          {entries.map(([photo, title, description, href], i) => (
            <a href={href} key={title}>
              <span className="tile-photo">
                <img
                  src={"/photos/" + photo + ".webp"}
                  alt={photo === "marcin" ? "Marcin Kierzkowski podczas zajęć przy tablicy" : ""}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <ArrowRight className="tile-arrow" aria-hidden="true" size={19} />
              <div>
                <h3>{title}</h3>
                <p className="sr-only">{description}</p>
                <ul>
                  {topics[i].map((t,j) => {
                    const Topic = icons[i][j];
                    return (
                    <li key={t}>
                      <Topic aria-hidden="true" />
                      {t}
                    </li>
                  );})}
                </ul>
              </div>
            </a>
          ))}
        </div>
        <div className="baseband">
          <a href={routes.method + "#droga"}>
            Jak zacząć naukę? <ArrowRight aria-hidden="true" size={18} />
          </a>
          <a href={routes.method + "#metoda"}>Obejrzyj film prezentacyjny</a>
          <a className="cta" href="#kontakt">
            <MessageCircle aria-hidden="true" />
            Porozmawiajmy o Twoich potrzebach{" "}
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="home-film" id="film">
          <ConsentVideo />
        </div>
      </div>
    </section>
  );
}
