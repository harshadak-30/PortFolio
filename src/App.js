import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Education from './components/Education';
import Services from './components/Services';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [showRest, setShowRest] = useState(false);

  return (
    <div className="bg-white text-black font-sans">
      <Navbar />
      <Home onShowRest={() => setShowRest(true)} showRest={showRest} />
      {showRest && (
        <>
          <About />
          <Education />
          <Services />
          <Projects />
          <Resume />
          <Gallery />
          <Contact />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
