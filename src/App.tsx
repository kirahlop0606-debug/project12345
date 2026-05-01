import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import House from './components/House';
import Amenities from './components/Amenities';
import Rules from './components/Rules';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  // Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      setIsDark(true);
      document.body.classList.add('dark-theme');
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <>
      <Header isDark={isDark} onThemeToggle={toggleTheme} />
      <Hero onBookingOpen={() => setBookingOpen(true)} />
      <About />
      <House />
      <Amenities />
      <Rules />
      <Gallery />
      <Contact />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <Footer />
    </>
  );
}
