import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/1000020400-removebg-preview.png';

export default function Navbar() {
  return (
    <header className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 pt-5 sm:pt-6">
      <nav className="flex items-center justify-between">
        <Link to="/" className="flex items-center" aria-label="50h.pl">
          <img
            src={logo}
            alt="50h.pl"
            className="h-11 w-11 sm:h-12 sm:w-12 object-contain"
          />
        </Link>

        <Link
          to="/#plan"
          className="group inline-flex items-center gap-2 rounded-full bg-navy-700 px-4 sm:px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-navy-800"
        >
          Zacznij
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </nav>
    </header>
  );
}
