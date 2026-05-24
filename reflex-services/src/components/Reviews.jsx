import { Star } from 'lucide-react';
import { reviews } from '../data/content';

export default function Reviews() {
  return (
    <section id="avis" className="reviews-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Ce que disent nos clients</h2>
          <p className="section-subtitle">
            ⭐ 5.0 / 5 basé sur 48 avis Google
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <div className="review-rating">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={18} 
                      fill={i < review.rating ? "currentColor" : "none"}
                      className={i < review.rating ? "star-filled" : ""}
                    />
                  ))}
                </div>
                <span className="review-date">{review.date}</span>
              </div>
              
              <p className="review-text">"{review.text}"</p>
              
              <div className="review-meta">
                <span className="review-name">{review.name}</span>
                <span className="review-service">• {review.service}</span>
              </div>

              {review.ownerResponse && (
                <div className="owner-response">
                  <div className="response-badge">Réponse de Reflex Services</div>
                  <p>{review.ownerResponse}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="reviews-cta">
          <a href="https://google.com" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            Voir tous les avis Google
          </a>
        </div>
      </div>
    </section>
  );
}
