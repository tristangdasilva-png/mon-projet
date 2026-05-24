import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header, { TrustBar, StickyMobileCTA } from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Reviews from './components/Reviews';
import Process, { WhyChooseUs } from './components/Process';
import FAQ from './components/FAQ';
import Contact, { FinalCTA } from './components/Contact';
import Footer from './components/Footer';
import './index.css';

function HomePage() {
  return (
    <div className="app">
      <Header />
      <TrustBar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Process />
        <Reviews />
        <FinalCTA />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </Router>
  );
}

export default App;
