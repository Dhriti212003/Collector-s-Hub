import { useEffect, useState } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import { CloseIcon, SearchIcon } from './Icons';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  delay?: number;
}

/**
 * Debounced search input. The parent receives the debounced value, so a
 * keystroke storm only triggers one re-fetch once the user pauses.
 */
export function SearchBar({ value, onChange, placeholder = 'Search…', label, delay = 300 }: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value);
  const debouncedLocal = useDebounce(localValue, delay);

  useEffect(() => {
    if (debouncedLocal !== value) onChange(debouncedLocal);
  }, [debouncedLocal, value, onChange]);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  return (
    <div className="searchbar" role="search">
      {label && <label className="visually-hidden">{label}</label>}
      <SearchIcon className="searchbar__icon" size={18} />
      <input
        type="search"
        className="searchbar__input"
        placeholder={placeholder}
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        aria-label={label ?? placeholder}
      />
      {localValue && (
        <button
          type="button"
          className="searchbar__clear"
          onClick={() => setLocalValue('')}
          aria-label="Clear search"
        >
          <CloseIcon size={16} />
        </button>
      )}
    </div>
  );
}