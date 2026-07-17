import "./InfoPage.css";

export default function Datenschutz() {

    return (
        <div className="page container">

            <div className="info-page__header">
                <span className="info-page__eyebrow">Datenschutz</span>
                <h1 className="info-page__title">Datenschutzerklärung</h1>
                <p className="info-page__subtitle text-muted">
                    Informationen über den Schutz deiner Daten.
                </p>
            </div>

            <div className="card info-page__card">
                <h3>1. Datenschutz auf einen Blick</h3>
                <p>Wir nehmen den Schutz deiner persönlichen Daten sehr ernst. Wir behandeln deine personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften.</p>

                <h3>2. Datenerfassung auf unserer Website</h3>
                <p>Deine Daten werden dadurch erhoben, dass du uns diese mitteilst. Hierzu können z. B. Daten gehören, die du in das Registrierungs- oder Login-Formular eingibst (wie deine E-Mail-Adresse).</p>
            </div>

        </div>
    );
}