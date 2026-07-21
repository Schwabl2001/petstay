import logo from "../assets/Logo_transparent.png";
import "./Pages.css";
import dogImage from "../assets/dog-care.jpeg";
import catImage from "../assets/hendl-mehrschweinchen.png";
import sitterImage from "../assets/pascal-katze.png";

export default function Home() {
  return (
    <div className="page home-page">

      <div className="home-background-logo"></div>

      <section className="hero container">
        <img src={logo} alt="PetStay Logo" className="home__logo" />

        <h1>
          Willkommen bei PetStay
        </h1>

        <p className="text-muted hero__text">
          Die einfache Möglichkeit, vertrauensvolle Betreuung
          für dein Haustier zu finden.
          PetStay verbindet Tierbesitzer und Tierbetreuer
          sicher und unkompliziert.
        </p>
      </section>

      <section className="container section home-image-section">
        <h2 className="text-center">
          Vertrauen für dein Haustier
        </h2>

        <div className="home-image-grid">
          <div className="home-image-card">
            <img src={dogImage} alt="Hund Betreuung" />
          </div>

          <div className="home-image-card">
            <img src={catImage} alt="Katze Betreuung" />
          </div>

          <div className="home-image-card">
            <img src={sitterImage} alt="Tierbetreuung" />
          </div>
        </div>
      </section>


      <section className="container section">
        <h2 className="text-center">
          So funktioniert PetStay
        </h2>

        <div className="grid grid-3">

          <div className="card card-hover home-card">
            <div className="home-card__icon">
              🐾
            </div>

            <h3>
              Passende Betreuung finden
            </h3>

            <p className="text-muted">
              Durchsuche Anzeigen und finde
              den passenden Sitter für dein Haustier.
            </p>
          </div>


          <div className="card card-hover home-card">
            <div className="home-card__icon">
              🏡
            </div>

            <h3>
              Betreuung anbieten
            </h3>

            <p className="text-muted">
              Erstelle eigene Anzeigen und unterstütze
              andere Tierbesitzer.
            </p>
          </div>


          <div className="card card-hover home-card">
            <div className="home-card__icon">
              💬
            </div>

            <h3>
              Direkt kommunizieren
            </h3>

            <p className="text-muted">
              Besprich alle Details direkt über
              den integrierten Chat.
            </p>
          </div>

        </div>
      </section>


      <section className="container section">
        <h2 className="text-center">
          Warum PetStay?
        </h2>

        <div className="grid grid-3">

          <div className="home-benefit">
            <h3>
              🔒 Sicher
            </h3>
            <p className="text-muted">
              Deine Daten und deine Kommunikation
              bleiben geschützt.
            </p>
          </div>


          <div className="home-benefit">
            <h3>
              ❤️ Persönlich
            </h3>
            <p className="text-muted">
              Direkter Kontakt zwischen Menschen
              mit gemeinsamer Tierliebe.
            </p>
          </div>


          <div className="home-benefit">
            <h3>
              ⭐ Einfach
            </h3>
            <p className="text-muted">
              Wenige Schritte zur passenden Betreuung.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}