import { mockListings } from "../data/mockListings";
import ListingCard from "../components/ListingCard";


export default function Search() {

  return (

    <div>

      <h1>
        Anzeigen durchsuchen
      </h1>


      <div>


        <h3>
          Filter
        </h3>


        <label>
          Tierart
        </label>

        <select>
          <option>
            Alle
          </option>

          <option>
            Hund
          </option>

          <option>
            Katze
          </option>

        </select>


        <br />


        <label>
          Rasse
        </label>

        <input placeholder="Golden Retriever" />


        <br />


        <label>
          Ort
        </label>

        <input placeholder="Wien" />


        <br />


        <button>
          Filtern
        </button>



        <h3>
          Ergebnisse
        </h3>


        <p>
          {mockListings.length} Anzeigen gefunden
        </p>


        {

          mockListings.map((listing) => (

            <ListingCard
              key={listing.id}
              listing={listing}
            />

          ))

        }


      </div>

    </div>

  );
}