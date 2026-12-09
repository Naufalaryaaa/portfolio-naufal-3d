import React, { useCallback, useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import CharacterScene3D from './components/CharacterScene3D';
import Hero from './components/Hero';
import About from './components/About';
import WhatIDo from './components/WhatIDo';
import Timeline from './components/Timeline';
import Portfolio from './components/Portfolio';
import TechStack3D from './components/TechStack3D';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#0E1730]">
      <LoadingScreen onComplete={handleLoadComplete} />
      <Cursor />
      <Navbar />

      {/* Persistent scroll-choreographed 3D developer character & desk (Hero -> About -> What I Do) */}
      <CharacterScene3D isLoaded={isLoaded} />

      <main>
        <Hero isLoaded={isLoaded} />
        <About />
        <WhatIDo />
        <div className="relative z-20 bg-[#F7F9FC]">
          <Timeline />
          <Portfolio />
          <TechStack3D />
          <Contact />
        </div>
      </main>
      <div className="relative z-20 bg-[#F7F9FC]">
        <Footer />
      </div>
    </div>
  );
}

export default App;
