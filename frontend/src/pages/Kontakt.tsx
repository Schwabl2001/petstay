export default function Kontakt() {
  return (
    <div className="page container">
      <div className="card" style={{ maxWidth: "500px", margin: "2rem auto", lineHeight: "1.6" }}>
        <h1>Kontakt</h1>
        <p className="text-muted">Du erreichst uns über folgende Kontaktdaten.</p>

        <div style={{ marginTop: "1.5rem" }}>
          <h3>Petstay GmbH</h3>
          <p>Guglgasse 12/C/2. OG<br />1110 Wien</p>

          <h3 style={{ marginTop: "1rem" }}>Kontakt</h3>
          <p>
            Telefon: +43 (1) 889 90 456<br />
            E-Mail: info@petstay.com
          </p>
        </div>
      </div>
    </div>
  );
}