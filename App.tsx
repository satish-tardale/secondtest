
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import DevoteeCorner from './components/DevoteeCorner';
import Donate from './components/Donate';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <WhatWeDo />
        <DevoteeCorner />
        <Donate />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
