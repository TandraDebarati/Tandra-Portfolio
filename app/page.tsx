import { Hero } from '@/components/Hero';
import { Navbar } from '@/components/Navbar';
import { AboutMe } from '@/components/AboutMe';
import { Projects } from '@/components/Projects';
import { Experience } from '@/components/Experience';
import { Skills } from '@/components/Skills';
import { Footer } from '@/components/Footer';
import { SocialButtons } from '@/components/SocialButtons';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <AboutMe />
      <Projects />
      <Experience />
      <Skills />
      <SocialButtons />
      <Footer />
    </main>
  );
}
