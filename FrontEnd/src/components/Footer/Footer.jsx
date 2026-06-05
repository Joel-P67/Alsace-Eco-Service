// FrontEnd/src/components/Footer/Footer.jsx

import { Link } from "react-router-dom";
import "./Footer.scss";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <h3 className="footer__title">ALSACE ECO'SERVICES</h3>
          <p className="footer__subtitle">
            Association de sensibilisation et d'accompagnement des familles vers des alternatives durables.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Liens du footer">
          <Link to="/mentions-legales" className="footer__link">
            Mentions légales
          </Link>

          <Link to="/politique-de-confidentialite" className="footer__link">
            Politique de confidentialité
          </Link>

          <Link to="/politique-de-cookies" className="footer__link">
            Politique de cookies
          </Link>

          <Link to="/cgu" className="footer__link">
            Conditions générales d’utilisation
          </Link>

          <Link to="/cgv" className="footer__link">
            Conditions générales de vente
          </Link>

          <button
            type="button"
            className="footer__link footer__button"
          >
            Gérer mes préférences cookies
          </button>
        </nav>

        <div className="footer__bottom">
          © {currentYear} ALSACE ECO'SERVICES — Tous droits réservés
        </div>
      </div>
    </footer>
  );
}