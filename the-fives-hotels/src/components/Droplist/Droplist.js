"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import './Droplist.css'; 

const DropList = ({ name, options }) => {
  
 const [isDropdownOpen, setIsDropdownOpen] = useState(false); 
 const router = useRouter();
 
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleSelect = (item) => {
    if (item?.url && item.url !== "#") {
      router.push(item.url);
    }
    setIsDropdownOpen(false);
  };

  return (
    <div className="drop-list">
      <button
        className={`drop-list__button ${isDropdownOpen ? "open" : ""}`}
        onClick={toggleDropdown}
      >
        <span>{name}</span>
        <span className="drop-list__chevron" aria-hidden="true" />
      </button>
      {isDropdownOpen && (
        <ul className="drop-list__options">
          {options.map((option) => (
            <li 
              key={option.name} 
              className="drop-list__option"
              onClick={() => handleSelect(option)}
            >
              {option.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DropList;
