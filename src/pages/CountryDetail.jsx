import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function CountryDetail() {
  const { code } = useParams();
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(
      `https://restcountries.com/v3.1/alpha/${code}`
    )
      .then((res) => res.json())
      .then((data) => setCountry(data[0]));
  }, [code]);

  const addBucket = () => {
    const bucket =
      JSON.parse(localStorage.getItem("bucketList")) || [];
    bucket.push(country);
    localStorage.setItem("bucketList", JSON.stringify(bucket));
  };

  const addVisited = () => {
    const visited =
      JSON.parse(localStorage.getItem("visited")) || [];
    visited.push(country);
    localStorage.setItem("visited", JSON.stringify(visited));
  };

  if (!country) {
    return (
      <div className="page detail-page">
        <h2>Loading...</h2>
      </div>
    );
  }

  const languages = Object.values(country.languages || {}).join(", ");
  const currencies = Object.values(country.currencies || {}).map(
    (currency) => currency.name
  ).join(", ");

  return (
    <div className="page detail-page">
      <button
        type="button"
        className="link-button back-button"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="detail-hero">
        <img
          className="detail-flag"
          src={country.flags.png}
          alt={country.name.common}
        />

        <div className="detail-summary">
          <div className="detail-tag">Country Detail</div>
          <h1>{country.name.common}</h1>
          <p className="detail-subtitle">
            {country.capital?.[0] || "Capital not available"}
          </p>
        </div>
      </div>

      <div className="detail-grid">
        <div className="detail-card">
          <strong>Capital</strong>
          <span>{country.capital?.[0] || "—"}</span>
        </div>
        <div className="detail-card">
          <strong>Population</strong>
          <span>{country.population.toLocaleString()}</span>
        </div>
        <div className="detail-card">
          <strong>Languages</strong>
          <span>{languages || "—"}</span>
        </div>
        <div className="detail-card">
          <strong>Currency</strong>
          <span>{currencies || "—"}</span>
        </div>
      </div>

      <div className="detail-actions">
        <button className="button primary" onClick={addBucket}>
          Add to Bucket List
        </button>
        <button className="button secondary" onClick={addVisited}>
          Mark as Visited
        </button>
      </div>
    </div>
  );
}

export default CountryDetail;
