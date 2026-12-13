import { useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { selectFilterStats } from '../features/services/selectors';

export default function FilterStats() {
  const { found, total } = useSelector((state: RootState) => selectFilterStats(state));

  return <p className="filter-stats">Найдено: {found} из {total} услуг</p>;
}
