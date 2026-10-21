import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/contact/Contact';
import { Experience } from '@/components/sections/experience/Experience';
import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/projects/Projects';
import { Recognition } from '@/components/sections/Recognition';
import { Skills } from '@/components/sections/Skills';
import { Writing } from '@/components/sections/Writing';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Writing />
        <Recognition />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
