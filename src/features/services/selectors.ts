import { createSelector } from 'reselect';
import type { RootState } from '../../app/store';

export const selectAllServices = (state: RootState) => state.services.items;
export const selectSearchTerm = (state: RootState) => state.filter.searchTerm;

export const selectFilteredServices = createSelector(
  [selectAllServices, selectSearchTerm],
  (services, searchTerm) => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return services;
    return services.filter((s) => s.name.toLowerCase().includes(query));
  },
);

export const selectFilterStats = createSelector(
  [selectFilteredServices, selectAllServices],
  (filtered, all) => ({ found: filtered.length, total: all.length }),
);
