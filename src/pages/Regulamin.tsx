import LegalPage from '../components/LegalPage';

const sections: { title: string; items: (string | string[])[] }[] = [
  {
    title: '§1. Postanowienia ogólne',
    items: [
      'Niniejszy regulamin określa zasady korzystania z serwisu internetowego 50h.pl, składania zamówień, dostarczania produktu cyfrowego, dokonywania płatności, składania reklamacji oraz korzystania z gwarancji oferowanej przez Sprzedawcę.',
      'Właścicielem serwisu i Sprzedawcą jest Jakub Nakonieczny, NIP: 9462745561, adres: ul. Aleksandra Świętochowskiego 109, Lublin, adres e-mail: wsparcie@50h.pl.',
      'Kontakt ze Sprzedawcą możliwy jest pod adresem e-mail: wsparcie@50h.pl.',
      'Regulamin jest udostępniany nieodpłatnie przed zawarciem umowy w sposób umożliwiający jego pobranie, utrwalenie i odtworzenie.',
      'Korzystanie z serwisu oznacza akceptację zasad określonych w niniejszym regulaminie, o ile użytkownik dokonuje zakupu lub korzysta z produktu oferowanego w serwisie.',
    ],
  },
  {
    title: '§2. Definicje',
    items: [
      'Sprzedawca - Jakub Nakonieczny, NIP: 9462745561, prowadzący sprzedaż produktu cyfrowego za pośrednictwem serwisu 50h.pl.',
      'Serwis - strona internetowa dostępna pod adresem 50h.pl.',
      'Klient - osoba fizyczna, osoba prawna albo jednostka organizacyjna, która dokonuje zakupu Produktu za pośrednictwem Serwisu.',
      'Konsument - osoba fizyczna dokonująca zakupu niezwiązanego bezpośrednio z jej działalnością gospodarczą lub zawodową.',
      'Produkt - produkt cyfrowy pod nazwą „System 50h", obejmujący materiały cyfrowe dostarczane Klientowi po zakupie, w szczególności pliki PDF oraz dostęp do wsparcia e-mail.',
      'System 50h - uporządkowany produkt edukacyjno-wdrożeniowy, którego celem jest pomoc Klientowi w rozpoczęciu praktycznego działania z użyciem narzędzi AI.',
      'Zamówienie - oświadczenie Klienta zmierzające do zawarcia umowy sprzedaży Produktu.',
      'Treści cyfrowe - dane wytwarzane i dostarczane w postaci cyfrowej, w szczególności pliki, dokumenty, instrukcje, materiały edukacyjne, checklisty, prompty oraz inne elementy Produktu.',
    ],
  },
  {
    title: '§3. Warunki korzystania z Serwisu',
    items: [
      'Do korzystania z Serwisu niezbędne jest urządzenie z dostępem do internetu, aktualna przeglądarka internetowa oraz aktywny adres e-mail.',
      'Do korzystania z Produktu niezbędny jest adres e-mail, na który zostaną przesłane materiały lub informacje dotyczące dostępu do Produktu.',
      'Klient zobowiązuje się do korzystania z Serwisu i Produktu zgodnie z prawem, dobrymi obyczajami, postanowieniami Regulaminu oraz przeznaczeniem Produktu.',
      'Zakazane jest dostarczanie przez Klienta treści bezprawnych, podejmowanie działań zakłócających działanie Serwisu oraz próby uzyskania nieuprawnionego dostępu do infrastruktury technicznej Sprzedawcy.',
      'Klient powinien podać prawdziwe i aktualne dane niezbędne do realizacji zamówienia.',
    ],
  },
  {
    title: '§4. Zasady zakupu Produktu',
    items: [
      'Za pośrednictwem Serwisu Klient może zakupić Produkt cyfrowy pod nazwą „System 50h".',
      'Produkt jest sprzedawany jednorazowo. Po dokonaniu płatności Klient otrzymuje dostęp do zakupionych materiałów na czas nieoznaczony, chyba że opis oferty stanowi inaczej.',
      'Produkt jest dostarczany drogą elektroniczną, w szczególności poprzez wiadomość e-mail wysłaną na adres podany przez Klienta podczas zakupu.',
      'Dostęp do Produktu następuje po zaksięgowaniu płatności lub pozytywnej autoryzacji transakcji przez operatora płatności.',
      'Ceny podane w Serwisie są cenami całkowitymi.',
      'Sprzedaż prowadzona jest na terenie Polski.',
      'Sprzedawca może okresowo aktualizować Produkt, rozszerzać go lub zmieniać jego formę techniczną, o ile nie ogranicza to praw nabytych przez Klienta.',
      'Sprzedawca zastrzega sobie prawo do czasowego wstrzymania sprzedaży Produktu, zmiany ceny lub zmiany zakresu oferty. Zmiany te nie wpływają na zamówienia złożone przed ich wprowadzeniem.',
    ],
  },
  {
    title: '§5. Płatności i faktury',
    items: [
      'Płatności za Produkt realizowane są za pośrednictwem operatora płatności Stripe.',
      'Klient może dokonać płatności metodami udostępnionymi przez operatora płatności w procesie zakupowym.',
      'Sprzedawca nie przechowuje pełnych danych karty płatniczej Klienta. Obsługę płatności prowadzi zewnętrzny operator płatności.',
      'Faktura może zostać wystawiona na prośbę Klienta.',
      'W celu otrzymania faktury Klient powinien skontaktować się ze Sprzedawcą pod adresem e-mail: wsparcie@50h.pl i przekazać dane niezbędne do jej wystawienia.',
    ],
  },
  {
    title: '§6. Charakter Produktu i odpowiedzialność za wyniki',
    items: [
      'Produkt ma charakter edukacyjno-wdrożeniowy i służy przekazaniu Klientowi uporządkowanego systemu, materiałów, schematów działania oraz wskazówek związanych z praktycznym wykorzystaniem AI.',
      'Produkt nie stanowi indywidualnej porady finansowej, inwestycyjnej, prawnej, podatkowej ani biznesowej.',
      'Sprzedawca nie gwarantuje osiągnięcia przez Klienta określonego wyniku finansowego, określonego poziomu przychodów, zysków, liczby klientów ani innych rezultatów ekonomicznych, chyba że wyraźnie wynika to z odrębnych zasad gwarancji opisanych w Regulaminie.',
      'Rezultaty Klienta zależą w szczególności od jego zaangażowania, sposobu wdrożenia materiałów, jakości wykonania działań, sytuacji rynkowej, wybranej niszy, posiadanych umiejętności, czasu poświęconego na pracę oraz czynników niezależnych od Sprzedawcy.',
      'Informacje, przykłady, opinie, wyniki lub case studies prezentowane w Serwisie mają charakter informacyjny i marketingowy. Nie stanowią obietnicy uzyskania identycznych lub podobnych rezultatów przez każdego Klienta.',
      'Klient ponosi odpowiedzialność za własne decyzje, działania i sposób wykorzystania Produktu.',
    ],
  },
  {
    title: '§7. Odstąpienie od umowy, reklamacje i gwarancja',
    items: [
      'Konsument ma prawo odstąpić od umowy zawartej na odległość w terminie 14 dni od dnia zawarcia umowy, bez podawania przyczyny, z zastrzeżeniem wyjątków wynikających z powszechnie obowiązujących przepisów prawa.',
      'Aby skorzystać z prawa odstąpienia od umowy, Konsument powinien poinformować Sprzedawcę o swojej decyzji w drodze jednoznacznego oświadczenia wysłanego na adres e-mail: wsparcie@50h.pl.',
      'Oświadczenie o odstąpieniu od umowy może zawierać imię i nazwisko Klienta, adres e-mail użyty przy zakupie, datę zakupu oraz informację o woli odstąpienia od umowy.',
      'Zwrot płatności następuje przy użyciu takiej samej metody płatności, jakiej użył Klient, chyba że Klient wyraźnie zgodzi się na inne rozwiązanie.',
      'Sprzedawca rozpatruje reklamacje dotyczące Produktu, płatności, dostępu do materiałów lub działania Serwisu.',
      'Reklamacje należy kierować na adres e-mail: wsparcie@50h.pl. Reklamacja powinna zawierać dane umożliwiające identyfikację Klienta, opis problemu oraz oczekiwany sposób rozwiązania sprawy.',
      'Sprzedawca udziela odpowiedzi na reklamację w terminie 14 dni od dnia jej otrzymania.',
      'Zasady gwarancji działania systemu: [TUTAJ WPROWADŹ ZASADY GWARANCJI DZIAŁANIA SYSTEMU 50H]',
    ],
  },
  {
    title: '§8. Klienci małoletni i zdolność do zawarcia umowy',
    items: [
      'Zakupu Produktu mogą dokonywać osoby posiadające pełną zdolność do czynności prawnych.',
      'Osoby nieposiadające pełnej zdolności do czynności prawnych mogą dokonać zakupu wyłącznie za zgodą przedstawiciela ustawowego, w szczególności rodzica lub opiekuna prawnego, jeżeli taka zgoda jest wymagana zgodnie z obowiązującymi przepisami prawa.',
      'Dokonując zakupu, Klient oświadcza, że jest uprawniony do zawarcia umowy zgodnie z obowiązującymi przepisami prawa.',
    ],
  },
  {
    title: '§9. Licencja i prawa własności intelektualnej',
    items: [
      'Wszystkie materiały wchodzące w skład Produktu, w szczególności pliki PDF, teksty, prompty, checklisty, schematy, instrukcje, grafiki, układ materiałów oraz inne treści, są chronione prawem autorskim lub innymi prawami własności intelektualnej.',
      'Zakup Produktu nie przenosi na Klienta autorskich praw majątkowych do Produktu ani jego elementów.',
      'Klient otrzymuje niewyłączną, niezbywalną licencję na korzystanie z Produktu wyłącznie na własny użytek.',
      [
        'Klient nie może:',
        'a) udostępniać Produktu osobom trzecim,',
        'b) odsprzedawać Produktu lub jego fragmentów,',
        'c) publikować Produktu lub jego fragmentów w internecie,',
        'd) kopiować Produktu w celu dalszej dystrybucji,',
        'e) wykorzystywać Produktu do stworzenia konkurencyjnego produktu,',
        'f) usuwać oznaczeń autora, marki lub informacji o prawach autorskich.',
      ],
      'Klient może wykorzystywać wiedzę, schematy, prompty i szablony zawarte w Produkcie do własnych działań praktycznych, w tym działań komercyjnych prowadzonych we własnym imieniu, o ile nie narusza to postanowień Regulaminu.',
      'Naruszenie zasad licencji może skutkować dochodzeniem przez Sprzedawcę roszczeń na zasadach przewidzianych przepisami prawa.',
    ],
  },
  {
    title: '§10. Dostęp do Produktu i wsparcie',
    items: [
      'Produkt jest dostarczany Klientowi drogą elektroniczną po zakupie.',
      'Materiały mogą zostać przesłane bezpośrednio w wiadomości e-mail lub w formie linku umożliwiającego dostęp do materiałów.',
      'Klient powinien sprawdzić foldery „Spam", „Oferty", „Inne" lub podobne, jeżeli wiadomość z dostępem nie pojawi się w głównej skrzynce odbiorczej.',
      'W przypadku problemów z dostępem do Produktu Klient powinien skontaktować się ze Sprzedawcą pod adresem: wsparcie@50h.pl.',
      'W ramach Produktu Klient otrzymuje dostęp do wsparcia e-mail w zakresie korzystania z Produktu.',
      'Wsparcie e-mail nie obejmuje indywidualnego prowadzenia biznesu Klienta, wykonywania działań za Klienta, gwarantowania wyników ani świadczenia usług doradztwa prawnego, podatkowego, finansowego lub inwestycyjnego.',
    ],
  },
  {
    title: '§11. Odpowiedzialność Sprzedawcy',
    items: [
      'Sprzedawca zobowiązuje się do dostarczenia Produktu zgodnego z opisem przedstawionym w Serwisie.',
      'Sprzedawca nie ponosi odpowiedzialności za brak osiągnięcia przez Klienta określonych rezultatów, jeżeli brak ten wynika z okoliczności niezależnych od Sprzedawcy, w szczególności z braku wdrożenia materiałów, niewłaściwego wykorzystania Produktu, sytuacji rynkowej, decyzji Klienta lub działań osób trzecich.',
      'Sprzedawca nie ponosi odpowiedzialności za przerwy w dostępie do Serwisu wynikające z przyczyn technicznych, konserwacyjnych, awarii, działania siły wyższej lub okoliczności niezależnych od Sprzedawcy.',
      'Żadne postanowienie Regulaminu nie wyłącza ani nie ogranicza praw Konsumenta wynikających z bezwzględnie obowiązujących przepisów prawa.',
    ],
  },
  {
    title: '§12. Dane osobowe',
    items: [
      'Administratorem danych osobowych Klientów jest Sprzedawca.',
      'Dane osobowe Klientów są przetwarzane w celu obsługi zamówienia, dostarczenia Produktu, obsługi płatności, wystawienia faktury, rozpatrywania reklamacji, kontaktu z Klientem oraz realizacji obowiązków prawnych Sprzedawcy.',
      'Szczegółowe informacje dotyczące przetwarzania danych osobowych znajdują się w Polityce prywatności dostępnej w Serwisie.',
    ],
  },
  {
    title: '§13. Postanowienia końcowe',
    items: [
      'Regulamin obowiązuje od dnia jego opublikowania w Serwisie.',
      [
        'Sprzedawca zastrzega sobie prawo do zmiany Regulaminu z ważnych przyczyn, w szczególności w przypadku:',
        'a) zmiany przepisów prawa,',
        'b) zmiany funkcjonalności Serwisu,',
        'c) zmiany sposobu sprzedaży lub dostarczania Produktu,',
        'd) zmiany danych Sprzedawcy,',
        'e) konieczności doprecyzowania zasad korzystania z Produktu.',
      ],
      'Do umów zawartych przed zmianą Regulaminu stosuje się Regulamin obowiązujący w chwili zawarcia umowy, chyba że przepisy prawa stanowią inaczej.',
      'W sprawach nieuregulowanych Regulaminem zastosowanie mają przepisy prawa polskiego.',
      'Ewentualne spory będą rozstrzygane przez właściwe sądy powszechne zgodnie z obowiązującymi przepisami prawa.',
      'Konsument może korzystać z pozasądowych sposobów rozpatrywania reklamacji i dochodzenia roszczeń na zasadach określonych w obowiązujących przepisach prawa.',
      'Kontakt ze Sprzedawcą w sprawach związanych z Regulaminem możliwy jest pod adresem: wsparcie@50h.pl.',
    ],
  },
];

export default function Regulamin() {
  return (
    <LegalPage
      title="Regulamin"
      subtitle="W tym miejscu znajdziesz zasady korzystania z serwisu 50h.pl."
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
