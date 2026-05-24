import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import { phoneNumber, formattedPhone, email, address, serviceAreas } from '../data/content';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send to a backend/CRM
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', phone: '', email: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Demandez votre devis gratuit</h2>
          <p className="section-subtitle">
            Réponse sous 2h maximum. Intervention rapide selon disponibilité.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="info-card">
              <Phone size={24} />
              <div>
                <h3>Téléphone</h3>
                <a href={`tel:${phoneNumber}`} className="contact-link">{formattedPhone}</a>
                <p>Appel direct, sans attente</p>
              </div>
            </div>

            <div className="info-card">
              <Mail size={24} />
              <div>
                <h3>Email</h3>
                <a href={`mailto:${email}`} className="contact-link">{email}</a>
                <p>Réponse sous 2h</p>
              </div>
            </div>

            <div className="info-card">
              <MapPin size={24} />
              <div>
                <h3>Zone d'intervention</h3>
                <p>{address}</p>
                <p className="small-text">Saint-Ouen-l'Aumône et toute l'Île-de-France</p>
              </div>
            </div>

            <div className="areas-list">
              <h4>Villes desservies :</h4>
              <div className="areas-tags">
                {serviceAreas.slice(0, 8).map((area, index) => (
                  <span key={index} className="area-tag">{area}</span>
                ))}
                {serviceAreas.length > 8 && (
                  <span className="area-tag more">+{serviceAreas.length - 8} autres</span>
                )}
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            {submitted ? (
              <div className="success-message">
                <CheckCircle size={48} className="success-icon" />
                <h3>Message envoyé !</h3>
                <p>Nous vous recontacterons dans les 2 heures maximum.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Nom complet</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Téléphone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="06 00 00 00 00"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="votre@email.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service souhaité</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Sélectionnez un service</option>
                    <option value="canape">Nettoyage de canapé</option>
                    <option value="voiture">Nettoyage voiture</option>
                    <option value="degat-eaux">Dégât des eaux</option>
                    <option value="tapis-matelas">Tapis & matelas</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message (optionnel)</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Décrivez votre besoin, taches, urgences..."
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-full">
                  <Send size={18} />
                  Envoyer la demande
                </button>

                <p className="form-disclaimer">
                  Vos informations sont protégées. Nous ne partageons jamais vos données.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="final-cta-section">
      <div className="container">
        <div className="final-cta-content">
          <h2>Besoin d'une intervention rapide ?</h2>
          <p>Nos experts sont disponibles pour vous aider dès maintenant</p>
          <div className="final-cta-buttons">
            <a href={`tel:${phoneNumber}`} className="btn btn-primary btn-large">
              <Phone size={24} />
              Appeler le {formattedPhone}
            </a>
            <a href="#contact" className="btn btn-secondary btn-large">
              Demander un devis gratuit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
