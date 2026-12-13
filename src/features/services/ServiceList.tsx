import { useSelector } from 'react-redux';
import { selectFilteredServices, selectFilterStats } from './selectors';
import { ServiceItem } from './ServiceItem';
import { FilterStats } from '../filter/FilterStats';

export function ServiceList() {
  const services = useSelector(selectFilteredServices);

  return (
    <div>
      <FilterStats />
      <ul>
        {services.map((s) => (
          <ServiceItem key={s.id} service={s} />
        ))}
      </ul>
      {services.length === 0 && <p>Услуги не найдены</p>}
    </div>
  );
}
