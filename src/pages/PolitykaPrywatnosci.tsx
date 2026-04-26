import LegalPage from '../components/LegalPage';

type Item = string | string[];

const sections: { title: string; items: Item[] }[] = [
  {
    title: '§1. Postanowienia ogólne',
    items: [
      'Niniejsza Polityka prywatności określa zasady przetwarzania danych osobowych użytkowników serwisu internetowego 50h.pl, w szczególności osób odwiedzających Serwis, składających zamówienie, kontaktujących się ze Sprzedawcą oraz korzystających z Produktu.',
      'Administratorem danych osobowych jest Jakub Nakonieczny, NIP: 9462745561, adres: ul. Aleksandra Świętochowskiego 109, Lublin, adres e-mail: wsparcie@50h.pl.',
      'Kontakt z Administratorem w sprawach dotyczących danych osobowych możliwy jest pod adresem e-mail: wsparcie@50h.pl.',
      'Administrator przetwarza dane osobowe zgodnie z obowiązującymi przepisami prawa, w szczególności przepisami Rozporządzenia Parlamentu Europejskiego i Rady UE 2016/679, czyli RODO.',
      'Korzystanie z Serwisu może wiązać się z przetwarzaniem danych osobowych w zakresie opisanym w niniejszej Polityce prywatności.',
    ],
  },
  {
    title: '§2. Definicje',
    items: [
      'Administrator - Jakub Nakonieczny, NIP: 9462745561, decydujący o celach i sposobach przetwarzania danych osobowych.',
      'Serwis - strona internetowa dostępna pod adresem 50h.pl.',
      'Użytkownik - osoba odwiedzająca Serwis lub korzystająca z jego funkcji.',
      'Klient - osoba dokonująca zakupu Produktu za pośrednictwem Serwisu.',
      'Produkt - produkt cyfrowy pod nazwą „System 50h".',
      'Dane osobowe - informacje o zidentyfikowanej lub możliwej do zidentyfikowania osobie fizycznej.',
      'RODO - Rozporządzenie Parlamentu Europejskiego i Rady UE 2016/679 z dnia 27 kwietnia 2016 r.',
    ],
  },
  {
    title: '§3. Zakres przetwarzanych danych',
    items: [
      [
        'Administrator może przetwarzać następujące dane osobowe Użytkowników i Klientów:',
        'a) imię i nazwisko,',
        'b) adres e-mail,',
        'c) dane niezbędne do realizacji płatności,',
        'd) dane do wystawienia faktury, jeżeli Klient o nią poprosi,',
        'e) dane identyfikacyjne firmy, w tym NIP, jeżeli Klient dokonuje zakupu jako przedsiębiorca,',
        'f) informacje zawarte w korespondencji e-mail,',
        'g) dane techniczne związane z korzystaniem z Serwisu, takie jak adres IP, dane urządzenia, dane przeglądarki, przybliżona lokalizacja wynikająca z adresu IP, data i godzina wizyty oraz informacje o aktywności w Serwisie,',
        'h) dane zbierane za pomocą plików cookies lub podobnych technologii, jeżeli są wykorzystywane w Serwisie.',
      ],
      'Administrator przetwarza dane wyłącznie w zakresie niezbędnym do realizacji określonych celów.',
      'Podanie danych osobowych jest dobrowolne, ale w niektórych przypadkach niezbędne do zawarcia umowy, realizacji zamówienia, dostarczenia Produktu, obsługi płatności, wystawienia faktury lub udzielenia odpowiedzi na wiadomość.',
    ],
  },
  {
    title: '§4. Cele i podstawy prawne przetwarzania danych',
    items: [
      [
        'Dane osobowe mogą być przetwarzane w następujących celach:',
        'a) obsługa zamówienia i zawarcie umowy sprzedaży Produktu,',
        'b) dostarczenie Produktu cyfrowego Klientowi,',
        'c) obsługa płatności,',
        'd) wystawienie faktury na prośbę Klienta,',
        'e) kontakt z Użytkownikiem lub Klientem,',
        'f) obsługa reklamacji, zwrotów, odstąpień od umowy i gwarancji,',
        'g) realizacja obowiązków prawnych ciążących na Administratorze,',
        'h) ustalenie, dochodzenie lub obrona roszczeń,',
        'i) zapewnienie bezpieczeństwa Serwisu,',
        'j) prowadzenie podstawowej analityki działania Serwisu,',
        'k) prowadzenie działań marketingowych, jeżeli są prowadzone zgodnie z prawem i wymaganymi zgodami.',
      ],
      [
        'Podstawami prawnymi przetwarzania danych są:',
        'a) art. 6 ust. 1 lit. b RODO - przetwarzanie niezbędne do zawarcia lub wykonania umowy,',
        'b) art. 6 ust. 1 lit. c RODO - przetwarzanie niezbędne do wypełnienia obowiązków prawnych, w szczególności podatkowych i rachunkowych,',
        'c) art. 6 ust. 1 lit. f RODO - prawnie uzasadniony interes Administratora, w szczególności kontakt, obsługa roszczeń, bezpieczeństwo Serwisu, analiza działania Serwisu oraz ochrona praw Administratora,',
        'd) art. 6 ust. 1 lit. a RODO - zgoda osoby, której dane dotyczą, jeżeli w danym przypadku jest wymagana, np. dla niektórych działań marketingowych lub cookies.',
      ],
    ],
  },
  {
    title: '§5. Zakup Produktu i obsługa płatności',
    items: [
      'W celu zakupu Produktu Klient podaje dane niezbędne do realizacji zamówienia, w szczególności adres e-mail oraz dane wymagane przez operatora płatności.',
      'Płatności w Serwisie obsługiwane są przez Stripe.',
      'Administrator nie przechowuje pełnych danych karty płatniczej Klienta. Dane płatnicze są obsługiwane przez zewnętrznego operatora płatności zgodnie z jego zasadami bezpieczeństwa i prywatności.',
      'Dane związane z transakcją mogą być przetwarzane w celu realizacji płatności, potwierdzenia zakupu, obsługi reklamacji, zwrotów, odstąpień od umowy, gwarancji oraz realizacji obowiązków księgowych i podatkowych.',
    ],
  },
  {
    title: '§6. Kontakt e-mail i wsparcie',
    items: [
      'W przypadku kontaktu z Administratorem za pośrednictwem poczty e-mail, Użytkownik przekazuje Administratorowi swój adres e-mail oraz inne dane zawarte w treści wiadomości.',
      'Dane te są przetwarzane w celu udzielenia odpowiedzi, prowadzenia korespondencji, obsługi zgłoszeń, reklamacji, gwarancji oraz wsparcia związanego z Produktem.',
      'Treść korespondencji może być przechowywana przez okres niezbędny do obsługi sprawy, a następnie przez okres wymagany do zabezpieczenia ewentualnych roszczeń.',
    ],
  },
  {
    title: '§7. Faktury i obowiązki podatkowe',
    items: [
      'Jeżeli Klient poprosi o wystawienie faktury, Administrator może przetwarzać dane niezbędne do jej wystawienia, w szczególności imię i nazwisko lub nazwę firmy, adres, NIP oraz dane dotyczące transakcji.',
      'Dane związane z dokumentacją księgową są przechowywane przez okres wymagany przepisami prawa podatkowego i rachunkowego.',
    ],
  },
  {
    title: '§8. Odbiorcy danych osobowych',
    items: [
      [
        'Dane osobowe mogą być przekazywane podmiotom, które wspierają Administratora w prowadzeniu Serwisu i realizacji usług, w szczególności:',
        'a) operatorowi płatności Stripe,',
        'b) dostawcy hostingu i infrastruktury technicznej,',
        'c) dostawcy poczty e-mail,',
        'd) dostawcy systemów do obsługi zamówień lub automatycznej wysyłki materiałów,',
        'e) dostawcom narzędzi analitycznych, jeżeli są wykorzystywane,',
        'f) dostawcom narzędzi marketingowych, jeżeli są wykorzystywane,',
        'g) podmiotom świadczącym usługi księgowe, prawne lub administracyjne,',
        'h) organom publicznym, jeżeli obowiązek udostępnienia danych wynika z przepisów prawa.',
      ],
      'Dane są przekazywane wyłącznie w zakresie niezbędnym do realizacji określonych celów.',
      'Jeżeli Administrator korzysta z usług podmiotów przetwarzających dane w jego imieniu, zawiera z nimi odpowiednie umowy powierzenia przetwarzania danych, o ile jest to wymagane przepisami prawa.',
    ],
  },
  {
    title: '§9. Przekazywanie danych poza Europejski Obszar Gospodarczy',
    items: [
      'Niektóre narzędzia wykorzystywane przez Administratora, w szczególności Stripe lub narzędzia analityczne i marketingowe, mogą wiązać się z przekazywaniem danych poza Europejski Obszar Gospodarczy.',
      'W takim przypadku dane są przekazywane wyłącznie wtedy, gdy zapewnione są odpowiednie podstawy prawne i zabezpieczenia wymagane przepisami RODO, w szczególności standardowe klauzule umowne, decyzja stwierdzająca odpowiedni stopień ochrony lub inne mechanizmy przewidziane przepisami prawa.',
    ],
  },
  {
    title: '§10. Czas przechowywania danych',
    items: [
      'Dane osobowe są przechowywane przez okres niezbędny do realizacji celu, dla którego zostały zebrane.',
      'Dane związane z realizacją zamówienia są przechowywane przez czas niezbędny do wykonania umowy, a następnie przez okres przedawnienia ewentualnych roszczeń.',
      'Dane związane z dokumentacją księgową i podatkową są przechowywane przez okres wymagany przepisami prawa.',
      'Dane przetwarzane na podstawie zgody są przechowywane do momentu cofnięcia zgody, chyba że istnieje inna podstawa prawna dalszego przetwarzania.',
      'Dane przetwarzane na podstawie prawnie uzasadnionego interesu Administratora są przechowywane do czasu wniesienia skutecznego sprzeciwu albo do momentu ustania tego interesu.',
      'Dane zawarte w korespondencji e-mail są przechowywane przez okres potrzebny do obsługi sprawy, a następnie przez okres zabezpieczenia ewentualnych roszczeń.',
    ],
  },
  {
    title: '§11. Prawa osób, których dane dotyczą',
    items: [
      [
        'Osobie, której dane dotyczą, przysługują następujące prawa:',
        'a) prawo dostępu do danych,',
        'b) prawo do sprostowania danych,',
        'c) prawo do usunięcia danych,',
        'd) prawo do ograniczenia przetwarzania,',
        'e) prawo do przenoszenia danych,',
        'f) prawo do sprzeciwu wobec przetwarzania danych,',
        'g) prawo do cofnięcia zgody w dowolnym momencie, jeżeli przetwarzanie odbywa się na podstawie zgody,',
        'h) prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych.',
      ],
      'W celu realizacji swoich praw należy skontaktować się z Administratorem pod adresem e-mail: wsparcie@50h.pl.',
      'Cofnięcie zgody nie wpływa na zgodność z prawem przetwarzania dokonanego przed jej cofnięciem.',
      'Prawo do usunięcia danych może być ograniczone w zakresie, w jakim Administrator ma obowiązek dalszego przechowywania danych na podstawie przepisów prawa lub w celu ustalenia, dochodzenia albo obrony roszczeń.',
    ],
  },
  {
    title: '§12. Pliki cookies i podobne technologie',
    items: [
      'Serwis może wykorzystywać pliki cookies oraz podobne technologie.',
      'Cookies to niewielkie pliki tekstowe zapisywane na urządzeniu Użytkownika, które mogą być wykorzystywane do prawidłowego działania Serwisu, zapamiętywania ustawień, prowadzenia statystyk, analityki lub działań marketingowych.',
      [
        'W Serwisie mogą być wykorzystywane następujące rodzaje cookies:',
        'a) cookies niezbędne - konieczne do prawidłowego działania Serwisu,',
        'b) cookies analityczne - pomagające zrozumieć, jak Użytkownicy korzystają z Serwisu,',
        'c) cookies marketingowe - wykorzystywane do prowadzenia działań reklamowych lub remarketingowych, jeżeli takie działania są prowadzone,',
        'd) cookies funkcjonalne - umożliwiające zapamiętanie ustawień lub preferencji Użytkownika.',
      ],
      'Użytkownik może zarządzać ustawieniami cookies z poziomu swojej przeglądarki internetowej.',
      'Ograniczenie stosowania cookies może wpłynąć na niektóre funkcje Serwisu.',
      'Jeżeli w Serwisie zostanie wdrożony baner cookies lub panel zgód, Użytkownik będzie mógł zarządzać swoimi zgodami zgodnie z dostępnymi opcjami.',
      'W przypadku wykorzystywania narzędzi takich jak Google Analytics, Meta Pixel, TikTok Pixel lub innych podobnych technologii, szczegółowe informacje mogą zostać wskazane w banerze cookies lub uzupełnione w niniejszej Polityce prywatności.',
    ],
  },
  {
    title: '§13. Narzędzia analityczne i marketingowe',
    items: [
      'Administrator może korzystać z narzędzi analitycznych lub marketingowych w celu analizy działania Serwisu, poprawy jego skuteczności, mierzenia konwersji lub prowadzenia działań reklamowych.',
      'Takie narzędzia mogą przetwarzać informacje o aktywności Użytkownika w Serwisie, dane techniczne urządzenia, identyfikatory cookies lub podobne identyfikatory.',
      'Jeżeli dane narzędzie wymaga zgody Użytkownika, będzie ono wykorzystywane dopiero po jej uzyskaniu.',
      'Na moment przygotowania niniejszej Polityki prywatności Administrator może uzupełnić listę wykorzystywanych narzędzi w tym miejscu: [TUTAJ WPISZ NARZĘDZIA ANALITYCZNE I MARKETINGOWE, NP. GOOGLE ANALYTICS, META PIXEL, TIKTOK PIXEL, HOTJAR, CLARITY]',
    ],
  },
  {
    title: '§14. Newsletter i komunikacja marketingowa',
    items: [
      'Jeżeli w Serwisie zostanie uruchomiony newsletter lub inna forma komunikacji marketingowej, zapis będzie dobrowolny.',
      'Dane podane przy zapisie na newsletter będą przetwarzane w celu wysyłki wiadomości marketingowych lub informacyjnych.',
      'Użytkownik może w każdej chwili zrezygnować z otrzymywania newslettera lub komunikacji marketingowej.',
      'Jeżeli newsletter nie jest wykorzystywany, niniejszy paragraf ma charakter informacyjny i może zostać usunięty albo pozostawiony jako zapis przyszłościowy.',
    ],
  },
  {
    title: '§15. Bezpieczeństwo danych',
    items: [
      'Administrator stosuje środki techniczne i organizacyjne mające na celu ochronę danych osobowych przed nieuprawnionym dostępem, utratą, zmianą, ujawnieniem lub zniszczeniem.',
      'Administrator ogranicza dostęp do danych osobowych wyłącznie do osób i podmiotów, które potrzebują takiego dostępu do realizacji określonych celów.',
      'Administrator korzysta z usług dostawców technologicznych, którzy zapewniają odpowiednie standardy bezpieczeństwa.',
    ],
  },
  {
    title: '§16. Zautomatyzowane podejmowanie decyzji i profilowanie',
    items: [
      'Dane osobowe Użytkowników nie są wykorzystywane do podejmowania decyzji wywołujących wobec nich skutki prawne lub w podobny sposób istotnie na nich wpływających w sposób wyłącznie zautomatyzowany.',
      'Administrator może korzystać z podstawowego profilowania marketingowego lub analitycznego, jeżeli korzysta z narzędzi reklamowych lub analitycznych, takich jak piksele reklamowe lub systemy statystyczne.',
      'Profilowanie, o którym mowa powyżej, służy w szczególności analizie skuteczności działań marketingowych, dopasowaniu komunikacji reklamowej lub mierzeniu konwersji.',
    ],
  },
  {
    title: '§17. Linki zewnętrzne',
    items: [
      'Serwis może zawierać linki do stron zewnętrznych, w szczególności operatora płatności lub innych narzędzi wykorzystywanych przy obsłudze Produktu.',
      'Administrator nie ponosi odpowiedzialności za zasady prywatności stosowane przez zewnętrzne strony internetowe.',
      'Przed skorzystaniem z zewnętrznych stron Użytkownik powinien zapoznać się z ich politykami prywatności.',
    ],
  },
  {
    title: '§18. Zmiany Polityki prywatności',
    items: [
      'Administrator może zmienić niniejszą Politykę prywatności, w szczególności w przypadku zmiany przepisów prawa, zmiany sposobu działania Serwisu, zmiany wykorzystywanych narzędzi lub zmiany zakresu przetwarzanych danych.',
      'Aktualna wersja Polityki prywatności jest zawsze dostępna w Serwisie.',
      'Polityka prywatności obowiązuje od dnia jej opublikowania w Serwisie.',
    ],
  },
  {
    title: '§19. Kontakt',
    items: [
      'W sprawach związanych z ochroną danych osobowych, prywatnością lub realizacją praw wynikających z RODO można skontaktować się z Administratorem pod adresem e-mail: wsparcie@50h.pl.',
    ],
  },
];

export default function PolitykaPrywatnosci() {
  return (
    <LegalPage
      title="Polityka prywatności"
      subtitle="Informacje o przetwarzaniu danych osobowych i plikach cookies."
    >
      <div className="space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-[18px] sm:text-[20px] font-bold text-navy-900 tracking-tight">
              {section.title}
            </h2>
            <ol className="mt-4 space-y-3 list-decimal list-outside pl-5 marker:text-navy-400 marker:font-semibold">
              {section.items.map((item, idx) => (
                <li key={idx} className="pl-1">
                  {Array.isArray(item) ? (
                    <>
                      <p>{item[0]}</p>
                      <div className="mt-2 space-y-1.5 pl-2 text-navy-600">
                        {item.slice(1).map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    </>
                  ) : (
                    item
                  )}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </LegalPage>
  );
}
