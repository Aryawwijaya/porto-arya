import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import SectionDivider from './components/SectionDivider';

function App() {
  return (
    <div>
      <ParticleBackground />
      <Navbar />
      <main>
        <Hero />
        <SectionDivider />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Footer />
      </main>
    </div>
  );
}

export default App;
