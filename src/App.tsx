import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SelectedWork from './components/SelectedWork';
import Services from './components/Services';
import Approach from './components/Approach';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <SelectedWork />
        <Services />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
