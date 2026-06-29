import { useState } from "react";

export default function Kontakt() {
  const [gesendet, setGesendet] = useState(false);

  function handleSenden(e: React.FormEvent) {
    e.preventDefault();
    setGesendet(true);
  }

  return (
    <div className="page container">
      <div className="card" style={{ maxWidth: "500px", margin: "2rem auto" }}>
        <h1>Kontakt</h1>
        <p className="text-muted">Schreibe uns eine Nachricht.</p>
        
        {gesendet ? (
          <div className="badge" style={{ background: "var(--color-success)", color: "white", padding: "1rem", width: "100%", textAlign: "center" }}>
            Vielen Dank! Deine Nachricht wurde (simuliert) gesendet.
          </div>
        ) : (
          <form onSubmit={handleSenden} style={{ marginTop: "1rem" }}>
            <div className="field">
              <label>Name</label>
              <input className="input" type="text" required placeholder="Dein Name" />
            </div>
            <div className="field">
              <label>E-Mail</label>
              <input className="input" type="email" required placeholder="Deine E-Mail" />
            </div>
            <div className="field">
              <label>Nachricht</label>
              <textarea className="input" rows={4} required placeholder="Wie können wir dir helfen?" style={{ resize: "none" }}></textarea>
            </div>
            <button type="submit" className="btn btn-primary btn-block">Absenden</button>
          </form>
        )}
      </div>
    </div>
  );
}
