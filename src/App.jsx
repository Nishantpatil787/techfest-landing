import Nav from './components/Nav';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Events from './components/Events';
import Stats from './components/Stats';
import WhyTechfest from './components/WhyTechfest';
import Experience from './components/Experience';
import Campus from './components/Campus';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { useScrollProgress } from './hooks/useScrollProgress';

export default function App() {
  const { progress, isScrolled } = useScrollProgress();

  return (
    <>
      <ScrollProgress progress={progress} />
      <Nav isScrolled={isScrolled} />
      <main>
        <Hero />
        <Intro />
        <Events />
        <Stats />
        <WhyTechfest />
        <Experience />
        <Campus />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
