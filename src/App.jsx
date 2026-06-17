import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CompressionTool from './components/CompressionTool';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CompressionTool />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}
