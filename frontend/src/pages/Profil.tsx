import { useState } from "react";
import type { User } from "../types/Index";

interface Props {
  currentUser: User | null;
  setCurrentUser: (user: User) => void;
}

export default function Profile({ currentUser, setCurrentUser }: Props) {

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<User | null>(currentUser);
  const [profilBildUrl, setProfilBildUrl] = useState(currentUser?.profileImageUrl || "");
  const [bildVorschau, setBildVorschau] = useState(currentUser?.profileImageUrl || "");

  if (!currentUser) {
    return <p>Kein User eingeloggt.</p>;
  }

  function handleBildAuswahl(e: React.ChangeEvent<HTMLInputElement>) {
    const datei = e.target.files?.[0];
    if (!datei) return;

    const reader = new FileReader();
    reader.onload = () => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement("canvas");
            canvas.width = 36;
            canvas.height = 36;
            const ctx = canvas.getContext("2d");

            const size = Math.min(img.width, img.height);
            const x = (img.width - size) / 2;
            const y = (img.height - size) / 2;
            ctx?.drawImage(img, x, y, size, size, 0, 0, 36, 36);

            const verkleinertesBild = canvas.toDataURL("image/jpeg", 0.9);
            setBildVorschau(verkleinertesBild);
            setProfilBildUrl(verkleinertesBild);
        };
        img.src = reader.result as string;
    };
    reader.readAsDataURL(datei);

    // TODO: später Bild ans Backend hochladen
    // const formData = new FormData();
    // formData.append("image", datei);
    // await fetch(`${BASE_URL}/user/${currentUser.id}/image`, {
    //   method: "POST",
    //   headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    //   body: formData
    // });
  }

  async function saveProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!draft) return;

    const updatedUser = {
      ...draft,
      profileImageUrl: profilBildUrl || undefined
    };

    // TODO: PUT /api/user/{id} ans Backend senden
    setCurrentUser(updatedUser);
    setEditing(false);
  }

  return (
    <div className="page container">
      <h1>Mein Profil</h1>

      {!editing ? (
        <div className="card profile-card">

          <div className="profile-card__avatar">
            {currentUser.profileImageUrl ? (
              <img
                src={currentUser.profileImageUrl}
                alt="Profilbild"
                style={{ width: "88px", height: "88px", borderRadius: "50%", objectFit: "cover" }}
              />
            ) : (
              "🐾"
            )}
          </div>

          <h2 style={{ margin: "0.5rem 0 0.1rem" }}>
            {currentUser.username}
          </h2>

          <p className="text-muted" style={{ margin: "0 0 0.25rem" }}>
            {currentUser.firstName} {currentUser.lastName}
          </p>

          <button
            className="btn btn-primary btn-block"
            style={{ marginTop: "1.5rem" }}
            onClick={() => { setDraft(currentUser); setEditing(true); }}
          >
            Profil bearbeiten
          </button>
        </div>

      ) : (
        <div className="card profile-card">
          <form onSubmit={saveProfile} className="profile-card__edit">

            {/* Profilbild Upload */}
            <div className="field">
              <label>Profilbild</label>

              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
                <div style={{
                  width: "64px", height: "64px", borderRadius: "50%",
                  background: "var(--color-surface-alt)",
                  overflow: "hidden", display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "1.5rem", flexShrink: 0
                }}>
                  {bildVorschau ? (
                    <img src={bildVorschau} alt="Vorschau"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : "🐾"}
                </div>

                <label style={{
                  cursor: "pointer", padding: "0.5rem 1rem",
                  background: "var(--color-surface-alt)",
                  border: "1.5px solid var(--color-border)",
                  borderRadius: "var(--radius-pill)", fontSize: "0.9rem",
                  fontWeight: 600, color: "var(--color-primary)"
                }}>
                  Bild auswählen
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleBildAuswahl}
                    style={{ display: "none" }}
                  />
                </label>
              </div>
            </div>

            <div className="field">
              <label>Vorname</label>
              <input
                className="input"
                value={draft?.firstName || ""}
                onChange={(e) => setDraft({ ...draft!, firstName: e.target.value })}
              />
            </div>

            <div className="field">
              <label>Nachname</label>
              <input
                className="input"
                value={draft?.lastName || ""}
                onChange={(e) => setDraft({ ...draft!, lastName: e.target.value })}
              />
            </div>

            <div className="field">
              <label>Username</label>
              <input
                className="input"
                value={draft?.username || ""}
                onChange={(e) => setDraft({ ...draft!, username: e.target.value })}
              />
            </div>

            <div className="profile-card__actions">
              <button type="submit" className="btn btn-primary btn-block">
                Speichern
              </button>
              <button
                type="button"
                className="btn btn-outline btn-block"
                onClick={() => setEditing(false)}
              >
                Abbrechen
              </button>
            </div>

          </form>
        </div>
      )}
    </div>
  );
}