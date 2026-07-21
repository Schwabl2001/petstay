import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">

        <p>
          © 2026 PetStay – Tiersitting & Urlaubsbetreuung
        </p>

        <div className="footer__links">
          <Link to="/impressum">Impressum</Link>
          <Link to="/datenschutz">Datenschutz</Link>
          <Link to="/kontakt">Kontakt</Link>
          <a href="/PetStay_Betreuungsvertrag.pdf" download>
            Betreuungsvertrag (PDF)
          </a>
        </div>

      </div>
    </footer>
  );
}