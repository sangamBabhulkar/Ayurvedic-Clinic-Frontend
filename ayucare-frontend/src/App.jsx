import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Diet from './pages/Diet';
import Doctors from './pages/Doctors';
import Contact from './pages/Contact';
import AyurvedicServices from './pages/AyurvedicServices';
import CosmeticServices from './pages/CosmeticServices';
import Testimonials from './pages/Testimonials';
import Product from './pages/Product';
import About from './pages/About';
import Blogs from './pages/Blogs';
import Photos from './pages/Photos';

function App() {
  return (
    <Router>
      <Navbar />

      <div style={{ width: '100%', minHeight: '85vh', backgroundColor: '#f9fafb' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services/ayurvedic" element={<AyurvedicServices />} />
          <Route path="/services/cosmetic-hair" element={<CosmeticServices />} />
          <Route path="/diet" element={<Diet />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/photos" element={<Photos />} />
          <Route path="/product" element={<Product />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      <Footer />
    </Router>
  );
}

export default App;