import { useId, useState } from "react";

export function ConsentVideo({ videoId = "nEQekcQjJsI", title = "Poznaj mnie i mój styl pracy", poster = "/marcin-nEQekcQjJsI.jpg" }) {
  const info = useId();
  const [allowed, setAllowed] = useState(false);
  return (
    <div className="video-consent">
      {allowed ? (
              <div className="relative aspect-video overflow-hidden rounded-xl">
                <iframe
                  loading="eager"
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`}
                  title={title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
      ) : (
        <button type="button" className="film-play" aria-label={`Odtwórz film z YouTube: ${title}`} aria-describedby={info} onClick={() => setAllowed(true)}>
          {poster && <img src={poster} alt="" width="1280" height="720" />}
          <svg aria-hidden="true" viewBox="0 0 32 32"><path fill="white" d="M10 5 27 16 10 27Z" /></svg>
        </button>
      )}
      {allowed ? (
        <button type="button" className="film-close" onClick={() => setAllowed(false)}>
          Wycofaj zgodę i zamknij odtwarzacz
        </button>
      ) : (
        <p id={info}>Klikając „Odtwórz”, zgadzasz się na załadowanie YouTube. Google otrzyma Twój adres IP i może używać plików cookie. <a href="/polityka-prywatnosci">Polityka prywatności</a></p>
      )}
    </div>
  );
}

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
              <ConsentVideo />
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
