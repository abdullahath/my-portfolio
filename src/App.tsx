import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-obsidian-950 text-zinc-100 selection:bg-glint-neon selection:text-obsidian-950 font-sans antialiased">
      {/* Floating Header */}
      <Header />

      {/* Main Sections */}
      <main>
        {/* Home / Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Services Section */}
        <Services />

        {/* Portfolio Showcase Grid & Dynamic Uploader */}
        <Portfolio />

        {/* Contact & Custom Brief Builder Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
