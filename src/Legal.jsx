import { site } from "./site";

export function Company() {
  return (
    <div className="company">
      <strong>Mój Agent sp. z o.o.</strong>
      <br />
      ul. Józefa Chełmońskiego 5, 86-105 Świecie
      <br />
      KRS: 0001255915 | NIP: 5592072331
      <br />
      Kapitał zakładowy: 5 000 zł
      <br />
      Sąd Rejonowy w Bydgoszczy, XIII Wydział Gospodarczy KRS
    </div>
  );
}

export function Privacy() {
  return (
    <section className="wrap reading privacy">
      <h1>Polityka prywatności</h1>
      <p>
        Marcin Kierzkowski prowadzi zajęcia i odpowiada na zapytania w imieniu i
        z upoważnienia spółki Mój Agent. Spółka świadczy usługi, zawiera umowy,
        wystawia faktury i jest administratorem danych osobowych od pierwszego
        kontaktu.
      </p>
      <Company />
      <h2>Kontakt w sprawie danych</h2>
      <p>
        W sprawach dotyczących ochrony danych możesz skontaktować się z Marcinem
        Kierzkowskim za pośrednictwem tego samego adresu i numeru, które służą
        do obsługi zapytań o zajęcia. Napisz na{" "}
        <a href={"mailto:" + site.email}>{site.email}</a>, zadzwoń pod numer{" "}
        <a href={"tel:+48" + site.phone}>+48 737 671 073</a> lub wyślij pismo na
        adres spółki w Świeciu.
      </p>
      <h2>Odwiedziny na stronie</h2>
      <p>
        Strona korzysta z hostingu Cloudflare Pages. Przy połączeniu Cloudflare
        może przetwarzać adres IP, czas i adres żądania, dane przeglądarki oraz
        informacje techniczne o połączeniu. Służy to wyświetleniu strony,
        wykrywaniu błędów i ochronie przed nadużyciami. Podstawą jest prawnie
        uzasadniony interes administratora w zapewnieniu dostępności i
        bezpieczeństwa witryny (art. 6 ust. 1 lit. f RODO).
      </p>
      <p>
        Na stronie nie włączono analityki marketingowej, śledzenia kliknięć,
        formularzy ani zapisu do newslettera. Dostawca infrastruktury może
        stosować mechanizmy niezbędne do bezpieczeństwa połączenia.
      </p>
      <h2>Zapytania i realizacja usług</h2>
      <p>
        Gdy kontaktujesz się telefonicznie, przez Gmail lub WhatsApp, spółka
        otrzymuje informacje udostępnione w danym kanale, na przykład imię, dane
        kontaktowe, nazwę firmy, stanowisko, treść wiadomości i informacje o
        potrzebach językowych. Podanie danych jest dobrowolne. Bez możliwości
        kontaktu spółka może nie być w stanie odpowiedzieć. Wystarczą anonimowe
        przykłady sytuacji z pracy. Nie przesyłaj danych innych osób, informacji
        o zdrowiu ani dokumentów zawierających tajemnice przedsiębiorstwa.
      </p>
      <ul>
        <li>
          Przygotowanie oferty na Twoją prośbę przed zawarciem umowy we własnym
          imieniu oraz jej realizacja, w tym organizacja zajęć, odbywają się na
          podstawie art. 6 ust. 1 lit. b RODO.
        </li>
        <li>
          Obsługa pytań ogólnych i korespondencji z przedstawicielami firm służy
          uzasadnionemu interesowi spółki w prowadzeniu kontaktów biznesowych
          (art. 6 ust. 1 lit. f RODO).
        </li>
        <li>
          Do zawarcia umowy i rozliczenia mogą być wymagane dodatkowe dane
          identyfikacyjne i rozliczeniowe. Bez nich zawarcie umowy lub
          wystawienie faktury może być niemożliwe. Dokumentacja podatkowa i
          księgowa wynika z obowiązków prawnych spółki (art. 6 ust. 1 lit. c
          RODO).
        </li>
        <li>
          Spółka może zachować niezbędne informacje w celu ustalenia,
          dochodzenia lub obrony roszczeń na podstawie art. 6 ust. 1 lit. f
          RODO.
        </li>
      </ul>
      <h2>Okres przechowywania</h2>
      <p>
        O okresie przetwarzania decyduje cel. Dla zapytań jest nim obsługa
        sprawy i związanej z nią korespondencji, dla umowy czas jej wykonywania,
        a dla dokumentacji rozliczeniowej okres wynikający z przepisów
        podatkowych i rachunkowych. Dane potrzebne w związku z roszczeniami mogą
        być przetwarzane do ich przedawnienia lub zakończenia postępowania. Dla
        danych technicznych kryterium jest czas potrzebny do zapewnienia
        bezpieczeństwa i wyjaśnienia incydentów.
      </p>
      <h2>Film i komunikatory</h2>
      <p>
        Odtwarzacz YouTube dostarcza Google w trybie zwiększonej prywatności (www.youtube-nocookie.com). Po załadowaniu ramki
        Google może otrzymać adres IP, informacje o urządzeniu i źródle
        odwiedzin, korzystać z plików cookie lub pamięci urządzenia oraz
        powiązać aktywność z kontem użytkownika. Odtwarzacz ładujemy tylko za Twoją zgodą (art. 6 ust. 1 lit. a RODO).
        Bez zgody możesz nadal korzystać ze strony. Zgodę możesz wycofać przyciskiem pod filmem, co zamyka odtwarzacz.
        Po odświeżeniu strony ponownie zdecydujesz o załadowaniu filmu. Szczegóły zawierają{" "}
        <a href="https://policies.google.com/privacy?hl=pl">
          zasady prywatności Google
        </a>
        .
      </p>
      <p>
        Po wybraniu WhatsApp następuje przejście do zewnętrznej usługi z numerem
        kontaktowym i proponowanym tekstem. To Ty decydujesz o wysłaniu
        wiadomości. Możesz zamiast tego wybrać telefon lub e-mail. Zobacz{" "}
        <a href="https://www.whatsapp.com/legal/privacy-policy-eea">
          zasady prywatności WhatsApp
        </a>
        .
      </p>
      <h2>Odbiorcy i przetwarzanie poza EOG</h2>
      <p>
        Dostęp do danych mogą mieć upoważnione osoby, dostawcy hostingu i
        zabezpieczeń (Cloudflare), poczty i wideo (Google), WhatsApp, operatorzy
        telekomunikacyjni oraz podmioty obsługujące rozliczenia w niezbędnym
        zakresie. Dane mogą też otrzymać organy uprawnione na podstawie
        przepisów. Dostawcy mogą działać jako odrębni administratorzy w zakresie
        własnych usług.
      </p>
      <p>
        Korzystanie z tych dostawców może wiązać się z przekazaniem danych poza
        Europejski Obszar Gospodarczy, w tym do USA. Zależnie od odbiorcy
        podstawą może być decyzja Komisji Europejskiej stwierdzająca odpowiedni
        stopień ochrony, w tym w odniesieniu do uczestników EU–US Data Privacy
        Framework, lub standardowe klauzule umowne i wymagane dodatkowe
        zabezpieczenia. O szczegóły i kopię stosowanych zabezpieczeń możesz
        poprosić spółkę przez podany wyżej kontakt. Zobacz również{" "}
        <a href="https://www.cloudflare.com/privacypolicy/">
          politykę Cloudflare
        </a>
        .
      </p>
      <h2>Twoje prawa</h2>
      <p>
        Możesz poprosić o dostęp do danych i ich kopię, sprostowanie, usunięcie
        lub ograniczenie przetwarzania. W przypadkach określonych w art. 20 RODO
        możesz przenieść dane. Gdy przetwarzanie opiera się na zgodzie, możesz
        ją w każdej chwili wycofać bez wpływu na zgodność z prawem
        wcześniejszych działań.
      </p>
      <p>
        <strong>
          Masz prawo wnieść sprzeciw z przyczyn związanych z Twoją szczególną
          sytuacją, gdy przetwarzanie opiera się na prawnie uzasadnionym
          interesie.
        </strong>{" "}
        Możesz też złożyć skargę do{" "}
        <a href="https://uodo.gov.pl/">
          Prezesa Urzędu Ochrony Danych Osobowych
        </a>
        .
      </p>
      <p>
        Witryna nie wykorzystuje danych do wyłącznie automatycznego podejmowania
        decyzji wywołujących skutki prawne lub podobnie istotne skutki.
      </p>
    </section>
  );
}
