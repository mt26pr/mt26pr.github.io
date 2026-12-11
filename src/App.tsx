import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { BackgroundFX } from './components/BackgroundFX';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Homelab } from './components/Homelab';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Stack } from './components/Stack';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-electric focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <BackgroundFX />
      <Navbar />
      <main id="main" className="relative overflow-x-clip">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Homelab />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
