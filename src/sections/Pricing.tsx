import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Check,
  FileText,
  Lightbulb,
  Lock,
  MessageSquare,
  PlayCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
  Clock,
  RefreshCw,
} from 'lucide-react';

const features = [
  { icon: Check, label: 'X' },
  { icon: Sparkles, label: 'X' },
  { icon: ShieldCheck, label: 'X' },
  { icon: Rocket, label: 'X' },
  { icon: FileText, label: 'X' },
  { icon: MessageSquare, label: 'X' },
  { icon: PlayCircle, label: 'X' },
  { icon: Star, label: 'X' },
  { icon: BarChart3, label: 'X' },
  { icon: Zap, label: 'X' },
];

const trustChips = [
  { icon: Lock, label: 'Bezpieczny zakup' },
  { icon: BadgeCheck, label: 'Zweryfikowane opinie' },
  { icon: Clock, label: 'Dostęp natychmiastowy' },
  { icon: RefreshCw, label: 'Aktualizowane materiały' },
  { icon: ShieldCheck, label: 'Jednorazowa płatność' },
];

export default function Pricing() {
  return (
    <section id="plan" className="relative py-10 sm:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-20 mx-auto h-[420px] max-w-5xl rounded-[56px] bg-gradient-to-br from-brand-500/10 via-transparent to-emerald-300/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[36px] leading-[1.05] sm:text-[52px] font-extrabold tracking-tight text-navy-900">
            Wybierz plan startu{' '}
            <span className="text-brand-500">z 50h.</span>
          </h2>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-navy-500">
            Jeden uporządkowany system, który prowadzi Cię od zera do pierwszego
            realnego działania z użyciem AI.
          </p>
        </div>

        <div className="relative mt-12 sm:mt-16">
          <div className="absolute -inset-px rounded-[28px] bg-gradient-to-br from-brand-500/30 via-brand-500/10 to-emerald-300/20 blur-[2px]" />

          <div className="relative rounded-[28px] border border-navy-100 bg-white shadow-cardLg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-navy-100 p-6 sm:p-10 text-center lg:text-left">
                <h3 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight text-navy-900">
                  X
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-navy-500">
                  X — krótki opis oferty, który pokazuje jasno co otrzymujesz i
                  jaki problem rozwiązuje ten plan.
                </p>

                <div className="mt-7 flex items-end justify-center lg:justify-start gap-2">
                  <span className="text-[48px] sm:text-[56px] leading-none font-extrabold tracking-tight text-navy-900">
                    X
                  </span>
                  <span className="pb-2 text-[13.5px] font-semibold text-navy-500">
                    jednorazowo
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11.5px] font-semibold text-emerald-700 ring-1 ring-emerald-100">
                    <Check className="h-3 w-3" strokeWidth={3} />
                    Bez abonamentu
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[11.5px] font-semibold text-brand-700 ring-1 ring-brand-100">
                    <Lock className="h-3 w-3" strokeWidth={3} />
                    Dostęp od razu
                  </span>
                </div>

                <div className="mt-7 grid grid-cols-3 gap-2.5">
                  <TrustMiniCard
                    icon={Users}
                    top="+500"
                    label="opinii"
                    tone="navy"
                  />
                  <TrustMiniCard
                    icon={Star}
                    top="4,8/5"
                    label="średnia"
                    tone="amber"
                  />
                  <TrustMiniCard
                    icon={TrendingUp}
                    top="78%"
                    label=">300 zł / 50h"
                    tone="emerald"
                  />
                </div>

                <div className="mt-7 hidden lg:block">
                  <CtaBlock />
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 text-center lg:text-left">
                <div className="flex flex-col items-center gap-3 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500">
                      Co zawiera oferta
                    </span>
                    <h4 className="mt-1.5 text-[18px] sm:text-[20px] font-bold text-navy-900 tracking-tight">
                      10 elementów wartości.
                    </h4>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[11.5px] font-semibold text-brand-700 ring-1 ring-brand-100">
                    <Lightbulb className="h-3.5 w-3.5" strokeWidth={2.8} />
                    Wszystko w jednym miejscu
                  </span>
                </div>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  {features.map((f, i) => (
                    <FeatureItem
                      key={i}
                      icon={f.icon}
                      label={f.label}
                      index={i + 1}
                    />
                  ))}
                </ul>

                <GuaranteeBox />

                <div className="mt-7 lg:hidden">
                  <CtaBlock />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {trustChips.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-white px-3 py-1.5 text-[12px] font-semibold text-navy-700 shadow-soft"
            >
              <Icon className="h-3.5 w-3.5 text-brand-500" strokeWidth={2.5} />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustMiniCard({
  icon: Icon,
  top,
  label,
  tone,
}: {
  icon: typeof Users;
  top: string;
  label: string;
  tone: 'navy' | 'amber' | 'emerald';
}) {
  const styles = {
    navy: {
      ring: 'ring-navy-100',
      iconBg: 'bg-navy-50 text-navy-700',
    },
    amber: {
      ring: 'ring-amber-100',
      iconBg: 'bg-amber-50 text-amber-600',
    },
    emerald: {
      ring: 'ring-emerald-100',
      iconBg: 'bg-emerald-50 text-emerald-700',
    },
  }[tone];

  return (
    <div
      className={`flex flex-col items-center gap-2 rounded-2xl bg-white p-3 ring-1 shadow-soft text-center lg:items-start lg:text-left ${styles.ring}`}
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-lg ${styles.iconBg}`}
      >
        <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
      </span>
      <div>
        <div className="text-[14.5px] font-extrabold text-navy-900 leading-none">
          {top}
        </div>
        <div className="mt-1 text-[10.5px] font-semibold uppercase tracking-wider text-navy-500">
          {label}
        </div>
      </div>
    </div>
  );
}

function FeatureItem({
  icon: Icon,
  label,
  index,
}: {
  icon: typeof Check;
  label: string;
  index: number;
}) {
  return (
    <li className="flex items-center gap-3 rounded-xl border border-navy-100 bg-white px-3.5 py-2.5 transition hover:border-brand-100 hover:bg-brand-50/30">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 ring-1 ring-brand-100">
        <Icon className="h-4 w-4" strokeWidth={2.3} />
      </span>
      <span className="flex items-center gap-2 text-[14px] font-semibold text-navy-900">
        <span className="text-[10.5px] font-bold text-navy-400">
          {String(index).padStart(2, '0')}
        </span>
        {label}
      </span>
    </li>
  );
}

function GuaranteeBox() {
  return (
    <div className="mt-7 relative overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50/80 to-white p-5 sm:p-6">
      <div className="absolute inset-y-0 left-0 w-1 bg-emerald-400" />
      <div className="flex flex-col items-center gap-4 text-center lg:flex-row lg:items-start lg:text-left">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white ring-1 ring-emerald-100 text-emerald-600 shadow-soft">
          <ShieldCheck className="h-5 w-5" strokeWidth={2.3} />
        </span>
        <div>
          <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <h5 className="text-[16px] sm:text-[17px] font-bold text-navy-900 tracking-tight">
              Gwarancja działania systemu
            </h5>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-100">
              14 dni
            </span>
          </div>
          <p className="mt-2 text-[13.5px] leading-[1.6] text-navy-500">
            Jeśli wdrożysz system i nie zadziała on w Twoim przypadku, możesz
            ubiegać się o zwrot pieniędzy zgodnie z zasadami gwarancji.
          </p>
          <a
            href="#plan"
            className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-emerald-700 hover:text-emerald-800"
          >
            Zobacz zasady gwarancji
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

function CtaBlock() {
  return (
    <div>
      <a
        href="#plan"
        className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-500 px-6 py-4 text-[15.5px] font-bold text-white shadow-[0_14px_40px_-14px_rgba(37,99,235,0.65)] transition hover:bg-brand-600"
      >
        Dołącz teraz
        <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5" />
      </a>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[12px] font-medium text-navy-500">
        <span className="inline-flex items-center gap-1">
          <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={3} />
          Dostęp od razu po zakupie
        </span>
        <span className="inline-flex items-center gap-1">
          <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={3} />
          Bez kodowania
        </span>
        <span className="inline-flex items-center gap-1">
          <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={3} />
          Objęte gwarancją
        </span>
      </div>
    </div>
  );
}
