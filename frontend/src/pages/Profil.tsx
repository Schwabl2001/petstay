import { useState } from "react";
import { mockUser } from "../data/mockUser";


export default function Profile() {

  const [user, setUser] = useState(mockUser);

  const [editing, setEditing] = useState(false);


  function saveProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEditing(false);

  }

  return (

    <div>

      <h1>
        Mein Profil
      </h1>


      {!editing ? (

        <div>

          <h2>
            {user.name}
          </h2>

          <p>
            {user.email}
          </p>


          <p>
            Rolle: {user.role}
          </p>


          <button onClick={() => setEditing(true)}>
            Profil bearbeiten
          </button>


        </div>


      ) : (


        <form onSubmit={saveProfile}>


          <input
            value={user.name}
            onChange={(e) => 
              setUser({...user, name: e.target.value})
            }
          />


          <br />


          <input
            value={user.email}
            onChange={(e) =>
              setUser({...user, email: e.target.value})
            }
          />


          <br />


          <button type="submit">
            Speichern
          </button>


          <button
            type="button"
            onClick={() => setEditing(false)}
          >
            Abbrechen
          </button>


        </form>

      )}


    </div>

  );
}