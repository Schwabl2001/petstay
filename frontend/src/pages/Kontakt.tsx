import "./InfoPage.css";

export default function Kontakt() {
  return (
    <div className="page container">

      <div className="info-page__header">
        <span className="info-page__eyebrow">Kontakt</span>
        <h1 className="info-page__title">Wir sind für dich da</h1>
        <p className="info-page__subtitle text-muted">
          Du erreichst uns über folgende Kontaktdaten.
        </p>
      </div>

      <div className="card info-page__card">
        <h3>Petstay GmbH</h3>
        <p>Guglgasse 12/C/2. OG<br />1110 Wien</p>

        <h3>Erreichbarkeit</h3>
        <p>
          Telefon: +43 (1) 889 90 456<br />
          E-Mail: info@petstay.com
        </p>
      </div>

    </div>
  );
}