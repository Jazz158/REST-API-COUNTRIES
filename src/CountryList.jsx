import { Link } from 'react-router-dom';

export default function CountryList({ countries, loading }) {
  if (loading) return <h2 className="text-center mt-20 text-2xl">Loading...</h2>;
  if (!countries || countries.length === 0) return <h2 className="text-center mt-20">No countries found.</h2>;

  return (
    <section className="country-grid">
      {countries.map((country) => (
        // IMPORTANT: The Link wraps the card and sends the ID (alpha3Code)
        <Link 
          to={`/country/${country.alpha3Code || country.numericCode}`} 
          key={country.alpha3Code || country.numericCode}
          className="country-card-link"
        >
          <article className="country-card">
            <div className="h-40 overflow-hidden">
              <img 
                src={country.flags?.svg || country.flag} 
                alt={`${country.name || "Country"} flag`} 
                className="card-flag" 
                loading="lazy" 
              />
            </div>
            
            <div className="card-body">
              <h3 className="card-title">{country.name}</h3>
              <ul className="card-info">
                <li><span className="font-semibold">Population:</span> {country.population?.toLocaleString()}</li>
                <li><span className="font-semibold">Region:</span> {country.region}</li>
                <li><span className="font-semibold">Capital:</span> {country.capital || "N/A"}</li>
              </ul>
            </div>
          </article>
        </Link>
      ))}
    </section>
  );
}
