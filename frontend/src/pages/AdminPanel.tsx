import { useState, useEffect } from "react";
import { fetchAllUsers, deleteUserById } from "../services/api";
import type { User } from "../types/Index";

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
            const daten = await fetchAllUsers();
            setUsers(daten);
        } catch (err) {
            setError("User konnten nicht geladen werden!");
        } finally {
            setLoading(false);
        }
    }

    async function handleLoeschen(id: string) {
        if (!window.confirm("User wirklich löschen?")) return;
        try {
            await deleteUserById(id);
            setUsers(users.filter(u => u.id !== id));
        } catch (err) {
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
                            <p style={{ margin: 0, fontWeight: 600 }}>{user.name}</p>
                            <p className="text-muted" style={{ margin: 0, fontSize: "0.9rem" }}>
                                {user.email} · {user.role}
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