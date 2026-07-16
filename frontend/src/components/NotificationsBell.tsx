import { useEffect, useState } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import type { User } from "../types/Index"; 

interface Props {
    currentUser: User | null;
}

export default function NotificationBell({ currentUser }: Props) {
    const [notifications, setNotifications] = useState<string[]>([]);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!currentUser) return;

        const client = new Client({
            webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
            connectHeaders: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            onConnect: () => {
                client.subscribe(
                    `/user/${currentUser.id}/notifications`,
                    (message) => {
                        setNotifications(prev => [message.body, ...prev]);
                    }
                );
            }
        });

        client.activate();
        return () => void client.deactivate();
    }, [currentUser]);

    return (
        <div style={{ position: "relative", display: "inline-block" }}>
            <button
                className="navbar__link"
                onClick={() => setOpen(!open)}
                style={{ background: "none", border: "none", cursor: "pointer" }}
            >
                🔔
                {notifications.length > 0 && (
                    <span style={{
                        background: "red",
                        color: "white",
                        borderRadius: "50%",
                        padding: "2px 6px",
                        fontSize: "0.75rem",
                        marginLeft: "4px"
                    }}>
                        {notifications.length}
                    </span>
                )}
            </button>

            {open && (
                <div style={{
                    position: "absolute",
                    right: 0,
                    top: "100%",
                    background: "white",
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    padding: "1rem",
                    minWidth: "250px",
                    zIndex: 100,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                }}>
                    <h4 style={{ marginBottom: "0.5rem" }}>Benachrichtigungen</h4>
                    {notifications.length === 0 ? (
                        <p className="text-muted">Keine neuen Benachrichtigungen</p>
                    ) : (
                        notifications.map((n, i) => (
                            <div key={i} style={{
                                padding: "0.5rem",
                                borderBottom: "1px solid #eee",
                                fontSize: "0.9rem"
                            }}>
                                {n}
                            </div>
                        ))
                    )}
                    {notifications.length > 0 && (
                        <button
                            className="btn btn-outline"
                            style={{ marginTop: "0.5rem", width: "100%" }}
                            onClick={() => setNotifications([])}
                        >
                            Alle gelesen
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}