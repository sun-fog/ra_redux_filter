import { useSelector } from 'react-redux';
import { selectFilterStats } from '../services/selectors';

export function FilterStats() {
  const { found, total } = useSelector(selectFilterStats);
  return <p>Найдено: {found} из {total} услуг</p>;
}
