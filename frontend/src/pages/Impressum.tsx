import "./InfoPage.css";

export default function Impressum() {
    return (
        <div className="page container">

            <div className="info-page__header">
                <span className="info-page__eyebrow">Angaben gemäß §5 TMG</span>
                <h1 className="info-page__title">Impressum</h1>
            </div>

            <div className="card info-page__card">
                <h3>Petstay GmbH</h3>
                <p>Guglgasse 12/C/2. OG<br />1110 Wien</p>

                <h3>Kontakt</h3>
                <p>Telefon: +43 (1) 889 90 456<br />E-Mail: info@petstay.com</p>

                <h3>Vertreten durch</h3>
                <p>Julia Girsch, Philipp Schwabl, René Dittrich</p>
            </div>

        </div>
    );
}