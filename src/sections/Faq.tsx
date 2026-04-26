import { useState } from 'react';
import { Plus, ShieldCheck, Check, ArrowRight, Sparkles } from 'lucide-react';

const faqs = [
  {
    q: 'Czy to jest dla początkujących?',
    a: 'Tak. System jest zaprojektowany tak, żeby prowadzić użytkownika krok po kroku, bez potrzeby technicznego startu.',
  },
  {
    q: 'Czy muszę umieć korzystać z AI?',
    a: 'Nie na zaawansowanym poziomie. Otrzymujesz gotowe prompty, schematy i prosty proces działania.',
  },
  {
    q: 'Czy muszę umieć kodować?',
    a: 'Nie. To produkt dla osób, które chcą działać praktycznie bez wchodzenia w kodowanie.',
  },
  {
    q: 'Co dokładnie oznacza 50h?',
    a: 'To rama realnej pracy z systemem, a nie obietnica natychmiastowego efektu bez wysiłku.',
  },
  {
    q: 'Czy 50h oznacza gwarantowany zarobek?',
    a: 'Nie. Wyniki zależą od wdrożenia, rynku, jakości działania i punktu startowego użytkownika.',
  },
  {
    q: 'Jak działa gwarancja?',
    a: 'Jeśli realnie wdrożysz system i mimo tego nie zadziała on w Twoim przypadku, możesz ubiegać się o zwrot pieniędzy zgodnie z zasadami gwarancji.',
  },
  {
    q: 'Co dostaję od razu po zakupie?',
    a: 'Natychmiastowy dostęp do planu, materiałów, promptów i elementów systemu.',
  },
  {
    q: 'Czym to się różni od zwykłego kursu?',
    a: 'To nie jest produkt oparty głównie na teorii. To uporządkowany system wdrożenia z naciskiem na działanie.',
  },
  {
    q: 'Ile czasu dziennie trzeba poświęcić?',
    a: 'To zależy od tempa pracy użytkownika. System można realizować etapami.',
  },
  {
    q: 'Czy mogę działać swoim tempem?',
    a: 'Tak. 50h to rama pracy, ale możesz rozłożyć ją według własnych możliwości.',
  },
];

const microCopy = [
  'Dostęp od razu po zakupie',
  'Bez kodowania',
  'Objęte gwarancją',
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-6 sm:py-9">
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-500 shadow-soft">
            FAQ
          </span>
          <h2 className="mt-5 text-[36px] leading-[1.05] sm:text-[52px] font-extrabold tracking-tight text-navy-900">
            Najczęstsze pytania{' '}
            <span className="text-brand-500">przed startem.</span>
          </h2>
        </div>

        <ul className="mt-12 space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <li
                key={item.q}
                className={`overflow-hidden rounded-2xl border bg-white transition shadow-soft ${
                  isOpen
                    ? 'border-brand-200 shadow-card'
                    : 'border-navy-100 hover:border-navy-200'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-[15.5px] sm:text-[17px] font-semibold text-navy-900 leading-[1.4]">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-9 w-9 flex-none items-center justify-center rounded-full ring-1 transition ${
                      isOpen
                        ? 'bg-brand-500 text-white ring-brand-500 rotate-45'
                        : 'bg-white text-navy-700 ring-navy-100'
                    }`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-6 pr-14 text-[15px] leading-[1.65] text-navy-500">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <FinalCta microCopy={microCopy} />
      </div>
    </section>
  );
}

function FinalCta({ microCopy }: { microCopy: string[] }) {
  return (
    <div className="relative mt-20 sm:mt-24">
      <div className="relative overflow-hidden rounded-[28px] border border-navy-100 bg-gradient-to-br from-navy-800 via-navy-800 to-brand-700 p-8 sm:p-12 shadow-cardLg">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl"
        />

        <div className="relative text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white/80 ring-1 ring-white/15 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
            Gotowy start
          </span>

          <h3 className="mt-5 text-[30px] sm:text-[44px] leading-[1.1] font-extrabold tracking-tight text-white">
            Zamiast tracić kolejne tygodnie,
            <br />
            <span className="text-brand-300">zacznij od konkretnego planu.</span>
          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] sm:text-[17px] leading-[1.6] text-white/70">
            Jeśli chcesz wejść w AI praktycznie i bez chaosu, system 50h pokaże
            Ci pierwszy sensowny kierunek działania.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href="#plan"
              className="group inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-7 py-4 text-[15px] sm:text-[16px] font-semibold text-white shadow-[0_20px_40px_-15px_rgba(37,99,235,0.7)] transition hover:bg-brand-600"
            >
              Zobacz plan 50h
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-0.5"
                strokeWidth={2.5}
              />
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5">
            {microCopy.map((m, i) => (
              <li
                key={m}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/75"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400/20 ring-1 ring-emerald-300/30">
                  {i === 2 ? (
                    <ShieldCheck
                      className="h-2.5 w-2.5 text-emerald-300"
                      strokeWidth={3}
                    />
                  ) : (
                    <Check
                      className="h-2.5 w-2.5 text-emerald-300"
                      strokeWidth={4}
                    />
                  )}
                </span>
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
