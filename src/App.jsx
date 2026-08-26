import React from 'react';
import Layout from './components/layout/Layout';
import Navbar from './components/layout/Navbar';
import  StatCard from '/components/data/StatCard'; 

import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Certifications from './components/sections/Certifications';
import Experience from './components/sections/Experience';
import Services from './components/sections/Services';
import Contact from './components/sections/Contact';
import './App.css';
import './index.css';
import './styles/globals.css';
import './styles/animations.css';
import './styles/theme.css';


function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Experience />
      <Services />
      <Contact />
    </Layout>
  );
}

export default App;