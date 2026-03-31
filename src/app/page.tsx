import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import About from '@/components/sections/About';
import Programs from '@/components/sections/Programs';
import Transformation from '@/components/sections/Transformation';
import Trainers from '@/components/sections/Trainers';
import Plans from '@/components/sections/Plans';
import Gallery from '@/components/sections/Gallery';
import Reviews from '@/components/sections/Reviews';
import CTA from '@/components/sections/CTA';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Stats />
        <About />
        <Programs />
        <Transformation />
        <Trainers />
        <Plans />
        <Gallery />
        <Reviews />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
