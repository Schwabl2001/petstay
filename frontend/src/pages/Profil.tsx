import { useEffect, useState } from "react";
import type { User } from "../types/Index";
import ReviewsList from "../components/ReviewsList";
import TopSitterBadge from "../components/TopSitterBadge";
import { fetchUserById } from "../services/api";
import "./Profil.css";

interface Props {
  currentUser: User | null;
  setCurrentUser: (user: User) => void;
}

export default function Profile({ currentUser, setCurrentUser }: Props) {

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<User | null>(currentUser);
  const [profilBildUrl, setProfilBildUrl] = useState(
    currentUser?.profilePicture || ""
  );
  const [bildVorschau, setBildVorschau] = useState(
    currentUser?.profilePicture || ""
  );
  const [reviewStats, setReviewStats] = useState({ reviewCount: 0, averageRating: 0 });

  // NEU: Bewertungsstats für den eigenen Badge nachladen.
  // currentUser bringt diese Werte nicht mit (kommt beim Login aus AuthDTO,
  // nicht aus UserResponseDTO), deshalb extra Request per fetchUserById.
  useEffect(() => {
    if (!currentUser) return;
    fetchUserById(Number(currentUser.id))
      .then(data => setReviewStats({ reviewCount: data.reviewCount, averageRating: data.averageRating }))
      .catch(err => console.error("Bewertungsstatistik konnte nicht geladen werden", err));
  }, [currentUser?.id]);

  if (!currentUser) {
    return <p>Kein User eingeloggt.</p>;
  }

  async function handleBildAuswahl(e: React.ChangeEvent<HTMLInputElement>) {
    const datei = e.target.files?.[0];
    if (!datei) return;
    const lokaleVorschau = URL.createObjectURL(datei);
    setBildVorschau(lokaleVorschau);

    try {
      const formData = new FormData();
      formData.append("file", datei);

      const response = await fetch(
        "http://localhost:8080/api/files/upload",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Upload fehlgeschlagen");
      }

      const imageUrl = await response.text();
      setProfilBildUrl(imageUrl);
    } catch (error) {
      console.error(error);
      alert("Bild konnte nicht hochgeladen werden.");
    }
  }

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();

    if (!currentUser || !draft) return;

    const user = currentUser;

    const updatedUser = {
        firstName: draft.firstName,
        lastName: draft.lastName,
        username: draft.username,
        profilePicture: profilBildUrl,
    };

    try {
        const response = await fetch(
            `http://localhost:8080/api/users/${user.id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify(updatedUser),
            }
        );

        if (!response.ok) {
            throw new Error("Profil speichern fehlgeschlagen");
        }

        const savedUser = await response.json();

        setCurrentUser({
            id: user.id,
            name: user.name,
            username: savedUser.username,
            firstName: savedUser.firstName,
            lastName: savedUser.lastName,
            email: user.email,
            role: user.role,
            status: user.status,
            profilePicture: savedUser.profilePicture
        });

        setEditing(false);

    } catch (error) {
        console.error(error);
        alert("Profil konnte nicht gespeichert werden");
    }
}

  return (
    <div className="container section">
      {!editing ? (
        <>
          <div className="card profile-card">
            <div className="profile-card__avatar-large">
              {currentUser.profilePicture ? (
                <img
                  src={currentUser.profilePicture}
                  alt="Profil"
                />
              ) : (
                "🐾"
              )}

            </div>
            <h2 className="profile-username" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", flexWrap: "wrap" }}>
              {currentUser.username}
              <TopSitterBadge reviewCount={reviewStats.reviewCount} averageRating={reviewStats.averageRating} />
            </h2>
            <p>
              {currentUser.firstName} {currentUser.lastName}
            </p>

            <button
              className="btn btn-primary btn-block"
              onClick={() => {
                setDraft(currentUser);
                setBildVorschau(
                  currentUser.profilePicture || ""
                );
                setProfilBildUrl(
                  currentUser.profilePicture || ""
                );
                setEditing(true);
              }}
            >
              Profil bearbeiten
            </button>
          </div>

          <ReviewsList userId={Number(currentUser.id)} />
        </>
      ) : (
        <div className="card profile-card">
          <form onSubmit={saveProfile}>
            <div className="profile-edit-image">
              <div className="profile-card__avatar-edit">
                {bildVorschau ? (
                  <img
                    src={bildVorschau}
                    alt="Vorschau"
                  />
                ) : (
                  "🐾"
                )}
              </div>

              <label className="btn btn-outline">
                Bild auswählen
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleBildAuswahl}
                />

              </label>
            </div>

            <div className="field">
              <label>Vorname</label>
              <input
                className="input"
                value={draft?.firstName || ""}
                onChange={(e) =>
                  setDraft({...draft!, firstName: e.target.value})
                }
              />
            </div>

            <div className="field">
              <label>Nachname</label>
              <input
                className="input"
                value={draft?.lastName || ""}
                onChange={(e) =>
                  setDraft({...draft!, lastName: e.target.value})
                }
              />
            </div>

            <div className="field">
              <label>Username</label>
              <input
                className="input"
                value={draft?.username || ""}
                onChange={(e) =>
                  setDraft({...draft!, username: e.target.value})
                }
              />
            </div>

            <div className="profile-card__actions">
              <button
                type="submit"
                className="btn btn-primary"
              >
                Speichern
              </button>

              <button
                type="button"
                className="btn btn-outline"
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