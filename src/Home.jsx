import { useEffect, useState, useMemo } from 'react';
import Controls from './Controls';
import CountryList from './CountryList';

export default function HomePage() {
  // ... PASTE ALL YOUR STATE AND LOGIC HERE ...
  const [allCountries, setAllCountries] = useState([]);
  const [searchItem, setSearchItem] = useState("");
  const [region, setRegion] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/data.json")
      .then(res => res.json())
      .then(data => {
        setAllCountries(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const randomEight = useMemo(() => {
    if (allCountries.length === 0) return [];
    return [...allCountries].sort(() => Math.random() - 0.5).slice(0, 8);
  }, [allCountries]);

  const filteredCountries = allCountries.filter((country) => {
    const name = country.name || "";
    const regionName = country.region || "";
    const matchesSearch = name.toLowerCase().includes(searchItem.toLowerCase());
    const matchesRegion = region === "" || regionName.toLowerCase().includes(region.toLowerCase());
    return matchesSearch && matchesRegion;
  });

  const countriesToDisplay = (searchItem === "" && region === "") 
    ? randomEight 
    : filteredCountries;

  return (
    <main>
      <Controls 
        searchitem={searchItem} 
        setSearchitem={setSearchItem} 
        setRegion={setRegion} 
      />
      <CountryList countries={countriesToDisplay} loading={loading} />
    </main>
  );
}
