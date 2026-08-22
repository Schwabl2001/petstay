<div align="center">

# 🐾 PetStay

### Vermittlungsplattform für Tierbetreuung

Eine Art *„Airbnb für Tierbetreuung“* — Tierbesitzer finden passende, vertrauenswürdige Sitter in ihrer Umgebung.

![Java](https://img.shields.io/badge/java-%23ED8B00.svg?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring](https://img.shields.io/badge/spring-%236DB33F.svg?style=for-the-badge&logo=spring&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/postgresql-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Docker](https://img.shields.io/badge/docker-%232496ED.svg?style=for-the-badge&logo=docker&logoColor=white)
![Git](https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white)

</div>

---

## 📖 Über das Projekt

PetStay bringt Tierbesitzer und Tiersitter zusammen: Tierbesitzer erstellen Anzeigen mit Angaben zu Tier, Zeitraum
und Bezirk, Tiersitter durchsuchen diese und senden Buchungsanfragen. Nach Annahme einer Anfrage können beide
Parteien über einen integrierten Echtzeit-Chat kommunizieren und sich im Anschluss gegenseitig bewerten.

Umgesetzt als Full-Stack-Teamprojekt zu dritt, in ca. 6 Wochen (Juni – Juli 2026).

---

## ✨ Features

**Für Tierbesitzer**
- Anzeigen erstellen, bearbeiten und verwalten (aktiv/inaktiv/abgeschlossen)
- Buchungsanfragen annehmen oder ablehnen
- Vorlagen-Funktion: letzte Anzeige als Basis für eine neue übernehmen

**Für Tiersitter**
- Anzeigen durchsuchen und filtern (Tierart, Rasse, Bezirk, Zeitraum)
- Buchungsanfragen stellen und deren Status verfolgen
- Sitter-Badges („Topsitter“ / „Legendärer Sitter“) basierend auf Bewertungsanzahl und -durchschnitt

**Plattform-weit**
- Echtzeit-Chat pro Buchung (WebSocket/STOMP)
- Gegenseitiges Bewertungssystem nach abgeschlossener Betreuung
- E-Mail-Registrierung mit Login/Logout, JWT-basierte Authentifizierung
- Admin-Bereich: Userverwaltung, Anzeigen- und Buchungsübersicht, rollenbasierte Zugriffskontrolle
- Downloadbare Vertragsvorlage für die Betreuungsvereinbarung

---

## 🛠️ Tech-Stack

| Bereich | Technologien |
|---|---|
| **Backend** | Java, Spring Boot, Spring Security, Spring Data JPA / Hibernate |
| **Datenbank** | PostgreSQL |
| **Echtzeit-Kommunikation** | WebSocket (STOMP über SockJS) |
| **Frontend** | React, TypeScript, React Router |
| **Auth** | JWT (JSON Web Token), rollenbasierte Zugriffskontrolle (USER / ADMIN) |
| **Deployment** | Docker, Docker Compose |
| **Sonstiges** | Git / GitHub, REST-API-Design |

---

## 🏗️ Technische Highlights

Ein paar Stellen, die über einfaches CRUD hinausgehen:

- **Automatisierte Buchungslogik** — nimmt ein Sitter eine Anfrage an, laufen serverseitig automatisch mehrere
  Folgeaktionen: die Anzeige wird deaktiviert, alle anderen offenen Anfragen zur selben Anzeige werden automatisch
  abgelehnt (inklusive Benachrichtigung der Betroffenen), transaktional abgesichert.
- **Eigener WebSocket-Auth-Interceptor** — validiert JWTs beim STOMP-Verbindungsaufbau, da der reguläre
  HTTP-Header-Mechanismus dafür nicht greift.
- **Rollenbasierte Sicherheitsschicht** — durchgängig auf `authenticated()`/`hasRole()` aufgebaut statt offener
  Endpunkte, inklusive Schutz kritischer Konten (z. B. kann sich ein Admin nicht selbst die eigenen Rechte entziehen).
- **Bewertungsbasiertes Badge-System** — Sitter-Status wird dynamisch aus Bewertungsanzahl und -durchschnitt berechnet,
  nicht manuell vergeben.

---

## 📸 Screenshots

<!-- Screenshots hier ergänzen, z.B.: -->
<!-- ![Startseite](./docs/screenshots/home.png) -->
<!-- ![Suche](./docs/screenshots/search.png) -->
<!-- ![Chat](./docs/screenshots/chat.png) -->

*(Screenshots folgen)*

---

## 🚀 Lokal starten

Voraussetzung: Docker & Docker Compose installiert.

```bash
git clone <repo-url>
cd petstay
docker-compose up -d
```

Backend läuft danach auf `http://localhost:8080`, PostgreSQL auf Port `5439`.
Frontend separat starten:

```bash
cd frontend
npm install
npm run dev
```

---

## 👥 Team

Teamprojekt, umgesetzt von drei Mitschülern im Rahmen der Ausbildung:

- [Dein Name] — GitHub-Profil hier verlinken
- [Teammitglied 2]
- [Teammitglied 3]

---

<div align="center">

*Entstanden als Ausbildungsprojekt · Juni – Juli 2026*

</div>
