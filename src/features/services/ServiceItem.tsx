import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../app/store';
import { deleteService, type Service } from './servicesSlice';
import { startEditing } from '../form/formSlice';

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase()
          ? <mark key={i}>{part}</mark>
          : <span key={i}>{part}</span>,
      )}
    </>
  );
}

interface ServiceItemProps {
  service: Service;
}

export function ServiceItem({ service }: ServiceItemProps) {
  const dispatch = useDispatch<AppDispatch>();
  const query = useSelector(
    (state: RootState) => state.filter.searchTerm.trim().toLowerCase(),
  );

  return (
    <li>
      <Highlight text={service.name} query={query} /> {service.price}
      <button type="button" title="Редактировать" onClick={() => dispatch(startEditing(service))}>
        ✎
      </button>
      <button type="button" title="Удалить" onClick={() => dispatch(deleteService(service.id))}>
        ✕
      </button>
    </li>
  );
}
