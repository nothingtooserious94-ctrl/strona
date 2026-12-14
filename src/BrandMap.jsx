import {
  ArrowRight,
  Briefcase,
  Users,
  BookOpen,
  GraduationCap,
  Check,
  MessageCircle,
} from "lucide-react";
import { site, routes } from "./site";
export default function BrandMap({ articles }) {
  const entries = [
    [
      Briefcase,
      "Angielski dla firm",
      "Od spotkań zespołu po negocjacje z dostawcami.",
      routes.firm,
    ],
    [
      Users,
      "Angielski dla dorosłych",
      "Porównaj lekcje indywidualne i grupy 2–3 osób.",
      "#dorosli",
    ],
    [
      GraduationCap,
      "Poznaj mój sposób pracy",
      "Obejrzyj film i poznaj sześć filarów nauczania.",
      routes.method,
    ],
    [
      BookOpen,
      "Baza wiedzy",
      articles
        ? "Sięgnij po artykuły o praktycznym angielskim."
        : "Sprawdź, jak ćwiczyć mówienie i utrwalać zwroty.",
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
        <h2 id="map-title">{site.name}</h2>
        <p lang="en">English for Life. English for Business.</p>
        <div className="mapgrid">
          {entries.map(([Icon, title, description, href], i) => (
            <a href={href} key={title}>
              <span className="symbol">
                <Icon
                  className="mapicon"
                  aria-hidden="true"
                  strokeWidth={1.6}
                />
              </span>
              <div>
                <h3>{title}</h3>
                <p className="sr-only">{description}</p>
                <ul>
                  {topics[i].map((t) => (
                    <li key={t}>
                      <Check aria-hidden="true" />
                      {t}
                    </li>
                  ))}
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
      </div>
    </section>
  );
}
