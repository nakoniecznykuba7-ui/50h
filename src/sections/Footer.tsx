import {
  ShieldCheck,
  Check,
  Mail,
  ArrowUpRight,
  Lock,
  FileText,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/1000020400-removebg-preview.png';

const nav = [
  { label: 'Jak to działa', href: '/#how' },
  { label: 'Co dostajesz', href: '/#contents' },
  { label: 'Opinie', href: '/#proof' },
  { label: 'FAQ', href: '/#faq' },
];

type InfoLink = { label: string; to?: string; href?: string };

const info: InfoLink[] = [
  { label: 'Regulamin', to: '/regulamin' },
  { label: 'Polityka prywatności', to: '/polityka-prywatnosci' },
];

const mobileLinks: InfoLink[] = [
  ...nav.map((n) => ({ label: n.label, href: n.href })),
  ...info,
];

const trustBadges = ['Dostęp od razu', 'Bez kodowania', 'Objęte gwarancją'];

const trustLines = [
  { icon: ShieldCheck, label: 'Gwarancja działania' },
  { icon: FileText, label: 'Jasne zasady zakupu' },
  { icon: Lock, label: 'Transparentne warunki' },
];

function FooterLink({ link, className = '' }: { link: InfoLink; className?: string }) {
  const cls = `text-[13.5px] font-medium text-navy-700 transition hover:text-navy-900 ${className}`;
  if (link.to) {
    return (
      <Link to={link.to} className={cls}>
        {link.label}
      </Link>
    );
  }
  return (
    <a href={link.href} className={cls}>
      {link.label}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="relative pt-4 pb-5 sm:pt-6 sm:pb-7">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] sm:rounded-[28px] border border-navy-100 bg-white shadow-soft">
          {/* MOBILE */}
          <div className="md:hidden px-5 py-7 text-center">
            <Link to="/" className="inline-flex items-center" aria-label="50h.pl">
              <img src={logo} alt="50h.pl" className="h-12 w-12 object-contain" />
            </Link>

            <p className="mt-3 text-[13px] leading-[1.6] text-navy-500 mx-auto max-w-[300px]">
              Uporządkowany system pierwszego wdrożenia AI - od chaosu do realnego działania.
            </p>

            <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
              {trustBadges.map((b) => (
                <li
                  key={b}
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50/60 px-2 py-0.5 text-[11px] font-semibold text-emerald-700"
                >
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                  {b}
                </li>
              ))}
            </ul>

            <nav className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 max-w-[280px] mx-auto">
              {mobileLinks.map((l) => (
                <FooterLink key={l.label} link={l} className="text-center" />
              ))}
            </nav>

            <div className="mt-6 inline-flex flex-wrap justify-center gap-1.5">
              {trustLines.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50/60 px-2.5 py-1 text-[11.5px] font-semibold text-emerald-700"
                >
                  <Icon className="h-3 w-3" strokeWidth={2.6} />
                  {label}
                </span>
              ))}
            </div>

            <a
              href="mailto:kontakt@50h.pl"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white px-4 py-2 text-[13px] font-semibold text-navy-900 shadow-soft transition hover:border-brand-200 hover:text-brand-600"
            >
              <Mail className="h-3.5 w-3.5 text-brand-500" strokeWidth={2.2} />
              kontakt@50h.pl
            </a>

            <div className="mt-6 pt-4 border-t border-navy-100">
              <p className="text-[11.5px] text-navy-400">
                &copy; 2026 50h.pl &middot; All rights reserved.
              </p>
            </div>
          </div>

          {/* DESKTOP */}
          <div className="hidden md:block">
            <div className="px-6 sm:px-10 py-10 sm:py-14">
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-4">
                  <Link to="/" className="inline-flex items-center" aria-label="50h.pl">
                    <img src={logo} alt="50h.pl" className="h-14 w-14 object-contain" />
                  </Link>
                  <p className="mt-5 text-[14px] leading-[1.65] text-navy-500 max-w-sm">
                    50h to uporządkowany system pierwszego wdrożenia AI,
                    stworzony po to, żeby pomóc Ci przejść od chaosu do
                    pierwszego realnego działania.
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {trustBadges.map((b) => (
                      <li
                        key={b}
                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50/60 px-2.5 py-1 text-[11.5px] font-semibold text-emerald-700"
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-span-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500">
                    Nawigacja
                  </h4>
                  <ul className="mt-5 space-y-3">
                    {nav.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-navy-700 transition hover:text-navy-900"
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href="/#plan"
                        className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-600 transition hover:text-brand-700"
                      >
                        Zobacz plan 50h
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={2.5}
                        />
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="col-span-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500">
                    Informacje
                  </h4>
                  <ul className="mt-5 space-y-3">
                    {info.map((l) => (
                      <li key={l.label}>
                        <FooterLink link={l} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-span-4">
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500">
                    Bezpieczny zakup
                  </h4>
                  <ul className="mt-5 space-y-3">
                    {trustLines.map(({ icon: Icon, label }) => (
                      <li
                        key={label}
                        className="flex items-center gap-2.5 text-[14px] text-navy-700"
                      >
                        <span className="flex h-7 w-7 flex-none items-center justify-center rounded-lg bg-emerald-50 ring-1 ring-emerald-100">
                          <Icon
                            className="h-3.5 w-3.5 text-emerald-600"
                            strokeWidth={2.5}
                          />
                        </span>
                        {label}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="mailto:kontakt@50h.pl"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl border border-navy-100 bg-white px-3.5 py-2.5 text-[13.5px] font-semibold text-navy-900 shadow-soft transition hover:border-brand-200 hover:text-brand-600"
                  >
                    <Mail className="h-4 w-4 text-brand-500" strokeWidth={2.2} />
                    kontakt@50h.pl
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-navy-100 px-6 sm:px-10 py-5 flex flex-row items-center justify-between gap-2">
              <p className="text-[12.5px] text-navy-500">&copy; 2026 50h.pl</p>
              <p className="text-[12.5px] text-navy-400">All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
