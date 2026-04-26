import { Check, X, UserX, Sparkles } from 'lucide-react';

const withoutItems = [
  'Chaos informacji i narzędzi',
  'Brak pierwszego konkretnego kroku',
  'Dużo oglądania, mało wdrażania',
  'Przypadkowe testy bez struktury',
  'Tygodnie bez widocznego postępu',
];

const withItems = [
  'Jasny pierwszy krok',
  'Gotowe prompty i szablony',
  'Jeden kierunek działania',
  'Mniej chaosu, więcej wdrożenia',
  'Szybsze dojście do pierwszego testu',
];

export default function Comparison() {
  return (
    <section className="relative py-6 sm:py-9">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-500 shadow-soft">
            Porównanie
          </span>
          <h2 className="mt-5 text-[36px] leading-[1.05] sm:text-[52px] font-extrabold tracking-tight text-navy-900">
            Sam tracisz tygodnie.
            <br />
            <span className="text-brand-500">Z planem działasz od razu.</span>
          </h2>
        </div>

        <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 items-start">
          <WithoutCard />
          <WithCard />
        </div>
      </div>
    </section>
  );
}

function WithoutCard() {
  return (
    <div className="relative rounded-3xl border border-navy-100 bg-white p-6 sm:p-8 shadow-card">
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 text-navy-500 ring-1 ring-navy-100">
          <UserX className="h-6 w-6" strokeWidth={2} />
        </span>
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500">
            Bez systemu
          </span>
          <h3 className="mt-1 text-[22px] sm:text-[24px] font-bold text-navy-900">
            Działasz sam
          </h3>
        </div>
      </div>

      <ul className="mt-6 space-y-3.5">
        {withoutItems.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[15px] text-navy-700">
            <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-rose-50 ring-1 ring-rose-100">
              <X className="h-3.5 w-3.5 text-rose-500" strokeWidth={3} />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex items-center justify-between rounded-2xl border border-navy-100 bg-navy-50/50 px-4 py-3.5">
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500">
          Efekt
        </span>
        <span className="text-[14px] font-semibold text-navy-800">
          Brak jasnych wyników
        </span>
      </div>
    </div>
  );
}

function WithCard() {
  return (
    <div className="relative">
      <div className="absolute left-1/2 -translate-x-1/2 -top-4 z-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.6)]">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2.8} />
          Rekomendowane
        </span>
      </div>

      <div className="relative rounded-3xl border-2 border-brand-500/70 bg-white p-6 sm:p-8 shadow-cardLg">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-500/[0.04] via-transparent to-transparent"
        />

        <div className="relative flex items-start gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
            <Sparkles className="h-6 w-6" strokeWidth={2} />
          </span>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-600">
              Z systemem 50h
            </span>
            <h3 className="mt-1 text-[22px] sm:text-[24px] font-bold text-navy-900">
              Działasz według planu
            </h3>
          </div>
        </div>

        <ul className="relative mt-6 space-y-3.5">
          {withItems.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[15px] text-navy-800">
              <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-200">
                <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={3} />
              </span>
              <span className="font-medium">{item}</span>
            </li>
          ))}
        </ul>

        <div className="relative mt-7 flex items-center justify-between rounded-2xl bg-emerald-50/70 px-4 py-3.5 ring-1 ring-emerald-100">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">
            Efekt
          </span>
          <span className="text-[14px] font-semibold text-navy-900">
            Szybszy i uporządkowany start
          </span>
        </div>
      </div>
    </div>
  );
}
