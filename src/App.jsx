import { useState } from "react";
import "./App.css";

export default function App() {
  const [search, setSearch] = useState("");
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchFloodData = async () => {
    if (!search) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://environment.data.gov.uk/flood-monitoring/id/floods`
      );

      const data = await response.json();

      const filtered = data.items.filter((item) =>
        item.description?.toLowerCase().includes(search.toLowerCase())
      );

      setAlerts(filtered);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <header>
        <h1>UK Flood Risk Checker</h1>
        <p>Live Environment Agency flood alerts</p>
      </header>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter town or area..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={fetchFloodData}>
          Search Flood Alerts
        </button>
      </div>

      {loading && <p className="loading">Loading...</p>}

      <div className="results">
        {alerts.length > 0 ? (
          alerts.map((alert, index) => (
            <div className="card" key={index}>
              <h2>{alert.severity}</h2>

              <p>
                <strong>Area:</strong>{" "}
                {alert.description}
              </p>

              <p>
                <strong>Message:</strong>{" "}
                {alert.message}
              </p>

              <a
                href={alert.floodArea?.polygon}
                target="_blank"
                rel="noreferrer"
              >
                View Area Data
              </a>
            </div>
          ))
        ) : (
          !loading && (
            <p className="empty">
              No flood alerts found yet.
            </p>
          )
        )}
      </div>
    </div>
  );
}