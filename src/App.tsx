import { AnimatedBackground } from './components/AnimatedBackground';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Tech } from './components/Tech';
import { Contact } from './components/Contact';
import { ScrollProgress } from './components/ScrollProgress';

export default function App() {
  return (
    <div className="relative">
      <AnimatedBackground />
      <ScrollProgress />
      <Header />
      
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Tech />
        <Contact />
      </main>
    </div>
  );
}
