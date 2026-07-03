import type { Listing } from '../types/Index'

interface Props {
  listing: Listing
}

export default function ListingCard({ listing }: Props) {
  return (
    <div className="card card-hover listing-card">

      <div className="listing-card__image">
        🐾
      </div>

      <div className="listing-card__body">

        <h3>
          {listing.petName}
          <p className="text-muted">{listing.petDescription}</p>
          {listing.petType.type}
        </h3>

        <img
  src="https://placedog.net/400/200"
  alt="Platzhalterbild"
  style={{ width: "300px", height: "200px", objectFit: "cover", borderRadius: "8px" }}
/>

        <p className="text-muted">
          Ort: {listing.location}
        </p>

        <p className="text-muted">
          Von: {listing.startDate} 
          <p></p>
          Bis: {listing.endDate}
        </p>

         <p className="text-muted">
          Anzeige geschalten von: {listing.owner.username}
        </p>


      </div>

    </div>
  )
}