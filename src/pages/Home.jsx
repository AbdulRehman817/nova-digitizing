import Hero from '../sections/Hero';
import Features from '../sections/Features';
import Solutions from '../sections/Solutions';
import CoreServices from '../sections/CoreServices';
import PortfolioSection from '../sections/PortfolioSection';
import Process from '../sections/Process';
import Testimonials from '../sections/Testimonials';
import BottomCTA from '../sections/BottomCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Solutions />
      <CoreServices />
      <PortfolioSection />
      <Process />
      <Testimonials />
      <BottomCTA />
    </>
  );
}
