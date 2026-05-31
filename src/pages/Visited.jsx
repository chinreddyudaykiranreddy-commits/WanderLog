import { useState } from "react";
import Navbar from "../components/Navbar";

function Visited() {
  const [visited, setVisited] =
    useState(
      JSON.parse(
        localStorage.getItem("visited")
      ) || []
    );

  const removeCountry = (code) => {
    const updated = visited.filter(
      (item) => item.cca3 !== code
    );

    setVisited(updated);

    localStorage.setItem(
      "visited",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="page list-page">
      <Navbar />

      <h2>Visited Countries</h2>

      {visited.map((country) => (
        <div key={country.cca3} className="list-card">
          <img
            src={country.flags.png}
            alt={country.name.common}
            width="150"
          />

          <div>
            <h3>{country.name.common}</h3>
            <button
              className="button secondary"
              onClick={() =>
                removeCountry(
                  country.cca3
                )
              }
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Visited;