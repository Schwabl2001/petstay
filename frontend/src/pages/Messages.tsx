import { useState } from "react";
import { mockConversations, type MockConversation } from "../data/mockChats";
import type { User } from "../types/Index";
import "./Message.css";

interface Props {
  currentUser: User | null;
}

export default function Messages({ currentUser }: Props) {

  const [aktiveKonversation, setAktiveKonversation] = useState<MockConversation | null>(null);
  const [nachricht, setNachricht] = useState("");

  if (!currentUser) return null;

  function handleSenden(e: React.FormEvent) {
    e.preventDefault();
    if (!nachricht.trim() || !aktiveKonversation) return;

    // TODO: POST /api/message ans Backend senden
    // await postData('/message', { text: nachricht, bookingRequestId: aktiveKonversation.id })

    const neueNachricht = {
      id: Date.now().toString(),
      fromUserId: "ME",
      text: nachricht,
      timestamp: new Date().toLocaleTimeString("de-AT", { hour: "2-digit", minute: "2-digit" })
    };

    setAktiveKonversation({
      ...aktiveKonversation,
      messages: [...aktiveKonversation.messages, neueNachricht],
      lastMessage: nachricht
    });
    setNachricht("");
  }

  return (
    <div className="chat-layout">

      {/* Linke Spalte: Konversationsliste */}
      <aside className="chat-sidebar">
        <h2 className="chat-sidebar__title">Nachrichten</h2>

        {mockConversations.length === 0 ? (
          <p className="text-muted" style={{ padding: "1rem" }}>
            Noch keine Nachrichten. Chats erscheinen sobald eine Buchungsanfrage bestätigt wurde.
          </p>
        ) : (
          mockConversations.map((konv) => (
            <div
              key={konv.id}
              className={`chat-preview ${aktiveKonversation?.id === konv.id ? "chat-preview--active" : ""}`}
              onClick={() => setAktiveKonversation(konv)}
            >
              <div className="chat-preview__avatar">🐾</div>
              <div className="chat-preview__info">
                <p className="chat-preview__name">{konv.partnerName}</p>
                <p className="chat-preview__last">{konv.lastMessage}</p>
              </div>
              <span className="chat-preview__time">{konv.timestamp}</span>
            </div>
          ))
        )}
      </aside>

      {/* Rechte Spalte: aktiver Chat */}
      {aktiveKonversation ? (
        <div className="chat-window">

          <div className="chat-window__header">
            <div className="chat-preview__avatar">🐾</div>
            <h3 style={{ margin: 0 }}>{aktiveKonversation.partnerName}</h3>
          </div>

          <div className="chat-window__messages">
            {aktiveKonversation.messages.map((msg) => {
              const istMeins = msg.fromUserId === "ME" || msg.fromUserId === currentUser.id;
              console.log("msg.fromUserId:", msg.fromUserId, "currentUser.id:", currentUser.id, "istMeins:", istMeins);
              return (
                <div
                  key={msg.id}
                  className={`chat-bubble ${istMeins ? "chat-bubble--mine" : "chat-bubble--theirs"}`}
                >
                  <p className="chat-bubble__text">{msg.text}</p>
                  <span className="chat-bubble__time">{msg.timestamp}</span>
                </div>
              );
            })}
          </div>

          <form className="chat-window__input" onSubmit={handleSenden}>
            <input
              className="input"
              placeholder="Nachricht schreiben..."
              value={nachricht}
              onChange={(e) => setNachricht(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Senden
            </button>
          </form>

        </div>
      ) : (
        <div className="chat-window chat-window--empty">
          <p className="text-muted">Wähle eine Konversation aus.</p>
        </div>
      )}

    </div>
  );
}