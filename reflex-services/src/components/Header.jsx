import { Phone, Mail, MapPin, Star, Clock, Shield, Check } from 'lucide-react';
import { phoneNumber, formattedPhone, email, address, trustBadges } from '../data/content';

export default function Header({ onContactClick }) {
  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <span className="logo-text">Reflex Services</span>
        </div>
        
        <nav className="nav-desktop">
          <a href="#services" className="nav-link">Services</a>
          <a href="#avis" className="nav-link">Avis</a>
          <a href="#process" className="nav-link">Process</a>
          <a href="#faq" className="nav-link">FAQ</a>
        </nav>

        <div className="header-actions">
          <a href={`tel:${phoneNumber}`} className="btn btn-primary header-cta">
            <Phone size={18} />
            <span>{formattedPhone}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export function TrustBar() {
  const getIcon = (iconName) => {
    switch(iconName) {
      case 'star': return <Star size={20} fill="currentColor" />;
      case 'clock': return <Clock size={20} />;
      case 'shield': return <Shield size={20} />;
      case 'map-pin': return <MapPin size={20} />;
      default: return <Check size={20} />;
    }
  };

  return (
    <div className="trust-bar">
      <div className="container">
        <div className="trust-badges">
          {trustBadges.map((badge, index) => (
            <div key={index} className="trust-badge">
              <span className="trust-icon">{getIcon(badge.icon)}</span>
              <span>{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StickyMobileCTA() {
  return (
    <div className="sticky-mobile-cta">
      <a href={`tel:${phoneNumber}`} className="btn-sticky-call">
        <Phone size={20} />
        <span>Appeler maintenant</span>
      </a>
      <a href="#contact" className="btn-sticky-form">
        <Mail size={20} />
        <span>Devis gratuit</span>
      </a>
    </div>
  );
}
