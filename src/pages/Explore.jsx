import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const regions = ["All", "Africa", "Americas", "Asia", "Europe", "Oceania"];

function Explore() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [regionFilter, setRegionFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,region,population,cca3,capital"
    )
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  const filtered = countries.filter((country) => {
    const matchesSearch = country.name.common
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesRegion =
      regionFilter === "All" || country.region === regionFilter;
    return matchesSearch && matchesRegion;
  });

  const sortedCountries = [...filtered];

  if (sortBy === "name") {
    sortedCountries.sort((a, b) =>
      a.name.common.localeCompare(b.name.common)
    );
  }

  if (sortBy === "population") {
    sortedCountries.sort((a, b) => b.population - a.population);
  }

  return (
    <div className="page explore-page">
      <header className="explore-header">
        <div className="explore-brand">
          <div className="brand-mark">🌍</div>
          <div>
            <p className="eyebrow">WanderLog</p>
            <h1>Explore countries</h1>
          </div>
        </div>

        <div className="profile-badge">A</div>
      </header>

      <div className="toolbar">
        <label className="search-field">
          <span className="search-icon">🔍</span>
          <input
            className="input-field"
            type="text"
            placeholder="Search countries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>

        <select
          className="input-field"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="name">Name (A-Z)</option>
          <option value="population">Population</option>
        </select>
      </div>

      <div className="filter-pills">
        {regions.map((region) => (
          <button
            key={region}
            type="button"
            className={`pill ${regionFilter === region ? "active" : ""}`}
            onClick={() => setRegionFilter(region)}
          >
            {region}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {sortedCountries.map((country) => (
          <div key={country.cca3} className="country-card">
            <div className="country-cover">
              <img
                className="country-flag"
                src={country.flags.png}
                alt={country.name.common}
              />
            </div>

            <div className="country-body">
              <p className="country-region">{country.region}</p>
              <h3>{country.name.common}</h3>
              <p className="country-subtitle">
                {country.capital?.[0] || "Capital unknown"}
              </p>
            </div>

            <div className="card-footer">
              <div>
                <p className="card-metric">Population</p>
                <p className="card-value">
                  {country.population.toLocaleString()}
                </p>
              </div>

              <div className="card-actions">
                <button className="icon-button" type="button">
                  ♥
                </button>
                <button
                  className="button primary"
                  type="button"
                  onClick={() => navigate(`/country/${country.cca3}`)}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Explore;
