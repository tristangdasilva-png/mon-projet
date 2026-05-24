export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Reflex Services</h3>
            <p>Nettoyage professionnel haute performance pour véhicules, textiles, intérieurs et dégâts des eaux en Île-de-France.</p>
            <div className="footer-rating">
              <span>⭐⭐⭐⭐⭐</span>
              <span>5.0 / 48 avis Google</span>
            </div>
          </div>

          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Nettoyage canapé</a></li>
              <li><a href="#services">Nettoyage voiture</a></li>
              <li><a href="#services">Dégâts des eaux</a></li>
              <li><a href="#services">Tapis & matelas</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Entreprise</h4>
            <ul>
              <li><a href="#process">Comment ça marche</a></li>
              <li><a href="#avis">Avis clients</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact</h4>
            <p>📍 Saint-Ouen-l'Aumône, 95310</p>
            <p>📞 <a href="tel:+33600000000">06 00 00 00 00</a></p>
            <p>✉️ <a href="mailto:contact@reflexservices.fr">contact@reflexservices.fr</a></p>
            <p>⏰ Lun-Sam: 8h-20h</p>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <p>&copy; {currentYear} Reflex Services. Tous droits réservés.</p>
            <div className="legal-links">
              <a href="/mentions-legales">Mentions légales</a>
              <a href="/confidentialite">Politique de confidentialité</a>
              <a href="/cgv">CGV</a>
            </div>
          </div>
          <p className="seo-text">
            Intervention rapide en Île-de-France (95, 78, 92, 93, 94, 75, 77, 91). 
            Spécialiste nettoyage canapé, voiture, dégâts des eaux, tapis et matelas.
          </p>
        </div>
      </div>
    </footer>
  );
}
