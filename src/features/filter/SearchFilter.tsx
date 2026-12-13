import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../../app/store';
import { selectSearchTerm } from '../services/selectors';
import { setSearchTerm, clearSearch } from './filterSlice';

export function SearchFilter() {
  const dispatch = useDispatch<AppDispatch>();
  const searchTerm = useSelector(selectSearchTerm);
  const [input, setInput] = useState(searchTerm);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setInput(searchTerm);
  }, [searchTerm]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInput(value);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => dispatch(setSearchTerm(value)), 300);
  };

  const handleClear = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setInput('');
    dispatch(clearSearch());
    inputRef.current?.focus();
  };

  return (
    <div className="search">
      <input
        ref={inputRef}
        type="text"
        placeholder="Поиск услуг..."
        value={input}
        onChange={handleChange}
      />
      <button type="button" title="Очистить поиск" onClick={handleClear}>
        ✕
      </button>
    </div>
  );
}
