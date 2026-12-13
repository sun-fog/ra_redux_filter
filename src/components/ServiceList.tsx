import { useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { selectFilteredServices } from '../features/services/selectors';
import ServiceItem from './ServiceItem';

export default function ServiceList() {
  const filtered = useSelector((state: RootState) => selectFilteredServices(state));

  if (filtered.length === 0) {
    return <p className="empty">Услуги не найдены</p>;
  }

  return (
    <ul className="service-list">
      {filtered.map((service) => (
        <ServiceItem key={service.id} service={service} />
      ))}
    </ul>
  );
}
