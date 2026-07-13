import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { User } from "../types/Index";

interface Props {
    setLoggedIn: (value: boolean) => void;
    setCurrentUser: (user: User) => void;
}

type FieldErrors = Partial<Record<"username" | "firstName" | "lastName" | "email" | "password", string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Spiegelt exakt die Regeln aus RegisterDTO.java (Bean Validation) wider. */
function validateField(field: keyof FieldErrors, value: string): string | undefined {
    switch (field) {
        case "username":
            if (!value.trim()) return "Username darf nicht leer sein";
            return undefined;
        case "firstName":
            if (!value.trim()) return "Vorname darf nicht leer sein";
            return undefined;
        case "lastName":
            if (!value.trim()) return "Nachname darf nicht leer sein";
            return undefined;
        case "email":
            if (!value.trim()) return "E-Mail darf nicht leer sein";
            if (!EMAIL_REGEX.test(value)) return "Bitte eine gültige E-Mail-Adresse angeben";
            return undefined;
        case "password":
            if (!value) return "Passwort darf nicht leer sein";
            if (value.length < 8) return "Passwort muss mindestens 8 Zeichen lang sein";
            if (!/[a-z]/.test(value) || !/[A-Z]/.test(value) || !/\d/.test(value)) {
                return "Passwort muss mindestens einen Großbuchstaben, einen Kleinbuchstaben und eine Zahl enthalten";
            }
            return undefined;
        default:
            return undefined;
    }
}

export default function Register({ setLoggedIn, setCurrentUser }: Props) {

    const [username, setUsername] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [formError, setFormError] = useState("");
    const navigate = useNavigate();

    const values: Record<keyof FieldErrors, string> = { username, firstName, lastName, email, password };

    /** Einzelnes Feld validieren, sobald der User es verlässt (onBlur) — nicht schon bei jedem Tastendruck. */
    const handleBlur = (field: keyof FieldErrors) => {
        const message = validateField(field, values[field]);
        setFieldErrors((prev) => ({ ...prev, [field]: message }));
    };

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setFormError("");

        // Vor dem Absenden alle Felder validieren, nicht nur die schon berührten.
        const nextErrors: FieldErrors = {};
        (Object.keys(values) as (keyof FieldErrors)[]).forEach((field) => {
            const message = validateField(field, values[field]);
            if (message) nextErrors[field] = message;
        });
        setFieldErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            return; // Erst gar nicht ans Backend schicken, wenn's clientseitig schon hakt.
        }

        try {
            const response = await fetch("http://localhost:8080/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, firstName, lastName, email, password }),
            });

            if (!response.ok) {
                // Der ValidationExceptionHandler im Backend liefert bei 400 ein
                // { feldname: meldung }-JSON — das versuchen wir zuerst zu lesen.
                const contentType = response.headers.get("content-type") ?? "";
                if (contentType.includes("application/json")) {
                    const backendErrors = await response.json();
                    if (backendErrors && typeof backendErrors === "object") {
                        setFieldErrors(backendErrors);
                        return;
                    }
                }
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

        } catch (err) {
            console.error(err);
            setFormError(err instanceof Error ? err.message : "Registrierung fehlgeschlagen.");
        }
    }


    return (
        <div className="page container">
            <div className="auth-card card">

                <h1 className="text-center">Konto erstellen</h1>
                <p className="text-muted text-center">
                    Werde Teil der PetStay-Community
                </p>

                {formError && <p className="text-error text-center">{formError}</p>}

                <form onSubmit={handleSubmit} noValidate>

                    <div className="field">
                        <label>Username</label>
                        <input
                            className="input"
                            placeholder="Benutzername"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            onBlur={() => handleBlur("username")}
                        />
                        {fieldErrors.username && <p className="field-error">{fieldErrors.username}</p>}
                    </div>

                     <div className="field">
                        <label>Vorname</label>
                        <input
                            className="input"
                            placeholder="Vorname"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            onBlur={() => handleBlur("firstName")}
                        />
                        {fieldErrors.firstName && <p className="field-error">{fieldErrors.firstName}</p>}
                    </div>

                    <div className="field">
                        <label>Nachname</label>
                        <input
                            className="input"
                            placeholder="Nachname"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            onBlur={() => handleBlur("lastName")}
                        />
                        {fieldErrors.lastName && <p className="field-error">{fieldErrors.lastName}</p>}
                    </div>

                    <div className="field">
                        <label>E-Mail</label>
                        <input
                            className="input"
                            type="email"
                            placeholder="du@beispiel.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onBlur={() => handleBlur("email")}
                        />
                        {fieldErrors.email && <p className="field-error">{fieldErrors.email}</p>}
                    </div>

                    <div className="field">
                        <label>Passwort</label>
                        <input
                            className="input"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onBlur={() => handleBlur("password")}
                        />
                        {fieldErrors.password ? (
                            <p className="field-error">{fieldErrors.password}</p>
                        ) : (
                            <p className="text-muted" style={{ fontSize: "0.8rem", margin: "0.2rem 0 0" }}>
                                Mind. 8 Zeichen, Groß-/Kleinbuchstabe und eine Zahl.
                            </p>
                        )}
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