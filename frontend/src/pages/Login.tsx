import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { User } from "../types/Index";

interface Props { 
    setLoggedIn: (value: boolean) => void;
    setCurrentUser: (user: User) => void;
    initialMessage?: string | null;
}   

export default function Login({ setLoggedIn, setCurrentUser, initialMessage }: Props) {

    const [userEmail, setUserEmail]= useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const [error, setError] = useState(initialMessage ?? "");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
         setError("");

         try {
            const response = await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: userEmail, password }),
            });

             if (!response.ok) {
                const message = await response.text();
                throw new Error(message || "Login fehlgeschlagen");
            }

                 const authDTO = await response.json();
            // authDTO: { token, userId, username, email, userRole }

            console.log("authDTO:", authDTO);
            


            localStorage.setItem("token", authDTO.token);


             setCurrentUser({
                id: String(authDTO.userId),
                name: authDTO.username,
                username: authDTO.username,
                firstName: authDTO.firstName || "",
                lastName: authDTO.lastName || "",
                email: authDTO.email,
                role: authDTO.userRole,
                status: "ACTIVE",
                profilePicture: authDTO.profilePicture || "",
            });
            setLoggedIn(true);

             if (authDTO.userRole === "ADMIN") {
                navigate("/admin");
            } else {
                navigate("/home");
            }

               } catch (err) {
            console.error(err);
            setError("E-Mail oder Passwort falsch.");
        }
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
                            value={userEmail}
                            onChange={(e) => setUserEmail(e.target.value)}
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

                     {error && <p className="text-error">{error}</p>}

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