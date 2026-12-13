import { useRef, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../app/store';
import { setSearchTerm } from '../features/filter/actions';

export default function SearchFilter() {
  const dispatch = useDispatch<AppDispatch>();
  const searchTerm = useSelector((state: RootState) => state.filter.searchTerm);
  const [localValue, setLocalValue] = useState(searchTerm);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // debounce 300 мс: поле обновляется мгновенно, в стор значение уходит с задержкой
  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      dispatch(setSearchTerm(localValue));
    }, 300);
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [localValue, dispatch]);

  const handleClear = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setLocalValue('');
    dispatch(setSearchTerm(''));
    inputRef.current?.focus(); // фокус остаётся на поле поиска
  };

  return (
    <div className="search-filter">
      <input
        ref={inputRef}
        type="text"
        placeholder="Поиск услуг..."
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
      />
      <button type="button" onClick={handleClear} aria-label="Очистить поиск">
        ✕
      </button>
    </div>
  );
}
