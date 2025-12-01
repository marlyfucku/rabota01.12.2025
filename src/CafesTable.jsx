import React, { useEffect, useState } from 'react';
import FilterCafes from './FilterCafes';

const PLACEHOLDER = 'https://via.placeholder.com/150';

export default function CafesTable() {
  const [cafes, setCafes] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    let mounted = true;

    fetch('/cafes')
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return;
       
        if (Array.isArray(data)) {
          setCafes(data);
        } else if (data && Array.isArray(data.cafes)) {
          setCafes(data.cafes);
        } else {
          
          setCafes([]);
        }
      })
      .catch((err) => {
        console.error('Fetch /cafes error:', err);
        if (mounted) setCafes([]);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const handleChange = (e) => {
    setFilter(e.target.value);
  };

  
  const filteredCafes =
    filter === 'All' ? cafes : cafes.filter((c) => c.subwayCode === filter);

  return (
    <div id="container" className="container m-3">
      <div className="cafesTable">
        <FilterCafes value={filter} onChange={handleChange} />

       
        <ul className="cardsList" style={{ display: 'block' }}>
          {filteredCafes.map((cafe) => (
            <li key={cafe.id} className="card">
              <img src={cafe.img && cafe.img.trim() ? cafe.img : PLACEHOLDER} alt={cafe.name || ''} />
              <h2>{cafe.name}</h2>
              <p>{cafe.desc}</p>
              <p>{cafe.address}</p>
              <p>Subway: {cafe.subwayCode}</p>
              <p>{cafe.workTime}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
