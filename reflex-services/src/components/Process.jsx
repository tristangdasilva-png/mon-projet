import { Phone, Mail, Clock, Award } from 'lucide-react';
import { processSteps, phoneNumber, formattedPhone } from '../data/content';

export default function Process() {
  return (
    <section id="process" className="process-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Comment ça marche ?</h2>
          <p className="section-subtitle">
            Un processus simple et rapide pour retrouver un intérieur impeccable
          </p>
        </div>

        <div className="process-timeline">
          {processSteps.map((step, index) => (
            <div key={step.step} className="process-step">
              <div className="step-number">{step.step}</div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
              {index < processSteps.length - 1 && (
                <div className="step-line"></div>
              )}
            </div>
          ))}
        </div>

        <div className="process-features">
          <div className="feature-box">
            <Clock size={32} />
            <h4>Intervention rapide</h4>
            <p>Selon disponibilité, souvent dans la journée</p>
          </div>
          <div className="feature-box">
            <Award size={32} />
            <h4>Résultats garantis</h4>
            <p>Satisfaction client ou intervention complémentaire</p>
          </div>
          <div className="feature-box">
            <Phone size={32} />
            <h4>Devis gratuit</h4>
            <p>Estimation immédiate par téléphone ou photo</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  return (
    <section className="why-us-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Pourquoi choisir Reflex Services ?</h2>
        </div>

        <div className="why-us-grid">
          <div className="why-card">
            <div className="why-icon">✨</div>
            <h3>Résultats visibles immédiatement</h3>
            <p>Transformation visible dès la première intervention. Avant/après bluffant.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">🔧</div>
            <h3>Matériel professionnel</h3>
            <p>Équipement haute performance inaccessible aux particuliers.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">⏰</div>
            <h3>Ponctualité</h3>
            <p>Nos clients le confirment : nous arrivons à l'heure, toujours.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">⚡</div>
            <h3>Intervention rapide</h3>
            <p>Urgences dégâts des eaux, nettoyage express, nous sommes réactifs.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
