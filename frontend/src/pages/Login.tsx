import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { User } from "../types/Index";

interface Props { 
    setLoggedIn: (value: boolean) => void;
    setCurrentUser: (user: User) => void;
}

export default function Login({ setLoggedIn, setCurrentUser }: Props) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setCurrentUser({
            id: "u1",
            name: "Benutzer",
            email: email,
            role: "OWNER",
            status: "ACTIVE"
        });
        setLoggedIn(true);
        navigate("/home");
    }

    return (
        <div className="page container">
            <div className="auth-card card">
                <h1 className="text-center">Willkommen zurück</h1>
                <p className="text-muted text-center">Melde dich bei deinem PetStay-Konto an.</p>

                <form onSubmit={handleSubmit}>
                    
                    <div className="field">
                        <label>E-Mail</label>
                        <input
                            className="input"
                            type="email"
                            placeholder="du@beispiel.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="field">
                        <label>Passwort</label>
                        <input
                            className="input"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary btn-block">
                        Einloggen
                    </button>
                </form>

                <p className="text-center text-muted" style={{ marginTop: "1rem" }}>
                    Noch kein Konto? <Link to="/register">Jetzt registrieren</Link>
                </p>
            </div>
        </div>
    );
}