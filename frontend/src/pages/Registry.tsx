import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { User } from "../types/Index";

interface Props {
    setLoggedIn: (value: boolean) => void;
    setCurrentUser: (user: User ) => void;
}

export default function Register({ setLoggedIn, setCurrentUser }: Props) {

    const [role, setRole] = useState("OWNER");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setCurrentUser({
            id: "u1",
            name: name,
            email: email,
            role: role as User["role"],
            status: "ACTIVE"
        });
        setLoggedIn(true);
        navigate("/home");

        alert("Registrierung erfolgreich als " + (role === "OWNER" ? "Tierbesitzer" : "Tierbetreuer"));
    }

    return (
        <div className="page container">
            <div className="auth-card card">

                <h1 className="text-center">Konto erstellen</h1>

                <p className="text-muted text-center">
                    Werde Teil der PetStay-Community
                </p>

                <div className="role-switch">
                    <button
                        type="button"
                        className={`role-switch__option ${role === "OWNER" ? "role-switch__option--active" : ""}`}
                        onClick={() => setRole("OWNER")}
                    >
                        Tierbesitzer
                    </button>

                    <button
                        type="button"
                        className={`role-switch__option ${role === "SITTER" ? "role-switch__option--active" : ""}`}
                        onClick={() => setRole("SITTER")}
                    >
                        Tierbetreuer
                    </button>
                </div>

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
                        Registrieren als {role === "OWNER" ? "Tierbesitzer" : "Tierbetreuer"}
                    </button>

                </form>

                <p className="text-center text-muted" style={{ marginTop: "1rem" }}>
                    Schon registriert? <Link to="/login">Login</Link>
                </p>

            </div>
        </div>
    );
}