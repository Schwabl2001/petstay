import { useEffect, useState } from 'react';
import './AdminPanel.css';

const API_BASE = 'http://localhost:8080/api';

function authHeaders(): HeadersInit {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/* ============================================================
 * Types — spiegeln die Backend-Response-DTOs
 * (UserResponseDTO, ListingResponseDTO, BookingResponseDTO)
 * ============================================================ */

interface AdminUser {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  profilePicture: string | null;
  userRole: string;
  enabled: boolean;
}

interface AdminPetType {
  petTypeId: number;
  type: string;
}

interface AdminBreed {
  breedId: number;
  name: string;
}

interface AdminDistrict {
  districtId: number;
  number: number;
  name: string;
}

interface AdminListing {
  listingId: number;
  petName: string;
  startDate: string;
  endDate: string;
  createdDate: string;
  district: AdminDistrict;
  active: boolean;
  closed: boolean;
  image: string | null;
  owner: AdminUser;
  petType: AdminPetType;
  breed: AdminBreed | null;
  customBreed: string | null;
  traits: string[];
}

interface AdminBooking {
  bookingRequestId: number;
  startDate: string;
  endDate: string;
  timestamp: string;
  bookingStatus: string;
  requester: AdminUser;
  listing: AdminListing;
}

type Tab = 'dashboard' | 'users' | 'listings' | 'bookings';

/* ============================================================
 * Hilfsfunktionen
 * ============================================================ */

function getInitials(firstName: string, lastName: string): string {
  return `${firstName?.[0] ?? ''}${lastName?.[0] ?? ''}`.toUpperCase();
}

function formatDate(iso: string): string {
  if (!iso) return '–';
  return new Date(iso).toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

/**
 * ANNAHME: BookingStatus-Enum-Werte (PENDING/ACCEPTED/REJECTED/COMPLETED/CANCELED).
 */
function bookingStatusMeta(status: string): { label: string; className: string } {
  switch (status) {
    case 'PENDING':
      return { label: 'Angefragt', className: 'admin__badge-pending' };
    case 'ACCEPTED':
      return { label: 'Bestätigt', className: 'admin__badge-accepted' };
    case 'REJECTED':
      return { label: 'Abgelehnt', className: 'admin__badge-rejected' };
    case 'CANCELED':
      return { label: 'Storniert', className: 'admin__badge-rejected' };
    case 'COMPLETED':
      return { label: 'Abgeschlossen', className: 'admin__badge-completed' };
    default:
      return { label: status, className: '' };
  }
}

/* ============================================================
 * Hauptkomponente
 * ============================================================ */

export default function AdminPanel() {
  const [tab, setTab] = useState<Tab>('dashboard');

  const [users, setUsers] = useState<AdminUser[] | null>(null);
  const [listings, setListings] = useState<AdminListing[] | null>(null);
  const [bookings, setBookings] = useState<AdminBooking[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = () => {
    fetch(`${API_BASE}/users`, { headers: authHeaders() })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setUsers)
      .catch(() => setError('User konnten nicht geladen werden.'));
  };

  const loadListings = () => {
    fetch(`${API_BASE}/listings`, { headers: authHeaders() })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setListings)
      .catch(() => setError('Listings konnten nicht geladen werden.'));
  };

  const loadBookings = () => {
    fetch(`${API_BASE}/bookings`, { headers: authHeaders() })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setBookings)
      .catch(() => setError('Buchungen konnten nicht geladen werden.'));
  };

  useEffect(() => {
    loadUsers();
    loadListings();
    loadBookings();
  }, []);

  /* ---------- User-Aktionen ---------- */

  const changeRole = async (userId: number, role: string) => {
    try {
      const res = await fetch(`${API_BASE}/users/${userId}/role`, {
        method: 'PATCH',
        headers: authHeaders(),
        body: JSON.stringify({ role }),
      });
      if (!res.ok) throw new Error((await res.text()) || `Fehler (${res.status})`);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Rolle konnte nicht geändert werden.');
    }
    loadUsers();
  };

  const toggleUserEnabled = async (user: AdminUser) => {
    try {
      const res = await fetch(`${API_BASE}/users/${user.userId}/status`, {
        method: 'PATCH',
        headers: authHeaders(),
        body: JSON.stringify({ enabled: !user.enabled }),
      });
      if (!res.ok) throw new Error((await res.text()) || `Fehler (${res.status})`);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status konnte nicht geändert werden.');
    }
    loadUsers();
  };

  const deleteUser = async (userId: number) => {
    if (!window.confirm('Diesen User wirklich endgültig löschen?')) return;
    try {
      const res = await fetch(`${API_BASE}/users/${userId}`, { method: 'DELETE', headers: authHeaders() });
      if (!res.ok) throw new Error((await res.text()) || `Fehler (${res.status})`);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'User konnte nicht gelöscht werden.');
    }
    loadUsers();
  };

  /* ---------- Listing-Aktionen ---------- */

  const toggleListingActive = async (listing: AdminListing) => {
    try {
      const res = await fetch(`${API_BASE}/listings/${listing.listingId}/status`, {
        method: 'PATCH',
        headers: authHeaders(),
        body: JSON.stringify({ active: !listing.active, closed: listing.closed }),
      });
      if (!res.ok) throw new Error((await res.text()) || `Fehler (${res.status})`);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status konnte nicht geändert werden.');
    }
    loadListings();
  };

  const toggleListingClosed = async (listing: AdminListing) => {
    try {
      const res = await fetch(`${API_BASE}/listings/${listing.listingId}/status`, {
        method: 'PATCH',
        headers: authHeaders(),
        body: JSON.stringify({ active: listing.active, closed: !listing.closed }),
      });
      if (!res.ok) throw new Error((await res.text()) || `Fehler (${res.status})`);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status konnte nicht geändert werden.');
    }
    loadListings();
  };

  const deleteListing = async (listingId: number) => {
    if (!window.confirm('Dieses Listing wirklich endgültig löschen?')) return;
    try {
      const res = await fetch(`${API_BASE}/listings/${listingId}`, { method: 'DELETE', headers: authHeaders() });
      if (!res.ok) throw new Error((await res.text()) || `Fehler (${res.status})`);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Listing konnte nicht gelöscht werden.');
    }
    loadListings();
  };

  /* ---------- Booking-Aktionen ---------- */

  const deleteBooking = async (bookingRequestId: number) => {
    if (!window.confirm('Diese Buchung wirklich endgültig löschen?')) return;
    try {
      const res = await fetch(`${API_BASE}/bookings/${bookingRequestId}`, {
        method: 'DELETE',
        headers: authHeaders(),
      });
      if (!res.ok) throw new Error((await res.text()) || `Fehler (${res.status})`);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Buchung konnte nicht gelöscht werden.');
    }
    loadBookings();
  };

  /* ============================================================
   * Rendering
   * ============================================================ */

  return (
    <div className="page container">
      <h1>Admin-Bereich</h1>

      {error && (
        <p className="badge admin__badge-rejected" style={{ marginBottom: '1rem' }}>
          {error}
        </p>
      )}

      <div className="admin__tabs">
        <button
          className={`admin__tab ${tab === 'dashboard' ? 'admin__tab--active' : ''}`}
          onClick={() => setTab('dashboard')}
        >
          Übersicht
        </button>
        <button
          className={`admin__tab ${tab === 'users' ? 'admin__tab--active' : ''}`}
          onClick={() => setTab('users')}
        >
          User{users ? ` (${users.length})` : ''}
        </button>
        <button
          className={`admin__tab ${tab === 'listings' ? 'admin__tab--active' : ''}`}
          onClick={() => setTab('listings')}
        >
          Listings{listings ? ` (${listings.length})` : ''}
        </button>
        <button
          className={`admin__tab ${tab === 'bookings' ? 'admin__tab--active' : ''}`}
          onClick={() => setTab('bookings')}
        >
          Buchungen{bookings ? ` (${bookings.length})` : ''}
        </button>
      </div>

      {/* ---------- Dashboard ---------- */}
      {tab === 'dashboard' && (
        <div className="grid grid-3 admin__stats">
          <div className="card">
            <p className="admin__stat-value">{users?.length ?? '–'}</p>
            <p className="admin__stat-label">User insgesamt</p>
            {users && (
              <div className="admin__stat-breakdown">
                <span className="badge">{users.filter((u) => u.userRole === 'ADMIN').length} Admins</span>
                <span className="badge admin__badge-rejected">
                  {users.filter((u) => !u.enabled).length} gesperrt
                </span>
              </div>
            )}
          </div>

          <div className="card">
            <p className="admin__stat-value">{listings?.length ?? '–'}</p>
            <p className="admin__stat-label">Listings insgesamt</p>
            {listings && (
              <div className="admin__stat-breakdown">
                <span className="badge admin__badge-accepted">
                  {listings.filter((l) => l.active && !l.closed).length} aktiv
                </span>
                <span className="badge">{listings.filter((l) => l.closed).length} abgeschlossen</span>
              </div>
            )}
          </div>

          <div className="card">
            <p className="admin__stat-value">{bookings?.length ?? '–'}</p>
            <p className="admin__stat-label">Buchungen insgesamt</p>
            {bookings && (
              <div className="admin__stat-breakdown">
                {(['PENDING', 'ACCEPTED', 'REJECTED', 'COMPLETED', 'CANCELED'] as const).map((s) => {
                  const count = bookings.filter((b) => b.bookingStatus === s).length;
                  if (count === 0) return null;
                  const meta = bookingStatusMeta(s);
                  return (
                    <span key={s} className={`badge ${meta.className}`}>
                      {count} {meta.label}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ---------- User-Tabelle ---------- */}
      {tab === 'users' && (
        <div className="admin__table-wrapper">
          {!users ? (
            <p className="admin__empty">Lädt …</p>
          ) : users.length === 0 ? (
            <p className="admin__empty">Keine User vorhanden.</p>
          ) : (
            <table className="admin__table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Username</th>
                  <th>Rolle</th>
                  <th>Status</th>
                  <th>Aktionen</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.userId}>
                    <td>
                      <div className="admin__cell-user">
                        <div className="admin__avatar">
                          {u.profilePicture ? (
                            <img src={u.profilePicture} alt="" />
                          ) : (
                            getInitials(u.firstName, u.lastName)
                          )}
                        </div>
                        <div>
                          <div className="admin__name">
                            {u.firstName} {u.lastName}
                          </div>
                          <div className="admin__subtext">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{u.username}</td>
                    <td>
                      <select
                        className="admin__role-select"
                        value={u.userRole}
                        onChange={(e) => changeRole(u.userId, e.target.value)}
                      >
                        <option value="USER">USER</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </td>
                    <td>
                      <span className={`badge ${u.enabled ? 'admin__badge-accepted' : 'admin__badge-rejected'}`}>
                        {u.enabled ? 'Aktiv' : 'Gesperrt'}
                      </span>
                    </td>
                    <td>
                      <div className="admin__actions">
                        <button className="admin__btn-sm" onClick={() => toggleUserEnabled(u)}>
                          {u.enabled ? 'Sperren' : 'Entsperren'}
                        </button>
                        <button
                          className="admin__btn-sm admin__btn-sm--danger"
                          onClick={() => deleteUser(u.userId)}
                        >
                          Löschen
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* ---------- Listings-Tabelle ---------- */}
      {tab === 'listings' && (
        <div className="admin__table-wrapper">
          {!listings ? (
            <p className="admin__empty">Lädt …</p>
          ) : listings.length === 0 ? (
            <p className="admin__empty">Keine Listings vorhanden.</p>
          ) : (
            <table className="admin__table">
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Owner</th>
                  <th>Ort</th>
                  <th>Zeitraum</th>
                  <th>Status</th>
                  <th>Aktionen</th>
                </tr>
              </thead>
              <tbody>
                {listings.map((l) => (
                  <tr key={l.listingId}>
                    <td>
                      <div className="admin__cell-user">
                        <div className="admin__avatar">
                          {l.image ? <img src={l.image} alt="" /> : l.petName?.[0]?.toUpperCase()}
                        </div>
                        <div>
                          <div className="admin__name">{l.petName}</div>
                          <div className="admin__subtext">
                            {l.petType?.type}
                            {l.breed ? ` · ${l.breed.name}` : l.customBreed ? ` · ${l.customBreed}` : ''}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      {l.owner.firstName} {l.owner.lastName}
                    </td>
                    <td>{l.district?.name}</td>
                    <td>
                      {formatDate(l.startDate)} – {formatDate(l.endDate)}
                    </td>
                    <td>
                      <div className="admin__stat-breakdown">
                        <span className={`badge ${l.active ? 'admin__badge-accepted' : 'admin__badge-rejected'}`}>
                          {l.active ? 'Aktiv' : 'Inaktiv'}
                        </span>
                        {l.closed && <span className="badge">Abgeschlossen</span>}
                      </div>
                    </td>
                    <td>
                      <div className="admin__actions">
                        <button className="admin__btn-sm" onClick={() => toggleListingActive(l)}>
                          {l.active ? 'Deaktivieren' : 'Aktivieren'}
                        </button>
                        <button className="admin__btn-sm" onClick={() => toggleListingClosed(l)}>
                          {l.closed ? 'Wieder öffnen' : 'Abschließen'}
                        </button>
                        <button
                          className="admin__btn-sm admin__btn-sm--danger"
                          onClick={() => deleteListing(l.listingId)}
                        >
                          Löschen
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* ---------- Bookings-Tabelle ---------- */}
      {tab === 'bookings' && (
        <div className="admin__table-wrapper">
          {!bookings ? (
            <p className="admin__empty">Lädt …</p>
          ) : bookings.length === 0 ? (
            <p className="admin__empty">Keine Buchungen vorhanden.</p>
          ) : (
            <table className="admin__table">
              <thead>
                <tr>
                  <th>Anfragender</th>
                  <th>Listing</th>
                  <th>Zeitraum</th>
                  <th>Status</th>
                  <th>Aktionen</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => {
                  const meta = bookingStatusMeta(b.bookingStatus);
                  return (
                    <tr key={b.bookingRequestId}>
                      <td>
                        {b.requester.firstName} {b.requester.lastName}
                        <div className="admin__subtext">{b.requester.email}</div>
                      </td>
                      <td>{b.listing.petName}</td>
                      <td>
                        {formatDate(b.startDate)} – {formatDate(b.endDate)}
                      </td>
                      <td>
                        <span className={`badge ${meta.className}`}>{meta.label}</span>
                      </td>
                      <td>
                        <div className="admin__actions">
                          <button
                            className="admin__btn-sm admin__btn-sm--danger"
                            onClick={() => deleteBooking(b.bookingRequestId)}
                          >
                            Löschen
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}