import { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";
import "./App.css";

export default function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(
      "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries"
    )
      .then((res) => res.json())
      .then((data) => setCountries(data))
      .catch((err) => console.error("API Error:", err));
  }, []);

  const filteredCountries = countries.filter(
    (country) =>
      country?.common &&
      country.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" align="center" sx={{ my: 3 }}>
        Countries Search
      </Typography>

      <input
        type="text"
        placeholder="Search for countries..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="searchInput"
      />

      <div className="countriesContainer">
        {filteredCountries.map((country, index) => (
          <div className="countryCard" key={index}>
            <img
              src={country.png}
              alt={country.common}
              className="flagImage"
            />
            <p className="countryName">{country.common}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}
