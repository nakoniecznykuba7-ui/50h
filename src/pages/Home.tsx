import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../sections/Hero';
import HowItWorks from '../sections/HowItWorks';
import Comparison from '../sections/Comparison';
import Contents from '../sections/Contents';
import Proof from '../sections/Proof';
import Pricing from '../sections/Pricing';
import Faq from '../sections/Faq';
import Footer from '../sections/Footer';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen hero-bg">
      <Hero />
      <HowItWorks />
      <Comparison />
      <Contents />
      <Proof />
      <Pricing />
      <Faq />
      <Footer />
    </div>
  );
}
