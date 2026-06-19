import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {

    const [role, setRole] = useState("OWNER");

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        alert("Registrierung geklickt");
    }

    return (

        <div>

            <h1>Konto erstellen</h1>

            <p>
                Werde Teil der PetStay-Community
            </p>

            <div>

            <button onClick={() =>
                setRole("OWNER")}>
                    Tierbesitzer
                </button>

            <button onClick={() => 
                setRole("SITTER")}>
                    Tierbetreuer    
                </button>

            </div>

            <form onSubmit={handleSubmit}>

                <input placeholder="Name"
                required
            />

            <br /><br />

            <input type="email" placeholder="E-Mail"
            required    
            />

            <br /><br />

            <input type="password" placeholder="Passwort"
            required
            />

            <br /><br />

            <button type="submit">Registrieren als {role === "OWNER" ? "Tierbesitzer" : "Tierbetreuer"}</button>

            </form>

            <p>Schon registriert?<Link to="/login">Login</Link></p>

        </div>
    );
}