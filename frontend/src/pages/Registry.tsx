import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { User } from "../types/Index";

interface Props {
    setLoggedIn: (value: boolean) => void;
    setCurrentUser: (user: User) => void;
}

export default function Register({ setLoggedIn, setCurrentUser }: Props) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        localStorage.setItem("userName", name)

        setCurrentUser({
            id: "u1",
            name: name,
            email: email,
            role: "Tierbesitzer",
            status: "ACTIVE"
        });
        setLoggedIn(true);
        navigate("/home");
    }

    return (
        <div className="page container">
            <div className="auth-card card">

                <h1 className="text-center">Konto erstellen</h1>
                <p className="text-muted text-center">
                    Werde Teil der PetStay-Community
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="field">
                        <label>Name</label>
                        <input
                            className="input"
                            placeholder="Vor- und Nachname"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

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
                        Registrieren
                    </button>

                </form>

                <p className="text-center text-muted" style={{ marginTop: "1rem" }}>
                    Schon registriert? <Link to="/login">Login</Link>
                </p>

            </div>
        </div>
    );
}