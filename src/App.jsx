import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Prestations from './pages/Prestations';
import Bungalows from './pages/Bungalows';
import Contact from './pages/Contact';
import ScrollToTop from './components/layout/ScrollToTop'; // Ajoute l'import

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
        {/* La Navbar reste fixe en haut sur toutes les pages */}
        <Navbar />
        
        {/* Le routeur choisit quel composant/page charger */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/prestations" element={<Prestations />} />
            <Route path="/bungalows" element={<Bungalows />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        {/* Le Footer reste fixe en bas sur toutes les pages */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;