import { ArrowLeft, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ReactNode, useEffect } from 'react';
import Navbar from './Navbar';
import Footer from '../sections/Footer';

type Props = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export default function LegalPage({ title, subtitle, children }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen hero-bg flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative">
          <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-6 sm:pb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy-500 hover:text-navy-800 transition"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
              Wróć do strony głównej
            </Link>

            <div className="mt-6 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-500 shadow-soft">
                <FileText className="h-3.5 w-3.5" strokeWidth={2.5} />
                Dokument
              </span>
            </div>

            <h1 className="mt-5 text-[36px] leading-[1.08] sm:text-[48px] font-extrabold tracking-tight text-navy-900">
              {title}
            </h1>
            <p className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.65] text-navy-500 max-w-2xl">
              {subtitle}
            </p>
          </div>
        </section>

        <section className="relative pb-16 sm:pb-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
            <article className="rounded-[24px] border border-navy-100 bg-white shadow-soft px-6 sm:px-10 py-10 sm:py-14">
              <div className="text-[15px] sm:text-[16px] leading-[1.75] text-navy-700">
                {children}
              </div>

              <div className="mt-12 border-t border-navy-100 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <p className="text-[13px] text-navy-400">
                  Masz pytania? Napisz na{' '}
                  <a
                    href="mailto:kontakt@50h.pl"
                    className="font-semibold text-brand-600 hover:text-brand-700"
                  >
                    kontakt@50h.pl
                  </a>
                  .
                </p>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-navy-100 bg-white px-3.5 py-2 text-[13px] font-semibold text-navy-700 transition hover:border-brand-200 hover:text-brand-600"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.5} />
                  Powrót do strony głównej
                </Link>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
