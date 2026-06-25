import { useState } from "react";
import type { User } from "../types/Index";

interface Props {
  currentUser: User | null;
  setCurrentUser: (user: User) => void;
}

export default function Profile({ currentUser, setCurrentUser }: Props) {

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<User | null>(currentUser);

  if (!currentUser) {
    return <p>Kein User eingeloggt.</p>;
  }

  function saveProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!draft) return;

    setCurrentUser(draft);
    setEditing(false);
  }

  return (
    <div className="page container">
      <h1>Mein Profil</h1>

      {!editing ? (
        <div className="card profile-card">
          <div className="profile-card__avatar">🐾</div>

          <h2>{currentUser.name}</h2>
          <p className="text-muted">{currentUser.email}</p>

          <button className="btn btn-primary btn-block" onClick={() => { setDraft(currentUser); setEditing(true); }}>
            Profil bearbeiten
          </button>
        </div>

      ) : (
        <div className="card profile-card">
          <form onSubmit={saveProfile} className="profile-card__edit">

            <div className="field">
              <label>Name</label>
              <input
                className="input"
                value={draft?.name || ""}
                onChange={(e) => setDraft({ ...draft!, name: e.target.value })}
              />
            </div>

            <div className="field">
              <label>E-Mail</label>
              <input
                className="input"
                value={draft?.email || ""}
                onChange={(e) => setDraft({ ...draft!, email: e.target.value })}
              />
            </div>

            <div className="profile-card__actions">
              <button type="submit" className="btn btn-primary btn-block">
                Speichern
              </button>
              <button type="button" className="btn btn-outline btn-block" onClick={() => setEditing(false)}>
                Abbrechen
              </button>
            </div>

          </form>
        </div>
      )}
    </div>
  );
}