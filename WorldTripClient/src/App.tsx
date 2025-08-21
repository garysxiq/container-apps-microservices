import { useState } from "react";
import "./App.css";

type TripInfo = {
  tripId: number;
  location: string;
  photoUrl: string;
  price: number;
};

function App() {
  const [trips, setTrips] = useState<TripInfo[]>([]);
  const [loading, setLoading] = useState(false);

  // Use Vite's import.meta.env for environment variables
  const apiBaseUrl = import.meta.env.VITE_DOTNET_FQDN || "http://localhost:5096";

  const fetchTripInfo = () => {
    setLoading(true);
    fetch(`${apiBaseUrl}/tripInfo`)
      .then((response) => response.json())
      .then((data) => setTrips(data))
      .catch((error) =>
        console.error("Error fetching trip information:", error)
      )
      .finally(() => setLoading(false));
  };

  return (
    <>
      <img src="logo_small.jpg" />
      <h1>WorldTrip Planner</h1>
      <div className="content">
        <button onClick={fetchTripInfo} disabled={loading}>
          {loading ? "Loading..." : "Get Trip Information"}
        </button>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <table className="trip-table">
            <thead>
              <tr>
                <th>Location</th>
                <th>Photo</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {trips.map((trip) => (
                <tr key={trip.tripId}>
                  <td>{trip.location}</td>
                  <td>
                    <img
                      src={`/${trip.photoUrl}`}
                      alt="Trip Photo"
                      style={{ maxWidth: "100px", maxHeight: "100px" }}
                    />
                  </td>
                  <td>{trip.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default App;
