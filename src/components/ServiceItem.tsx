import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../app/store';
import { Service } from '../features/services/types';
import { deleteService } from '../features/services/actions';
import { startEditing } from '../features/form/actions';
import { useSearchTerm } from '../hooks/useSearchTerm';

interface Props {
  service: Service;
}

export default function ServiceItem({ service }: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const searchTerm = useSearchTerm();

  return (
    <li className="service-item">
      {renderHighlighted(service.name, searchTerm)} {service.price}
      <button
        type="button"
        className="icon-btn"
        aria-label={`Редактировать ${service.name}`}
        onClick={() => dispatch(startEditing(service))}
      >
        ✎
      </button>
      <button
        type="button"
        className="icon-btn"
        aria-label={`Удалить ${service.name}`}
        onClick={() => dispatch(deleteService(service.id))}
      >
        ✕
      </button>
    </li>
  );
}

// Подсветка найденных символов (бонус): <mark> вокруг совпадений без учёта регистра
function renderHighlighted(name: string, term: string) {
  const clean = term.trim();
  if (!clean) return name;

  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = name.split(regex);

  return parts.map((part, index) =>
    part.toLowerCase() === clean.toLowerCase() ? <mark key={index}>{part}</mark> : part,
  );
}
