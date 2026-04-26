import {
  Map,
  Wand2,
  FileText,
  ListChecks,
  Compass,
  RefreshCw,
  Check,
} from 'lucide-react';

const trustBadges = [
  'Dostęp od razu',
  'Dla początkujących',
  'Bez kodowania',
  'Uporządkowany system',
];

const cards = [
  {
    icon: Map,
    title: 'Plan 50h krok po kroku',
    desc: 'Jasna ścieżka działania rozpisana etapami, bez chaosu i zgadywania.',
  },
  {
    icon: Wand2,
    title: 'Prompt pack',
    desc: 'Gotowe prompty, które przyspieszają start i ułatwiają wdrożenie.',
  },
  {
    icon: FileText,
    title: 'Szablony wiadomości i ofert',
    desc: 'Przykładowe formaty komunikacji i działań, które oszczędzają czas.',
  },
  {
    icon: ListChecks,
    title: 'Checklista wdrożenia',
    desc: 'Lista zadań do wykonania, żeby nic ważnego nie zostało pominięte.',
  },
  {
    icon: Compass,
    title: 'Model startu dla początkujących',
    desc: 'Prosty sposób wejścia dla osób, które nie chcą zaczynać od rzeczy technicznych.',
  },
  {
    icon: RefreshCw,
    title: 'Aktualizowane materiały',
    desc: 'System rozwijany i porządkowany na bazie praktycznych wniosków.',
  },
];

export default function Contents() {
  return (
    <section id="contents" className="relative py-6 sm:py-9">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-500 shadow-soft">
            Zawartość
          </span>
          <h2 className="mt-5 text-[36px] leading-[1.05] sm:text-[52px] font-extrabold tracking-tight text-navy-900">
            Co dokładnie dostajesz{' '}
            <span className="text-brand-500">w środku.</span>
          </h2>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-navy-500">
            Zero lania wody. Tylko elementy potrzebne do pierwszego działania.
          </p>
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {trustBadges.map((b) => (
            <li
              key={b}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-white px-3 py-1.5 text-[12.5px] font-semibold text-navy-800 shadow-soft"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100">
                <Check className="h-2.5 w-2.5 text-emerald-600" strokeWidth={4} />
              </span>
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {cards.map((c, i) => (
            <ContentCard key={c.title} index={i + 1} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ContentCard({
  index,
  icon: Icon,
  title,
  desc,
}: {
  index: number;
  icon: typeof Map;
  title: string;
  desc: string;
}) {
  const num = String(index).padStart(2, '0');
  return (
    <div className="group relative rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-cardLg">
      <div className="flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition group-hover:bg-brand-500 group-hover:text-white group-hover:ring-brand-500">
          <Icon className="h-6 w-6" strokeWidth={2} />
        </span>
        <span className="text-[11px] font-bold tracking-[0.14em] text-navy-200">
          {num}
        </span>
      </div>
      <h3 className="mt-5 text-[17px] sm:text-[18px] font-bold text-navy-900 tracking-tight">
        {title}
      </h3>
      <p className="mt-2 text-[14.5px] leading-[1.6] text-navy-500">{desc}</p>
    </div>
  );
}
