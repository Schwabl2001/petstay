import { useState } from "react";
import type { User } from "../types/Index";

const initialUsers: User[] = [
    { id: "u1", name: "Ilse Baumgartner", email: "i.baumi@gmx.at", role: "Tierbesitzer", status: "ACTIVE" },
    { id: "u2", name: "Miriam Göstl", email: "göstlinger@hotmail.com", role: "Tiersitter", status: "ACTIVE" },
    { id: "u3", name: "Max Mustermann", email: "max@example.com", role: "Tierbesitzer", status: "ACTIVE" },
];

export default function AdminPanel() {

    const [users, setUsers] = useState<User[]>(initialUsers);

    function handleBlock(id: string) {
        setUsers(users.map(u =>
            u.id === id ? { ...u, status: "BLOCKED" } : u
        ));
    }

    function handleUnblock(id: string) {
        setUsers(users.map(u =>
            u.id === id ? { ...u, status: "ACTIVE" } : u
        ));
    }

    function handleDelete(id: string) {
        if (window.confirm("User wirklich löschen?")) {
            setUsers(users.filter(u => u.id !== id));
        }
    }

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
                            <span className="badge" style={{
                                background: user.status === "BLOCKED" ? "var(--color-danger)" : "var(--color-success)",
                                color: "white",
                                marginTop: "0.25rem"
                            }}>
                                {user.status === "BLOCKED" ? "Gesperrt" : "Aktiv"}
                            </span>
                        </div>

                        <div style={{ display: "flex", gap: "0.5rem" }}>
                            {user.status === "ACTIVE" ? (
                                <button
                                    className="btn btn-outline"
                                    onClick={() => handleBlock(user.id)}
                                >
                                    Sperren
                                </button>
                            ) : (
                                <button
                                    className="btn btn-primary"
                                    onClick={() => handleUnblock(user.id)}
                                >
                                    Entsperren
                                </button>
                            )}
                            <button
                                className="btn"
                                style={{ background: "var(--color-danger)", color: "white" }}
                                onClick={() => handleDelete(user.id)}
                            >
                                Löschen
                            </button>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}