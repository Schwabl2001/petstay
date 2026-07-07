import { useState, useEffect } from "react";
import type { User } from "../types/Index";
import type { UserRole } from "../types/Index";

export default function AdminPanel() {

    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        ladeUser();
    }, []);

    async function ladeUser() {
        setLoading(true);
        setError("");
        try {
            const response = await fetch("http://localhost:8080/api/user", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
            });
            if (!response.ok) throw new Error("Fehler");
            const daten = await response.json();
            const mapped: User[] = daten.map((u: any) => ({
                id: String(u.userId),
                name: `${u.firstName} ${u.lastName}`,
                username: u.username,
                firstName: u.firstName,
                lastName: u.lastName,
                email: u.email,
                role: u.userRole as UserRole,
                status: "ACTIVE" as const
            }));
            setUsers(mapped);
        } catch {
            setError("User konnten nicht geladen werden. Läuft das Backend?");
        } finally {
            setLoading(false);
        }
    }

    async function handleLoeschen(id: string) {
        if (!window.confirm("User wirklich löschen?")) return;
        try {
            const response = await fetch(`http://localhost:8080/api/user/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
            });
            if (!response.ok) throw new Error("Fehler");
            setUsers(users.filter(u => u.id !== id));
        } catch {
            alert("Löschen fehlgeschlagen.");
        }
    }

    if (loading) return <p className="page container text-muted">Lädt...</p>;
    if (error) return <p className="page container" style={{ color: "var(--color-danger)" }}>{error}</p>;

    return (
        <div className="page container">
            <h1>Admin Panel</h1>
            <p className="text-muted">Benutzerverwaltung</p>

            <div className="card">
                {users.map((user) => (
                    <div key={user.id} style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "0.75rem 0",
                        borderBottom: "1px solid var(--color-border)"
                    }}>
                        <div>
                            <p style={{ margin: 0, fontWeight: 600 }}>
                                {user.firstName} {user.lastName}
                            </p>
                            <p className="text-muted" style={{ margin: 0, fontSize: "0.9rem" }}>
                                @{user.username} · {user.role}
                            </p>
                        </div>

                        <button
                            className="btn"
                            style={{ background: "var(--color-danger)", color: "white" }}
                            onClick={() => handleLoeschen(user.id)}
                        >
                            Löschen
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}