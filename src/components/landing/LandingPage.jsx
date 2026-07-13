/**
 * LandingPage — Composes all landing sections.
 * Renders Navbar at top, Footer at bottom, all sections in between.
 */
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';
import Hero from './Hero';
import SocialProof from './SocialProof';
import Features from './Features';
import ProductShowcase from './ProductShowcase';
import HowItWorks from './HowItWorks';
import Benefits from './Benefits';
import Statistics from './Statistics';
import Testimonials from './Testimonials';
import Pricing from './Pricing';
import FAQ from './FAQ';
import FinalCTA from './FinalCTA';

export function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <ProductShowcase />
        <HowItWorks />
        <Benefits />
        <Statistics />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export default LandingPage;
