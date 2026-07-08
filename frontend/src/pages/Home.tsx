import { Link } from "react-router-dom";
import logo from "../assets/Logo_transparent.png";
import "./Home.css";

export default function Home() {
  return (

    <div className="page">

      <section className="hero container">

        <img src={logo} alt="logo-pic" className="home__logo"/>
        <h2>Der perfekte Sitter für dein Haustier</h2>

        <p className="text-muted">
          PetStay verbindet Tierbesitzer mit Tierbetreuern.
          Sicher, einfach und unkompliziert
        </p>

{/*
        <div className="hero__actions">
          <Link to="/suche" className="btn btn-primary">
            Sitter finden
          </Link>
           </div>
*/}
          <Link to="/listing" className="btn btn-outline">
            Anzeige aufgeben
          </Link>
       
        
      </section>

      <section className="container section">
        <h2 className="text-center">So funktioniert PetStay</h2>

        <div className="grid grid-3">
{/*          <div className="card card-hover">
            <h3>Smart-Match</h3>
            <p className="text-muted">Wir zeigen dir passende Sitter für dein Tier</p>
          </div>
          */}
          <div className="card card-hover">
            <h3>Anzeige aufgeben</h3>
            <p className="text-muted">Erstelle eine Anzeige für dein Haustier und finde den passenden Sitter.</p>
          </div>

          <div className="card card-hover">
            <h3>Sicher chatten</h3>
            <p className="text-muted">Direkter Chat zwischen Benutzer und Sitter.</p>
          </div>

          <div className="card card-hover">
            <h3>Bewertung</h3>
            <p className="text-muted">Nutzer können sich gegenseitig bewerten.</p>
          </div>
        </div>
      </section>

      <section className="container section text-center">
        <h2>Aktuelle Anzeigen</h2>

        <Link to="/suche" className="btn btn-accent">
          Alle Anzeigen ansehen
        </Link>
      </section>

    </div>
  );
}