import React, { useState, useCallback } from 'react';
import './SearchBar.css';

function debounce(fn, delay) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
}

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(debounce(onSearch, 350), [onSearch]);

  const handleChange = (e) => {
    const v = e.target.value;
    setValue(v);
    debouncedSearch(v);
  };

  const handleClear = () => {
    setValue('');
    onSearch('');
  };

  return (
    <div className="search-bar">
      <SearchIcon />
      <input
        className="search-input"
        type="search"
        placeholder="Search by title…"
        value={value}
        onChange={handleChange}
        aria-label="Search notes"
      />
      {value && (
        <button className="search-clear" onClick={handleClear} aria-label="Clear search">✕</button>
      )}
    </div>
  );
}

function SearchIcon() {
  return (
    <svg className="search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  );
}
