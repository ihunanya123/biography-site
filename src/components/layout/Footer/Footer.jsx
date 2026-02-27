import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [location, setLocation] = useState('Fetching location...');

  useEffect(() => {
    // Timer for current time
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Geolocation retrieval
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            // Simple reverse geocoding using a free open API (Nominatim)
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10`);
            const data = await response.json();
            if (data && data.address) {
              const city = data.address.city || data.address.town || data.address.village || 'Unknown City';
              const country = data.address.country || '';
              setLocation(`${city}, ${country}`);
            } else {
              setLocation(`Lat: ${latitude.toFixed(2)}, Lon: ${longitude.toFixed(2)}`);
            }
          } catch {
            setLocation('Location access allowed, but unable to resolve name.');
          }
        },
        (error) => {
          let errorMessage = 'Location unavailable';
          if (error.code === 1) errorMessage = 'Location access denied';
          if (error.code === 2) errorMessage = 'Position unavailable';
          if (error.code === 3) errorMessage = 'Location request timed out';
          setLocation(errorMessage);
        },
        { timeout: 10000 }
      );
    } else {
      setTimeout(() => {
        setLocation('Geolocation not supported by this browser.');
      }, 0);
    }
  }, []);

  return (
    <footer className="elegant-footer">
      <div className="container footer-content-container">
        <div className="footer-brand">
          <span className="logo-initial">R</span>
          <span className="logo-text">Franklin.</span>
        </div>
        <p className="footer-copyright">
          &copy; {currentTime.getFullYear()} Biography SPA. Built with React.
        </p>
      </div>

      {/* Continuous scrolling ticker */}
      <div className="footer-ticker-wrapper bg-tertiary">
        <div className="footer-ticker-content">
          <span className="ticker-item">
            <Calendar size={14} className="me-2" />
            <strong>Current Date:</strong> {currentTime.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
          <span className="ticker-separator">•</span>
          <span className="ticker-item">
            <Clock size={14} className="me-2" />
            <strong>Local Time:</strong> {currentTime.toLocaleTimeString()}
          </span>
          <span className="ticker-separator">•</span>
          <span className="ticker-item">
            <MapPin size={14} className="me-2" />
            <strong>Your Location:</strong> {location}
          </span>
          <span className="ticker-separator">•</span>
           {/* Duplicate for seamless scrolling effect */}
           <span className="ticker-item">
            <Calendar size={14} className="me-2" />
            <strong>Current Date:</strong> {currentTime.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
          <span className="ticker-separator">•</span>
          <span className="ticker-item">
            <Clock size={14} className="me-2" />
            <strong>Local Time:</strong> {currentTime.toLocaleTimeString()}
          </span>
          <span className="ticker-separator">•</span>
          <span className="ticker-item">
            <MapPin size={14} className="me-2" />
            <strong>Your Location:</strong> {location}
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
