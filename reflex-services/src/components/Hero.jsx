import { Phone, Mail } from 'lucide-react';
import { phoneNumber, formattedPhone } from '../data/content';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Nettoyage professionnel de canapés, voitures et intérieurs en Île-de-France
          </h1>
          <p className="hero-subtitle">
            Intervention rapide, résultats visibles immédiatement, et un service noté 5★ par nos clients.
          </p>
          
          <div className="hero-cta-group">
            <a href={`tel:${phoneNumber}`} className="btn btn-primary btn-large">
              <Phone size={24} />
              <span>Appeler maintenant</span>
            </a>
            <a href="#contact" className="btn btn-secondary btn-large">
              <Mail size={24} />
              <span>Demander un devis gratuit</span>
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-item">
              <span className="stars">⭐⭐⭐⭐⭐</span>
              <span>5.0 / 48 avis Google</span>
            </div>
            <div className="trust-item">
              <span>⚡</span>
              <span>Intervention rapide</span>
            </div>
            <div className="trust-item">
              <span>🛡️</span>
              <span>Produits professionnels</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
