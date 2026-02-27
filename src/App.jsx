import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/layout/Header/Header';
import Footer from './components/layout/Footer/Footer';
import Home from './components/pages/Home/Home';
import Biography from './components/pages/Biography/Biography';
import Research from './components/pages/Research/Research';
import Awards from './components/pages/Awards/Awards';
import Works from './components/pages/Works/Works';
import Gallery from './components/pages/Gallery/Gallery';
import './App.css'; // Optional wrapper styles if needed

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="app-container">
      <ScrollToTop />
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/biography" element={<Biography />} />
          <Route path="/research" element={<Research />} />
           <Route path="/awards" element={<Awards />} />
          <Route path="/works" element={<Works />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
