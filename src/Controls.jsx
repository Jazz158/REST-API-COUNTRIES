import { useState } from 'react'; // Import useState
import { Search, ChevronDown } from 'lucide-react';

// Accept the new 'setRegion' prop
export default function Controls({ searchitem, setSearchitem, setRegion }) {

  // State to toggle the dropdown Open/Close
  const [isOpen, setIsOpen] = useState(false);
  
  // State to show the current text on the button
  const [filterLabel, setFilterLabel] = useState("Filter by Region");

  const regions = ["Africa", "Americas", "Asia", "Europe", "Oceania"];

  // Function to handle clicking a region
  const handleRegionClick = (regionName) => {
    setFilterLabel(regionName); // Change button text
    setRegion(regionName);      // Tell App.jsx to filter
    setIsOpen(false);           // Close the menu
  };

  return (
    <section className="controls-container">
      
      {/* Search Input */}
      <div className="search-wrapper">
        <Search className="search-icon" size={18} />
        <input 
          type="text" 
          placeholder="Search for a country..." 
          className="search-input"
          value={searchitem}
          onChange={(e) => setSearchitem(e.target.value)}
        />
      </div>

      {/* Filter Dropdown */}
      <div className="filter-wrapper relative">
        <button 
          className="filter-btn flex items-center justify-between gap-4"
          onClick={() => setIsOpen(!isOpen)} // Toggle Open/Close
        >
          <span>{filterLabel}</span>
          <ChevronDown size={16} />
        </button>
        
        {/* Conditional Rendering: Only show if isOpen is true */}
        {isOpen && (
          <ul className="filter-dropdown absolute top-full left-0 w-full bg-white dark:bg-dark-blue shadow-md mt-2 rounded z-10">
            {regions.map((item) => (
              <li 
                key={item}
                className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                onClick={() => handleRegionClick(item)}
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

    </section>
  )
}