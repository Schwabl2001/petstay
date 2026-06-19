import { Link } from "react-router-dom";

export default function Login() {
    
    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        alert("Login geklickt");
    }

    return (
         
        <div>

            <h1>Willkommen</h1>

            <p>Melde dich bei deinem PetStay Konto an.</p>

            <form onSubmit={handleSubmit}>
                
                <label>
                    E-Mail
                </label>


            <input type="email" placeholder="du@beispiel.com"
            />

            <br /><br />


                <label>
                    Passwort
                </label>

                <input type="password" placeholder="********"
                />

                <br /><br />

                <button type="submit">Einloggen</button>

                </form>

                <p>Noch kein Konto?<Link to ="/register">Jetzt registrieren</Link></p>

        </div>
    );
}