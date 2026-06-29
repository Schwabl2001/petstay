export default function Impressum(){
    return(
        <div className="page-container">
            <h1>Impressum</h1>
            <p className="text-muted">Angaben gemäß §5 TMG</p>

            <div className="card" style={{ marginTop: "1rem", lineHeight: "1.6"}}>
                <h3>Petstay GmbH</h3>
                <p>Guglgasse 12/C/2. OG<br />1110 Wien</p>

                <h3>Kontakt</h3>
                <p>Telefon: +43 (1) 889 90 456<br />E-Mail: info@petstay.com</p>

                <h3>Vertreten durch</h3>
                <p>Julia Girsch, Philipp Schwabl, René Dittrich</p>
            </div>
        </div>
    )
}