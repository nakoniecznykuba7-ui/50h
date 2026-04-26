import { Users, Star, CalendarCheck, ShieldCheck, Quote, Image as ImageIcon } from 'lucide-react';
import result1 from '../assets/Screenshot_20260426_114231_Instagram.jpg';
import result2 from '../assets/Screenshot_20260426_114818_Instagram.jpg';
import result3 from '../assets/Screenshot_20260426_115523_Instagram.jpg';
import result4 from '../assets/Screenshot_20260426_114436_Instagram.jpg';
import result5 from '../assets/Screenshot_20260426_115259_Instagram.jpg';
import result6 from '../assets/Screenshot_20260426_115853_Instagram.jpg';

const stats = [
  {
    icon: Users,
    value: '500+',
    label: 'osób przetestowało system',
    sub: 'Dane z ankiet uczestników',
  },
  {
    icon: Star,
    value: '4,8 / 5',
    label: 'średnia opinii',
    sub: 'Zweryfikowane opinie',
    highlight: true,
  },
  {
    icon: CalendarCheck,
    value: '14 dni',
    label: 'do pierwszego wdrożenia',
    sub: 'Aktualizowane regularnie',
  },
];

const testimonials = [
  {
    badge: 'Bez doświadczenia',
    quote:
      'Największa różnica? W końcu wiedziałem, co zrobić najpierw, zamiast tylko oglądać materiały.',
    context: 'Wcześniej zbierałem kursy, ale nigdy nie zaczynałem.',
    name: 'Michał K.',
  },
  {
    badge: 'Student',
    quote:
      'To nie było techniczne. Po prostu realizowałam plan krok po kroku.',
    context: 'W kilkanaście dni przeszłam od zera do pierwszego działania.',
    name: 'Ola W.',
  },
  {
    badge: 'Pierwszy klient',
    quote:
      'Po raz pierwszy miałem uporządkowany proces, a nie losowe próby.',
    context: 'Pierwszy realny test rynkowy zrobiłem w 3. tygodniu.',
    name: 'Tomasz R.',
  },
];

type ResultItem = {
  image?: string;
  alt?: string;
  fit?: 'cover' | 'contain';
};

const results: ResultItem[] = [
  { image: result1, alt: 'Pierwsza sprzedaż klienta po ok. 13h od startu - 149,99 zł' },
  { image: result2, alt: 'Zamówienie klienta na 629,95 zł' },
  { image: result3, alt: 'Sprzedaż klienta 359,97 zł pod koniec dnia' },
  { image: result4, alt: 'Wynik klienta 50h' },
  { image: result5, alt: 'Wynik klienta 50h' },
  { image: result6, alt: 'Wynik klienta 50h' },
];

export default function Proof() {
  return (
    <section id="proof" className="relative py-6 sm:py-9">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-500 shadow-soft">
            Dowody
          </span>
          <h2 className="mt-5 text-[36px] leading-[1.05] sm:text-[52px] font-extrabold tracking-tight text-navy-900">
            Konkretne dane,{' '}
            <span className="text-brand-500">realne osoby.</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        <div className="mt-20">
          <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500">
                Opinie
              </span>
              <h3 className="mt-2 text-[24px] sm:text-[30px] font-bold text-navy-900 tracking-tight">
                Słowa osób, które weszły w system.
              </h3>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-white px-3 py-1.5 text-[12px] font-semibold text-emerald-700 shadow-soft">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.5} />
              Zweryfikowane
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>

        <div className="mt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700 shadow-soft">
              <ShieldCheck className="h-3 w-3" strokeWidth={3} />
              Realne wyniki
            </span>
            <h3 className="mt-5 text-[28px] sm:text-[40px] leading-[1.1] font-extrabold tracking-tight text-navy-900">
              Przykładowe wyniki{' '}
              <span className="text-brand-500">naszych klientów.</span>
            </h3>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-navy-500">
              Poniżej znajdują się przykładowe efekty i rezultaty osiągnięte
              przez użytkowników systemu 50h. W tym miejscu będziemy prezentować
              realne screeny i materiały od klientów.
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {results.map((item, i) => (
              <ResultCard key={i} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  icon: Icon,
  value,
  label,
  sub,
  highlight,
}: {
  icon: typeof Users;
  value: string;
  label: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`relative rounded-3xl border bg-white p-6 sm:p-7 shadow-card ${
        highlight ? 'border-brand-200' : 'border-navy-100'
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ${
            highlight
              ? 'bg-brand-50 text-brand-600 ring-brand-100'
              : 'bg-navy-50 text-navy-700 ring-navy-100'
          }`}
        >
          <Icon className="h-5 w-5" strokeWidth={2} />
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
          <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.5} />
          Verified
        </span>
      </div>
      <div className="mt-6 text-[40px] sm:text-[44px] font-extrabold leading-none text-navy-900 tracking-tight">
        {value}
      </div>
      <div className="mt-2 text-[15px] text-navy-700 font-medium">{label}</div>
      <div className="mt-4 border-t border-navy-100 pt-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-navy-500">
        {sub}
      </div>
    </div>
  );
}

function TestimonialCard({
  badge,
  quote,
  context,
  name,
}: {
  badge: string;
  quote: string;
  context: string;
  name: string;
}) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2);

  return (
    <figure className="relative rounded-3xl border border-navy-100 bg-white p-6 sm:p-7 shadow-card flex flex-col">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-600 ring-1 ring-brand-100">
          {badge}
        </span>
        <Quote className="h-6 w-6 text-navy-100" strokeWidth={2} />
      </div>

      <blockquote className="mt-5 text-[15.5px] leading-[1.6] text-navy-900 font-medium">
        &ldquo;{quote}&rdquo;
      </blockquote>

      <p className="mt-3 text-[13.5px] leading-[1.55] text-navy-500">
        {context}
      </p>

      <figcaption className="mt-6 pt-5 border-t border-navy-100 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-navy-500 to-navy-700 text-[12px] font-bold text-white">
          {initials}
        </span>
        <div>
          <div className="text-[14px] font-semibold text-navy-900">{name}</div>
          <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
            <ShieldCheck className="h-3 w-3" strokeWidth={2.8} />
            Zweryfikowana opinia
          </div>
        </div>
      </figcaption>
    </figure>
  );
}

function ResultCard({ item }: { item: ResultItem }) {
  const { image, alt, fit = 'cover' } = item;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft transition hover:border-brand-200 hover:shadow-card">
      <div className="relative aspect-square w-full">
        {image ? (
          <img
            src={image}
            alt={alt ?? 'Wynik klienta'}
            loading="lazy"
            className={`absolute inset-0 h-full w-full ${
              fit === 'contain' ? 'object-contain p-3 bg-white' : 'object-cover'
            }`}
          />
        ) : (
          <>
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(135deg,#f8fafc_0%,#eef2f7_100%)]"
            />
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.5] [background-image:linear-gradient(to_right,rgba(15,28,63,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,28,63,0.05)_1px,transparent_1px)] [background-size:22px_22px]"
            />

            <div className="relative flex h-full flex-col items-center justify-center gap-3 px-5 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white ring-1 ring-navy-100 shadow-soft">
                <ImageIcon className="h-5 w-5 text-navy-400" strokeWidth={2} />
              </span>
              <p className="text-[13px] font-semibold text-navy-500">
                Miejsce na wynik klienta
              </p>
              <span className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-navy-400 ring-1 ring-navy-100">
                Wkrótce
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
