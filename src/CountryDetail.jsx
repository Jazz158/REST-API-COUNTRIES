import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function CountryDetail() {
  const { code } = useParams(); // Get "PAK" from URL
  const navigate = useNavigate();      // For Back Button

  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        // Find the specific country
        const found = data.find((c) => c.alpha3Code === code || c.numericCode === code);
        setCountry(found);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [code]);

  if (loading) return <div className="text-center mt-20">Loading...</div>;
  if (!country) return <div className="text-center mt-20">Country not found.</div>;

  return (
    <main className="detail-page p-8">
      
      {/* Back Button */}
      <button 
        className="back-btn flex items-center gap-2 bg-white dark:bg-dark-blue px-6 py-2 rounded shadow-md mb-10" 
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={18} />
        <span>Back</span>
      </button>

      {/* Details Grid */}
      <div className="detail-grid grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        <img 
          src={country.flags?.svg || country.flag} 
          alt={country.name || "Flag"} 
          className="w-full max-w-[500px] shadow-lg" 
        />

        <div className="detail-content">
          <h2 className="text-3xl font-bold mb-6">{country.name}</h2>
          
          <div className="detail-info flex flex-col md:flex-row gap-10 mb-8">
             <ul className="space-y-2">
               <li><strong>Native Name:</strong> {country.nativeName}</li>
               <li><strong>Population:</strong> {country.population?.toLocaleString()}</li>
               <li><strong>Region:</strong> {country.region}</li>
               <li><strong>Sub Region:</strong> {country.subregion}</li>
               <li><strong>Capital:</strong> {country.capital}</li>
             </ul>
             <ul className="space-y-2">
               <li><strong>Top Level Domain:</strong> {country.topLevelDomain?.join(", ")}</li>
               <li><strong>Currencies:</strong> {country.currencies?.map(c => c.name).join(", ")}</li>
               <li><strong>Languages:</strong> {country.languages?.map(l => l.name).join(", ")}</li>
             </ul>
          </div>

          <div className="border-countries">
             <strong className="block mb-3 text-lg">Border Countries:</strong>
             <div className="flex flex-wrap gap-2">
               {country.borders ? (
                 country.borders.map((border) => (
                   <span key={border} className="px-4 py-1 bg-white dark:bg-dark-blue shadow rounded text-sm">
                     {border}
                   </span>
                 ))
               ) : (
                 <span className="text-gray-500">No borders (Island)</span>
               )}
             </div>
          </div>
        </div>
      </div>
    </main>
  );
}
