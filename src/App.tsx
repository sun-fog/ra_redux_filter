import { ServiceForm } from './features/form/ServiceForm';
import { SearchFilter } from './features/filter/SearchFilter';
import { ServiceList } from './features/services/ServiceList';

export function App() {
  return (
    <div className="app">
      <h1>Услуги</h1>
      <ServiceForm />
      <SearchFilter />
      <ServiceList />
    </div>
  );
}
