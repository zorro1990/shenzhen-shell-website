import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Business from './sections/Business';
import Equipment from './sections/Equipment';
import Honors from './sections/Honors';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Business />
        <Equipment />
        <Honors />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
