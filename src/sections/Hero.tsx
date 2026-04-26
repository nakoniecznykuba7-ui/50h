import {
  ArrowRight,
  BadgeCheck,
  Check,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
  FileText,
  ListChecks,
  Rocket,
  Clock,
  Lock,
} from 'lucide-react';
import Navbar from '../components/Navbar';

const trustBadges = [
  { icon: BadgeCheck, label: 'Zweryfikowany system krok po kroku' },
  { icon: Zap, label: 'Bez doświadczenia' },
  { icon: Sparkles, label: 'Dla początkujących' },
  { icon: Lock, label: 'Dostęp od razu po zakupie' },
];

const benefits = [
  'Bez żadnej wiedzy',
  'Plan krok po kroku',
  'Gotowy zestaw startowy',
  'Dla osób startujących od zera',
];

export default function Hero() {
  return (
    <section className="relative">
      <Navbar />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <TrustBar />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 pt-3 sm:pt-5 pb-5 sm:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <HeroText />
          </div>
          <div className="lg:col-span-5 lg:pt-4">
            <ProductMock />
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          <GuaranteeBar />
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white/70 backdrop-blur px-3 py-2.5 sm:px-4 sm:py-3 shadow-soft">
      <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-8">
        {trustBadges.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-2 text-[12.5px] sm:text-sm text-navy-700">
            <Icon className="h-4 w-4 text-brand-500" strokeWidth={2.5} />
            <span className="font-medium">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HeroText() {
  return (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-emerald-50 px-3.5 py-1.5 text-[12.5px] font-semibold text-emerald-700">
        <ShieldCheck className="h-4 w-4" strokeWidth={2.5} />
        Zweryfikowany system startu z AI
      </div>

      <h1 className="mt-5 text-[40px] leading-[1.05] sm:text-[56px] lg:text-[64px] font-extrabold tracking-tight text-navy-900">
        Pierwszy zarobek z AI
        <br className="hidden sm:block" />{' '}
        <span className="text-brand-500">w 50h</span>
      </h1>

      <p className="mt-5 max-w-xl text-[16px] sm:text-[18px] leading-[1.6] text-navy-500">
        Dostajesz gotowy plan działania, prompty, szablony i prosty system
        wdrożenia, który prowadzi Cię od zera do pierwszego realnego testu
        rynkowego.
      </p>

      <div className="mt-7 flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-3.5">
        <a
          href="#how"
          className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-500 px-6 py-4 text-[15px] font-semibold text-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.55)] transition hover:bg-brand-600"
        >
          Zobacz jak to działa
          <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5" />
        </a>
        <a
          href="#plan"
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-navy-100 bg-white px-6 py-4 text-[15px] font-semibold text-navy-700 shadow-soft transition hover:border-navy-200"
        >
          Sprawdź plan 50h
        </a>
      </div>

      <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 max-w-xl w-full justify-items-center sm:justify-items-start lg:justify-items-start">
        {benefits.map((b) => (
          <li key={b} className="flex items-center gap-2.5 text-[15px] text-navy-700">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 ring-1 ring-emerald-200">
              <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={3} />
            </span>
            <span className="font-medium">{b}</span>
          </li>
        ))}
      </ul>

      <SocialProof />
    </div>
  );
}

function SocialProof() {
  const initials = ['A', 'M', 'K', 'P'];
  return (
    <div className="mt-8 w-full max-w-xl flex flex-col sm:flex-row items-center sm:items-center justify-center lg:justify-start gap-4 border-t border-navy-100 pt-5">
      <div className="flex -space-x-2">
        {initials.map((i, idx) => {
          const tones = [
            'bg-brand-500',
            'bg-navy-700',
            'bg-brand-600',
            'bg-navy-800',
          ];
          return (
            <span
              key={i}
              className={`flex h-9 w-9 items-center justify-center rounded-full text-white text-[12px] font-bold leading-none ring-2 ring-white ${tones[idx]}`}
              style={{ zIndex: 10 - idx }}
            >
              {i}
            </span>
          );
        })}
      </div>
      <div className="flex flex-col items-center sm:items-start">
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="text-sm font-semibold text-navy-900">4,8/5</span>
        </div>
        <span className="text-[12.5px] text-navy-500">
          na podstawie opinii uczestników
        </span>
      </div>
    </div>
  );
}

function ProductMock() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-6 rounded-[32px] bg-gradient-to-br from-brand-500/10 via-transparent to-transparent blur-2xl" />

      <div className="relative rounded-3xl border border-navy-100 bg-white shadow-cardLg overflow-hidden">
        <div className="flex items-center justify-between border-b border-navy-100 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 text-[11px] font-semibold text-navy-500">
            <Lock className="h-3 w-3" strokeWidth={2.5} />
            panel.50h.pl
          </div>
          <div className="w-10" />
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">
                Plan 50h
              </div>
              <div className="mt-1 text-[17px] font-bold text-navy-900">
                Od startu do pierwszego testu
              </div>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
              AI
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-navy-50/60 p-4">
            <div className="flex items-center justify-between text-[12px] font-semibold text-navy-500">
              <span>Postęp</span>
              <span className="text-brand-700">18 / 50 h</span>
            </div>
            <div className="mt-2 h-2 w-full rounded-full bg-white">
              <div className="h-2 rounded-full bg-brand-500" style={{ width: '36%' }} />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2 text-center">
              {['Start', 'Fundament', 'Oferta', 'Test'].map((s, i) => (
                <div
                  key={s}
                  className={`rounded-lg py-1.5 text-[11px] font-semibold ${
                    i <= 1
                      ? 'bg-brand-500 text-white'
                      : 'bg-white text-navy-500 ring-1 ring-navy-100'
                  }`}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {[
              { icon: FileText, label: 'Prompt pack • 42 gotowe prompty', meta: 'Pakiet' },
              { icon: ListChecks, label: 'Checklista startowa', meta: '12 kroków' },
              { icon: Rocket, label: 'Szybki start: pierwszy test', meta: 'Szablon' },
            ].map(({ icon: Icon, label, meta }) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-xl border border-navy-100 bg-white px-3.5 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <Icon className="h-4.5 w-4.5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <div className="text-[13px] font-semibold text-navy-900">{label}</div>
                    <div className="text-[11px] text-navy-500">Dostępne w panelu</div>
                  </div>
                </div>
                <span className="rounded-full bg-navy-50 px-2 py-0.5 text-[10.5px] font-semibold text-navy-500">
                  {meta}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-emerald-50/70 px-3.5 py-2.5 ring-1 ring-emerald-100">
            <div className="flex items-center gap-2 text-[12.5px] font-semibold text-emerald-700">
              <ShieldCheck className="h-4 w-4" strokeWidth={2.5} />
              System zweryfikowany
            </div>
            <span className="text-[11px] font-medium text-emerald-700/80">
              14 dni gwarancji
            </span>
          </div>
        </div>
      </div>

      <FloatingBadge className="floaty -left-3 sm:-left-5 top-8" icon={Clock} label="Plan 50h" tone="brand" />
      <FloatingBadge
        className="floaty-delay -right-3 sm:-right-4 top-24 sm:top-28"
        icon={Sparkles}
        label="Prompt pack"
        tone="white"
      />
      <FloatingBadge
        className="floaty-delay-2 -left-2 sm:-left-4 bottom-24"
        icon={ListChecks}
        label="Checklista startowa"
        tone="white"
      />
      <FloatingBadge
        className="floaty -right-2 sm:-right-3 -bottom-3"
        icon={FileText}
        label="Gotowe szablony"
        tone="navy"
      />
    </div>
  );
}

function FloatingBadge({
  className = '',
  icon: Icon,
  label,
  tone = 'white',
}: {
  className?: string;
  icon: typeof Clock;
  label: string;
  tone?: 'white' | 'brand' | 'navy';
}) {
  const styles =
    tone === 'brand'
      ? 'bg-brand-500 text-white border-brand-600'
      : tone === 'navy'
      ? 'bg-navy-700 text-white border-navy-800'
      : 'bg-white text-navy-900 border-navy-100';

  return (
    <div
      className={`absolute hidden sm:inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] font-semibold shadow-card ${styles} ${className}`}
    >
      <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
      {label}
    </div>
  );
}

function GuaranteeBar() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-card">
      <div className="absolute inset-y-0 left-0 w-1.5 bg-emerald-400" />
      <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-6 px-5 py-6 sm:px-8 sm:py-7">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
            <ShieldCheck className="h-6 w-6" strokeWidth={2.3} />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-100">
                Gwarancja
              </span>
              <span className="text-[11.5px] font-semibold text-navy-500">
                Bezpieczny zakup
              </span>
            </div>
            <h3 className="mt-1.5 text-[18px] sm:text-[20px] font-bold text-navy-900 leading-snug">
              14 dni gwarancji.
            </h3>
            <p className="mt-1 max-w-2xl text-[14px] sm:text-[15px] leading-[1.55] text-navy-500">
              Jeśli wdrożysz system i nie zadziała on w Twoim przypadku, możesz
              ubiegać się o zwrot pieniędzy.
            </p>
            <a
              href="#plan"
              className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-600 hover:text-brand-700"
            >
              Zobacz zasady gwarancji
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="md:ml-auto md:max-w-xs rounded-2xl bg-navy-50/60 px-4 py-3 text-[12px] leading-[1.55] text-navy-500">
          <span className="font-semibold text-navy-800">50h</span> oznacza czas
          realnej pracy z systemem. Efekty zależą od wdrożenia, rynku i jakości
          działania.
        </div>
      </div>
    </div>
  );
}
