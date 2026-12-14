import stats from "./statistics.json";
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
export function Method() {
  return (
    <>
      <section id="filary">
        <div className="wrap">
          <h2>Co wyróżnia moje podejście?</h2>
          <div className="pillars">
            {pillars.map(([title, text], i) => (
              <article key={title}>
                <b>0{i + 1}</b>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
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
                <iframe
                  loading="lazy"
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/nEQekcQjJsI?rel=0&modestbranding=1"
                  title="Poznaj mnie i mój styl pracy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
          <p className="note">
            Zależy mi na tym, aby zdobywana wiedza nie pozostawała wyłącznie w
            notatkach, lecz stawała się częścią aktywnej komunikacji.
          </p>
        </div>
      </section>
    </>
  );
}
export function Quality() {
  return (
    <section id="jakosc">
      <div className="wrap">
        <h2>Jakość nauczania potwierdzona w praktyce</h2>
        <div className="metrics">
          <p>
            <strong>{stats.lessons}</strong>Lekcji w {stats.year} roku
          </p>
          <p>
            <strong>{stats.total}</strong>Ogólna ocena zajęć
            <span aria-hidden="true" className="stars">
              ★★★★★
            </span>
          </p>
        </div>
        {stats.ratings.map(([label, score]) => (
          <div className="rating" key={label}>
            {label}
            <b>{score}/5</b>
            <div>
              <div
                style={{ width: Number(score.replace(",", ".")) * 20 + "%" }}
              />
            </div>
          </div>
        ))}
        <p className="text-sm mt-8">
          {stats.source} Stan na {stats.date}
        </p>
      </div>
    </section>
  );
}
