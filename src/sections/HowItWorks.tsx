import { ArrowRight, Key, Compass, Wand2, Rocket, Clock } from 'lucide-react';

const steps = [
  {
    icon: Key,
    badge: 'Dostęp od razu',
    title: 'Otrzymujesz dostęp',
    desc: 'Po zakupie od razu dostajesz plan, materiały i pierwszy konkretny krok.',
  },
  {
    icon: Compass,
    badge: 'Prosty model startu',
    title: 'Wybierasz kierunek działania',
    desc: 'Dostajesz jasny model startu, zamiast chaosu i dziesiątek opcji.',
  },
  {
    icon: Wand2,
    badge: 'Bez kodowania',
    title: 'Wdrażasz z użyciem AI',
    desc: 'Korzystasz z promptów, szablonów i gotowych schematów, zamiast wymyślać wszystko od zera.',
  },
  {
    icon: Rocket,
    badge: 'Pierwszy test rynkowy',
    title: 'Uruchamiasz pierwsze działanie',
    desc: 'Publikujesz, oferujesz albo wdrażasz pierwszy konkretny ruch na rynku.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-6 sm:py-9">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-500 shadow-soft">
            Jak to działa
          </span>
          <h2 className="mt-5 text-[36px] leading-[1.05] sm:text-[52px] font-extrabold tracking-tight text-navy-900">
            Od zera do pierwszego działania{' '}
            <span className="text-brand-500">w 4 prostych krokach.</span>
          </h2>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-navy-500">
            Nie zgadujesz i nie skaczesz po materiałach. Po prostu realizujesz
            plan krok po kroku.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white px-4 py-2 text-[13px] font-semibold text-navy-800 shadow-soft">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-white">
              <Clock className="h-3.5 w-3.5" strokeWidth={2.8} />
            </span>
            Średnio 50h realnej pracy z systemem
          </div>
        </div>

        <div className="relative mt-14 sm:mt-20">
          <div
            aria-hidden
            className="pointer-events-none absolute left-[31px] sm:left-[39px] top-8 bottom-8 w-px bg-gradient-to-b from-navy-100 via-navy-100 to-transparent"
          />

          <ul className="space-y-6 sm:space-y-7">
            {steps.map((s, idx) => (
              <StepCard key={s.title} index={idx + 1} {...s} />
            ))}
          </ul>
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href="#plan"
            className="group inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-6 py-4 text-[15px] font-semibold text-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.55)] transition hover:bg-brand-600"
          >
            Zobacz pełny plan 50h
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  index,
  icon: Icon,
  badge,
  title,
  desc,
}: {
  index: number;
  icon: typeof Key;
  badge: string;
  title: string;
  desc: string;
}) {
  const num = String(index).padStart(2, '0');

  return (
    <li className="relative flex items-stretch gap-4 sm:gap-6">
      <div className="relative shrink-0">
        <div className="flex h-[64px] w-[64px] sm:h-[80px] sm:w-[80px] items-center justify-center rounded-2xl border border-navy-100 bg-white shadow-card">
          <Icon className="h-7 w-7 sm:h-8 sm:w-8 text-brand-500" strokeWidth={2} />
        </div>
        <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 text-[11px] font-bold text-white ring-4 ring-white">
          {num}
        </span>
      </div>

      <div className="flex-1 rounded-2xl border border-navy-100 bg-white p-5 sm:p-6 shadow-card">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500">
            Krok {num}
          </span>
          <span className="h-1 w-1 rounded-full bg-navy-200" />
          <span className="text-[12.5px] font-semibold text-brand-600">
            {badge}
          </span>
        </div>
        <h3 className="mt-1.5 text-[20px] sm:text-[22px] font-bold text-navy-900 tracking-tight">
          {title}
        </h3>
        <p className="mt-2 text-[14.5px] sm:text-[15px] leading-[1.6] text-navy-500">
          {desc}
        </p>
      </div>
    </li>
  );
}
