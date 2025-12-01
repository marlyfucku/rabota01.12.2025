import React from 'react';

const metroOptions = [
  { name: 'Арбатская', code: 'Arbat' },
  { name: 'Александровский сад', code: 'Alexanders Garden' },
  { name: 'Московская', code: 'Moscow' },
  { name: 'Парк Культуры', code: 'Culture' },
  { name: 'Театральная', code: 'Theatr' },
];

export default function FilterCafes({ value, onChange }) {
  return (
    <div className="controls">
      <select id="subway" name="subway" value={value} onChange={onChange}>
        <option value="All">Все</option>
        {metroOptions.map((m) => (
          <option key={m.code} value={m.code}>
            {m.name}
          </option>
        ))}
      </select>
    </div>
  );
}
