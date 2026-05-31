import { useState } from "react";
import Navbar from "../components/Navbar";

function BucketList() {
  const [bucketList, setBucketList] =
    useState(
      JSON.parse(
        localStorage.getItem("bucketList")
      ) || []
    );

  const removeCountry = (code) => {
    const updated = bucketList.filter(
      (item) => item.cca3 !== code
    );

    setBucketList(updated);

    localStorage.setItem(
      "bucketList",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="page list-page">
      <Navbar />

      <h2>Bucket List</h2>

      {bucketList.map((country) => (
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

export default BucketList;