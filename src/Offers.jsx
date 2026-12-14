import { labels, routes } from "./site";

export function FAQ({ items, id, title = "Najczęstsze pytania" }) {
  return (
    <section className="faq" id={id}>
      <div className="wrap split">
        <h2>{title}</h2>
        <div>
          {items.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Intro({ tag, title, children, action }) {
  return (
    <section className="intro">
      <div className="wrap">
        <a className="tag" href="/">
          Marcin Kierzkowski
        </a>{" "}
        / {tag}
        <h1>{title}</h1>
        <p>{children}</p>
        {action}
      </div>
    </section>
  );
}
export function Evidence() {
  return (
    <aside className="proof">
      <div className="wrap">
        <a className="link" href={routes.method}>
          Jak prowadzę zajęcia →
        </a>
        <a className="link" href={routes.method+"#metoda"}>
          Obejrzyj film prezentacyjny →
        </a>
      </div>
    </aside>
  );
}

const skills = [
  [
    "Spotkania w międzynarodowym zespole",
    "Pracownik zabiera głos, dopytuje o ryzyko i podsumowuje, kto odpowiada za kolejne kroki. Ćwiczy także uprzejme wyrażanie odmiennego zdania.",
  ],
  [
    "Prezentacje i pytania",
    "Jak wyjaśnić zmianę wyniku, gdy odbiorca nie zna szczegółów projektu? Uczestnik wybiera najważniejsze liczby i odpowiada na pytania bez czytania slajdów.",
  ],
  [
    "Negocjacje z klientami i dostawcami",
    "Rozmówcy ustalają priorytety, porównują warianty i negocjują termin. Uczestnik ćwiczy, jak odmówić i jednocześnie zaproponować rozwiązanie.",
  ],
  [
    "Telefon i korespondencja biznesowa",
    "Rozmowa telefoniczna o brakującym zamówieniu kończy się krótkim e-mailem. Pracownik potwierdza szczegóły, termin i oczekiwaną odpowiedź.",
  ],
  [
    "Angielski w produkcji i technice",
    "Przekazanie zmiany, opis usterki lub wyjaśnienie rozbieżności w specyfikacji pozwala użyć słownictwa branżowego w konkretnym zadaniu.",
  ],
  [
    "Relacje i samodzielność językowa",
    "Przed spotkaniem uczestnicy nawiązują kontakt i prowadzą krótką rozmowę. Gdy zabraknie słowa, ćwiczą parafrazę i sprawdzanie, czy dobrze się zrozumieli.",
  ],
];
export const process = [
  [
    "Rozmowa i analiza potrzeb",
    "W jakich sytuacjach zespół potrzebuje angielskiego i co dziś utrudnia rozmowę?",
  ],
  [
    "Określenie poziomu językowego uczestników",
    "Co pracownicy potrafią już zrobić po angielsku, a w czym potrzebują wsparcia?",
  ],
  [
    "Dopasowanie programu szkolenia",
    "Które zadania, role i słownictwo wymagają najwięcej uwagi?",
  ],
  [
    "Realizacja zajęć",
    "Jak przełożyć wybrane sytuacje na rozmowy i zadania podczas zajęć?",
  ],
  [
    "Informacja zwrotna i monitorowanie postępów",
    "Po czym poznamy, że uczestnik samodzielniej radzi sobie z danym zadaniem?",
  ],
];
export const businessFAQ = [
  [
    "Czy program można dopasować do branży?",
    "Tak. Dobieram język do obowiązków pracowników. Inne zwroty przydadzą się podczas omawiania reklamacji, a inne przy przekazywaniu zmiany.",
  ],
  [
    "Co jeśli pracownicy mają różne poziomy?",
    "W zapytaniu opisz, kto samodzielnie prowadzi rozmowy, a kto potrzebuje wsparcia. Podaj znane poziomy, jeśli nimi dysponujesz.",
  ],
  [
    "Jak zaplanować podział na grupy?",
    "Warto uwzględnić poziom i wspólne zadania zawodowe. Napisz, ile osób ma uczestniczyć i które działy ze sobą współpracują.",
  ],
  [
    "W jakiej formie mogą odbywać się zajęcia?",
    "Wskaż preferowaną formę i lokalizację zespołu. Zapytaj o możliwość realizacji w tym wariancie.",
  ],
  [
    "Jak ustalić harmonogram?",
    "Podaj preferowane dni, godziny i ewentualne ograniczenia związane z pracą zmianową. Dostępność wymaga potwierdzenia.",
  ],
  [
    "Z jakich materiałów korzystają uczestnicy?",
    "Punktem wyjścia są sytuacje zawodowe, naturalne zwroty i zadania dopasowane do obowiązków. Do opisu potrzeb wystarczą anonimowe przykłady.",
  ],
  [
    "Jak można monitorować postępy?",
    "Przykładowym kryterium jest samodzielne poprowadzenie spotkania i podsumowanie ustaleń. Jeśli potrzebujesz określonej formy raportowania, uwzględnij to w zapytaniu.",
  ],
  [
    "Jak poprosić o indywidualną ofertę?",
    "Napisz, dla kogo planujesz szkolenie, ile osób rozważasz i z jaką sytuacją mają sobie lepiej radzić. Dodaj preferowany termin i formę, jeśli już je znasz.",
  ],
];
export function Business({ ask }) {
  const button = (
    <button className="cta" onClick={() => ask(labels.firm)}>
      {labels.firm}
    </button>
  );
  return (
    <>
      <Intro
        tag="Dla firm"
        title="Kursy języka angielskiego dla firm"
        action={button}
      >
        Planujesz rozwój pracowników? Zacznijmy od rozmów, które muszą prowadzić
        bez wsparcia przełożonego. Program Business English dopasowuję do ról w
        zespole, branży i kontaktów z zagranicą.
      </Intro>
      <section>
        <div className="wrap">
          <h2>Jakie zadania może ćwiczyć zespół?</h2>
          <div className="skills">
            {skills.map(([h, p]) => (
              <article key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="tint">
        <div className="wrap split">
          <h2>Co może zyskać firma?</h2>
          <div>
            <p>
              Ćwiczenie rozmów potrzebnych na konkretnym stanowisku może pomóc
              pracownikom pewniej zabierać głos na spotkaniach i samodzielnie
              wyjaśniać nieporozumienia.
            </p>
            <p>
              Lepsze przygotowanie do codziennych zadań, takich jak
              potwierdzenie zakresu prac i terminów, może usprawnić współpracę
              międzynarodową. Postępy zależą m.in. od punktu wyjścia,
              regularności i okazji do używania języka.
            </p>
          </div>
        </div>
      </section>
      <Evidence />
      <section>
        <div className="wrap split">
          <div>
            <h2>Jak wygląda współpraca?</h2>
            <p>
              Proponowany przebieg do omówienia. Konkretne etapy i zakres
              ustalamy przed rozpoczęciem szkolenia.
            </p>
          </div>
          <ol className="steps">
            {process.map(([h, p], i) => (
              <li key={h}>
                <b>0{i + 1}</b>
                <div>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <FAQ items={businessFAQ} />
    </>
  );
}
export const adultFAQ = [
  [
    "Czy mogę ćwiczyć mówienie, jeśli długo szukam słów?",
    "Tak. Zaczynamy od krótkich odpowiedzi na znany temat. Potem zmieniam jeden szczegół, żeby można było użyć znanego zwrotu w nowej sytuacji.",
  ],
  [
    "Czy pracujemy też nad gramatyką?",
    "Tak. Jeżeli opowiadasz o zmianie planów, przyglądamy się konstrukcjom, które pomagają odróżnić pierwotny zamiar od aktualnej decyzji. Następnie wracasz do rozmowy.",
  ],
  [
    "Co mogę zrobić po lekcji?",
    "Wybierz z notatek dwa zwroty, nagraj własną odpowiedź i powtórz ją kolejnego dnia bez zaglądania do tekstu.",
  ],
  [
    "Czy mogę połączyć angielski do pracy i podróży?",
    "Tak. Dopytywanie o szczegóły przydaje się podczas spotkania i przy zmianie rezerwacji. Ćwiczymy, jak dopasować ton i słowa do rozmówcy.",
  ],
  [
    "Co napisać w pierwszej wiadomości?",
    "Opisz jedną sytuację, w której zabrakło Ci słów. Napisz, czy interesuje Cię nauka indywidualna, czy grupa. Jeśli jeszcze nie wiesz, opisz swój cel.",
  ],
];
export function Adults({ ask, grouped }) {
  const key = grouped ? "group" : "person";
  const situations = grouped
    ? [
        [
          "Brakuje mi pewności siebie",
          "Rozmowę zaczynasz od krótkiej reakcji na pomysł drugiej osoby. Potem dopytujesz o powód i proponujesz własny wariant. Każdy ma zadanie w rozmowie.",
        ],
        [
          "Nie wiem, jak zareagować bez przygotowania",
          "Podczas planowania wyjazdu jedna osoba zmienia termin. Pozostali dopytują o ograniczenia. Zamiana ról pozwala wypróbować naturalne zwroty w obu kierunkach.",
        ],
        [
          "Potrzebuję angielskiego w pracy",
          "Uzgadniacie priorytety na spotkaniu. Jedna osoba przedstawia propozycję, druga zgłasza zastrzeżenia. Wracamy do trudnych momentów i szukamy precyzyjniejszej odpowiedzi.",
        ],
      ]
    : [
        [
          "Rozumiem, ale trudno mi mówić",
          "Zaczynamy od rozmowy, którą chcesz przeprowadzić. Jeśli czeka Cię telefon do klienta, ćwiczysz otwarcie rozmowy, reakcję na pytanie i potwierdzenie ustaleń.",
        ],
        [
          "Znam reguły, ale w rozmowie o nich zapominam",
          "Wybieramy jedno zdanie, które sprawiło trudność. Po krótkim wyjaśnieniu wracasz do tematu i używasz tej samej konstrukcji, mówiąc o własnych doświadczeniach.",
        ],
        [
          "Tłumaczę każde zdanie z polskiego",
          "Zamiast układać całą wypowiedź, zaczynasz od gotowego zwrotu. Podczas zmiany rezerwacji ćwiczysz kilka sposobów wyrażenia tej samej prośby.",
        ],
      ];
  return (
    <>
      <Intro
        tag={grouped ? "Małe grupy" : "Indywidualnie"}
        title={
          grouped
            ? "Angielski w małych grupach"
            : "Indywidualne lekcje angielskiego"
        }
        action={
          <button className="cta" onClick={() => ask(labels[key])}>
            {labels[key]}
          </button>
        }
      >
        {grouped
          ? "W grupie 2–3 dorosłych osób o zbliżonym poziomie ćwiczysz reagowanie na różne sposoby mówienia. Słuchasz, zabierasz głos i wspólnie szukacie rozwiązania."
          : "Gdy rozmówca czeka na odpowiedź, znajomość słówek czasem nie wystarcza. Na zajęciach 1:1 pracujemy w Twoim tempie nad sytuacjami, w których chcesz poczuć się pewniej."}
      </Intro>
      <section>
        <div className="wrap">
          <h2>
            {grouped ? "Co daje rozmowa w grupie?" : "Co utrudnia Ci rozmowę?"}
          </h2>
          <div className="pillars">
            {situations.map(([h, p]) => (
              <article key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
          <p className="note">
            {grouped
              ? "Materiały dobieram do wspólnych celów i potrzeb poszczególnych osób."
              : "Materiały dobieram do Twoich zainteresowań, pracy i planów."}{" "}
            Po rozmowie otrzymujesz informację zwrotną i notatki. Powtarzanie
            naturalnych zwrotów w nowych sytuacjach pomaga stopniowo rozwijać
            płynność i samodzielność.
          </p>
        </div>
      </section>
      <section className="tint">
        <div className="wrap">
          <h2>Jaka forma pasuje do Ciebie?</h2>
          <div className="pair">
            <div>
              <h3>Indywidualnie</h3>
              <p>
                Jeśli masz konkretną rozmowę do przećwiczenia lub lubisz wracać
                do trudnych fragmentów we własnym tempie, rozważ 1:1. Rozmawiasz
                bezpośrednio ze mną.
              </p>
            </div>
            <div>
              <h3>W grupie 2–3 osób</h3>
              <p>
                Jeśli pomaga Ci wymiana opinii i chcesz reagować na różne
                pytania, rozważ grupę. Tempo i tematy dopasowujemy do wspólnych
                potrzeb.
              </p>
            </div>
          </div>
          <a className="link" href={grouped ? routes.person : routes.group}>
            {grouped ? "Zobacz zajęcia indywidualne" : "Zobacz zajęcia grupowe"}{" "}
            →
          </a>
        </div>
      </section>
      <Evidence />
      <FAQ
        items={[
          grouped
            ? [
                "Jak dobierane są grupy?",
                "W grupie spotykają się 2–3 osoby o zbliżonym poziomie językowym. W zapytaniu opisz, w jakich sytuacjach swobodnie mówisz i co jeszcze sprawia Ci trudność.",
              ]
            : [
                "Czy możemy przygotować się do konkretnego spotkania?",
                "Tak. Opisz cel i rolę rozmówcy bez poufnych danych. Na tej podstawie dobiorę pytania i słownictwo do ćwiczeń.",
              ],
          ...adultFAQ,
        ]}
      />
    </>
  );
}
