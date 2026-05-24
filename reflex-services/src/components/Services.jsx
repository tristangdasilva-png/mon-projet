import { Sofa, Car, Droplet, Bed, ArrowRight } from 'lucide-react';
import { services } from '../data/content';

const getIcon = (iconName) => {
  switch(iconName) {
    case 'sofa': return <Sofa size={32} />;
    case 'car': return <Car size={32} />;
    case 'droplet': return <Droplet size={32} />;
    case 'bed': return <Bed size={32} />;
    default: return <Sofa size={32} />;
  }
};

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Nos Services</h2>
          <p className="section-subtitle">
            Des solutions professionnelles pour tous vos besoins de nettoyage et restauration
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                {getIcon(service.icon)}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index}>
                    <span className="check-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="service-footer">
                <span className="service-pricing">{service.pricing}</span>
                <a href="#contact" className="btn btn-outline btn-small">
                  {service.cta}
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
