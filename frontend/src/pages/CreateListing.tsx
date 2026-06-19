import { useState } from "react";

export default function CreateListing() {

    const [tierart, setTierart] = useState("")
    const [rasse, setRasse] = useState("")
    const [charakter, setCharakter] = useState("")
    const [von, setVon] = useState("")
    const [bis, setBis] = useState("")
    const [ort, setOrt] = useState("")

    function handleSubmit(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        // TODO: später an Backend senden, z.B. apiPost('/listings', {...})
        alert("Anzeige erstellt: " + tierart + " - " + rasse);
    }

    return (
        <div className="page container">

            <h1>Anzeige aufgeben</h1>

            <p className="text-muted">
                Trage die Daten zu deinem Tier ein, damit passende Sitter es finden können.
            </p>

            <form onSubmit={handleSubmit} className="card">

                <div className="field">
                    <label>
                        Tierart
                    </label>
                    <input
                        type="text"
                        className="input"
                        placeholder="Hund"
                        value={tierart}
                        onChange={(e) =>
                            setTierart(e.target.value)}
                />            
                </div>
                <div className="field">
                    <label>
                        Rasse
                    </label>
                    <input 
                        type="text"
                        className="input"
                        placeholder="Golden Retriever"
                        value={rasse}
                        onChange={(e) =>
                            setRasse(e.target.value)}
                />            
                </div>
                <div className="field">
                    <label>
                        Charakter
                    </label>
                    <input 
                        type="text"
                        className="input"
                        placeholder="verspielt, aktiv"
                        value={charakter}
                        onChange={(e) =>
                            setCharakter(e.target.value)}
                />            
                </div>
                <div className="field">
                    <label>
                        Zeitraum von
                    </label>
                    <input
                        type="date"
                        className="input"
                        value={von}
                        onChange={(e) =>
                            setVon(e.target.value)}
                />            
                </div>
                <div className="field">
                    <label>
                        Zeitraum bis
                    </label>
                    <input
                        type="date"
                        className="input"
                        value={bis}
                        onChange={(e) =>
                            setBis(e.target.value)}
                />            
                </div>
                <div className="field">
                    <label>
                        Ort
                    </label>
                    <input 
                        type="text"
                        className="input"
                        placeholder="Wien, Donaustadt"
                        value={ort}
                        onChange={(e) =>
                            setOrt(e.target.value)}
                />                
                </div>
                <button type="submit" className="btn btn-primary btn-block">
                    Anzeige veröffentlichen
                </button>
            </form>
        </div>
    );
}