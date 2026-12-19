import { ConsentVideo } from "./Method";
import { Examples } from "./Library";
import BrandMap from "./BrandMap";
import { FAQ, adultFAQ, businessFAQ } from "./Offers";
import { ArrowRight } from "lucide-react";
import { site, routes, labels } from "./site";
export default function Home({ ask, articles, materials }) {
  return (
    <>
      <section id="start">
        <div className="wrap">
          <div>
            <p lang="en" className="tag">
              English for Life. English for Business.
            </p>
            <h1>
              Ucz się języka, którego <span>naprawdę potrzebujesz.</span>
            </h1>
            <p className="lead">
              Angielski, który przekłada się na realną komunikację.
            </p>
            <div className="home-film" id="film">
              <ConsentVideo />
            </div>
            <p>
              Prowadzę szkolenia dla firm i uczę dorosłych indywidualnie oraz w
              małych grupach. Na zajęciach ćwiczymy rozmowy, które czekają Cię w
              pracy i poza nią.
            </p>
            <div className="actions">
              <a className="cta" href={routes.firm}>
                Angielski dla firm <ArrowRight />
              </a>
              <a className="cta alt" href="#dorosli">
                Zajęcia dla dorosłych
              </a>
            </div>
          </div>
          {site.portrait ? (
            <img src={site.portrait} alt={site.name} width="520" height="460" />
          ) : (
            <img
              src="/london.svg"
              alt=""
              width="520"
              height="460"
              fetchpriority="high"
            />
          )}
        </div>
      </section>
      <BrandMap articles={articles} />
      <section>
        <div className="wrap split">
          <div>
            <p className="tag">Szkolenia dla firm</p>
            <h2>O czym Twój zespół powinien swobodnie rozmawiać po angielsku?</h2>
            <a className="link" href={routes.firm}>
              Poznaj program i korzyści <ArrowRight />
            </a>
          </div>
          <div>
            <p>
              Gdy zmienia się termin dostawy, trzeba wyjaśnić przyczynę,
              zaproponować rozwiązanie i uzgodnić kolejne kroki. Każda z tych
              czynności wymaga trochę innego języka.
            </p>
            <p>
              Dobieram temat i słownictwo do obowiązków pracowników. Punktem
              wyjścia może być spotkanie projektowe, rozmowa z dostawcą lub
              prezentacja wyników.
            </p>
            <button className="cta" onClick={() => ask(labels.firm)}>
              {labels.firm}
            </button>
          </div>
        </div>
      </section>
      <section id="dorosli">
        <div className="wrap">
          <p className="tag">Angielski dla dorosłych</p>
          <h2>Jak chcesz ćwiczyć rozmowę?</h2>
          <div className="pair">
            {[
              [
                "person",
                "Zajęcia indywidualne",
                "Skup się na swoich sytuacjach, od rozmowy o pracę po zmianę rezerwacji w podróży.",
              ],
              [
                "group",
                "Małe grupy (2–3 osoby)",
                "Reaguj na różne głosy i punkty widzenia. Ćwicz dopytywanie, wyjaśnianie i spontaniczne odpowiedzi.",
              ],
            ].map(([key, title, desc]) => (
              <div key={key}>
                <h3>{title}</h3>
                <p>{desc}</p>
                <a className="link" href={routes[key]}>
                  {key === "person"
                    ? "Poznaj zajęcia 1:1"
                    : "Poznaj zajęcia grupowe"}{" "}
                  <ArrowRight />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section>
        <div className="wrap split">
          <div>
            <p className="tag">Jak uczę</p>
            <h2>Od rozumienia do mówienia</h2>
          </div>
          <div>
            <p>
              Można znać słowa i reguły, a mimo to szukać odpowiedzi w trakcie
              rozmowy. Dlatego na zajęciach wracamy do tych samych konstrukcji w
              różnych sytuacjach. Po rozmowie dostajesz wskazówki i notatki do
              powtórki.
            </p>
            <a href={routes.method} className="link">
              Poznaj sześć filarów i zobacz film <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <Examples materials={materials} />
      <FAQ
        id="wiedza"
        title="Najczęstsze pytania"
        items={[adultFAQ[0], adultFAQ[2], adultFAQ[3], businessFAQ[0]]}
      />
    </>
  );
}
