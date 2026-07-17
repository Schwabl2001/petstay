import type { Listing, User } from '../types/Index'
import { Link } from 'react-router-dom'
import TopSitterBadge from './TopSitterBadge'
import './ListingCard.css'

interface Props {
  listing: Listing
  currentUser: User | null
  onBook?: (listingId: number) => void
  isBooked?: boolean
  /** Zeigt einen Aktiv/Inaktiv/Abgeschlossen-Badge auf dem Bild — nur für den Besitzer relevant (z.B. MyListings). */
  showOwnerStatus?: boolean
}

function getInitial(name: string): string {
  return name?.[0]?.toUpperCase() ?? '?'
}

function formatDate(value: string): string {
  if (!value) return '–'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export default function ListingCard({ listing, currentUser, onBook, isBooked, showOwnerStatus }: Props) {
  const breedLabel = listing.breed?.name ?? listing.customBreed ?? null

  return (
    <div className="card card-hover listing-card">

      <div className="listing-card__image-wrap">
        {listing.image ? (
          <img className="listing-card__image" src={listing.image} alt={listing.petName} />
        ) : (
          <div className="listing-card__image-fallback" aria-hidden="true">🐾</div>
        )}

        {showOwnerStatus && (
          <span
            className={`listing-card__status-badge ${
              listing.closed
                ? 'listing-card__status-badge--closed'
                : listing.active
                  ? 'listing-card__status-badge--active'
                  : 'listing-card__status-badge--inactive'
            }`}
          >
            {listing.closed ? 'Abgeschlossen' : listing.active ? 'Aktiv' : 'Inaktiv'}
          </span>
        )}
      </div>

      <div className="listing-card__body">

        <h3 className="listing-card__title">{listing.petName}</h3>

        <p className="listing-card__meta">
          {listing.petType.type}
          {breedLabel ? ` · ${breedLabel}` : ''}
        </p>

        {listing.traits && listing.traits.length > 0 && (
          <div className="listing-card__traits">
            {listing.traits.map((tag) => (
              <span key={tag} className="badge badge-accent">{tag}</span>
            ))}
          </div>
        )}

        <div className="listing-card__facts">
          <span>
            <span className="listing-card__fact-label">Ort: </span>
            {listing.district.number}. Bezirk - {listing.district.name}
          </span>
          <span>
            <span className="listing-card__fact-label">Zeitraum: </span>
            {formatDate(String(listing.startDate))} – {formatDate(String(listing.endDate))}
          </span>
        </div>

        <Link to={`/users/${listing.owner.userId}`} className="listing-card__owner-row">
          <div className="listing-card__owner-avatar">
            {getInitial(listing.owner.username)}
          </div>
          <span className="listing-card__owner-name">{listing.owner.username}</span>
          <TopSitterBadge userId={listing.owner.userId} />
        </Link>
        <p className="text-muted">
          Von: {listing.startDate}
        </p>
        <p className="text-muted">
          Bis: {listing.endDate}
        </p>

        <p className="text-muted" style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
          Anzeige geschalten von: {listing.owner.username}
          <TopSitterBadge
            reviewCount={listing.owner.reviewCount}
            averageRating={listing.owner.averageRating}
          />
        </p>

        {currentUser && listing.owner?.username !== currentUser.username && (
          <button
            className={`listing-card__cta ${isBooked || !listing.active ? 'btn btn-outline' : 'btn btn-primary'}`}
            onClick={() => !isBooked && listing.active && onBook?.(listing.listingId)}
            disabled={isBooked || !listing.active}
          >
            {isBooked ? 'Angefragt ✓' : !listing.active ? 'Nicht verfügbar' : 'Anfragen'}
          </button>
        )}

      </div>

    </div>
  )
}