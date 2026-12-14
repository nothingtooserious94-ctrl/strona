import {
  ArrowRight,
  Briefcase,
  Users,
  BookOpen,
  Mic,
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
      Mic,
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
  return (
    <section className="brandmap" aria-labelledby="map-title">
      <div className="wrap">
        <h2 id="map-title">{site.name}</h2>
        <p lang="en">English for Life. English for Business.</p>
        <div className="mapgrid">
          {entries.map(([Icon, title, description, href]) => (
            <a href={href} key={title}>
              <Icon className="mapicon" aria-hidden="true" strokeWidth={1.6} />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <ArrowRight aria-hidden="true" size={20} />
            </a>
          ))}
        </div>
        <div className="baseband">
          <a href="#jakosc">Oceny zajęć</a>
          <a href="#kontakt">
            Porozmawiajmy o Twoich potrzebach{" "}
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
