import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { User } from "../types/Index";

interface Props {
    setLoggedIn: (value: boolean) => void;
    setCurrentUser: (user: User) => void;
}

export default function Register({ setLoggedIn, setCurrentUser }: Props) {

    const [username, setUsername] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();


    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
        const response = await fetch("http://localhost:8080/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, firstName, lastName, email, password }),
        });

        if (!response.ok) {
            const message = await response.text();
            throw new Error(message || "Registrierung fehlgeschlagen");
        }

        const authDTO = await response.json(); // authDTO: { token, userId, username, email, userRole }

        localStorage.setItem("token", authDTO.token);

        setCurrentUser({
            id: String(authDTO.userId),
            name: authDTO.username,
            username: authDTO.username,
            firstName: firstName,
            lastName: lastName,
            email: authDTO.email,
            role: authDTO.userRole,
            status: "ACTIVE",
        });
        setLoggedIn(true);
        navigate("/home");

    } catch (error) {
        console.error(error);
        // hier z.B. Fehlermeldung im UI anzeigen
    }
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
                        <label>Username</label>
                        <input
                            className="input"
                            placeholder="Benutzername"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                     <div className="field">
                        <label>Vorname</label>
                        <input
                            className="input"
                            placeholder="Vorname"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="field">
                        <label>Nachname</label>
                        <input
                            className="input"
                            placeholder="Nachname"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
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