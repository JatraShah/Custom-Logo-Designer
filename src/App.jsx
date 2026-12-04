import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './common/navbar';
import Footer from './common/footer';
import Home from './pages/home';
import AboutPage from './pages/about';
import ContactPage from './pages/contact';
import FaqPage from './pages/faq';
import Portfolio1 from './pages/portfolio1';
import PricingPage from './pages/pricing';
import StartProject from './pages/start.project';

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      requestAnimationFrame(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="/faqs" element={<FaqPage />} />
        <Route path="/portfolio" element={<Portfolio1 />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/start-a-project" element={<StartProject />} />
      </Routes>
      <Footer />
    </>
  );
}
