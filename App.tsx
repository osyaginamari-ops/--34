import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import WhyUs from './sections/WhyUs';
import Directions from './sections/Directions';
import Bestsellers from './sections/Bestsellers';
import HowItWorks from './sections/HowItWorks';
import SeasonMap from './sections/SeasonMap';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#FDF8F3]">
      <Navigation />
      <main>
        <Hero />
        <section id="why-us">
          <WhyUs />
        </section>
        <section id="directions">
          <Directions />
        </section>
        <section id="tours">
          <Bestsellers />
        </section>
        <section id="how-it-works">
          <HowItWorks />
        </section>
        <section id="seasons">
          <SeasonMap />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
