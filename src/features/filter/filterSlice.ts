export interface FilterState {
  searchTerm: string;
}

const initialState: FilterState = { searchTerm: '' };

export const setSearchTerm = (searchTerm: string) => ({
  type: 'SET_SEARCH_TERM' as const,
  payload: { searchTerm },
});

export const clearSearch = () => ({ type: 'CLEAR_SEARCH' as const });

type FilterAction = ReturnType<typeof setSearchTerm> | ReturnType<typeof clearSearch>;

export function filterReducer(
  state: FilterState = initialState,
  action: FilterAction,
): FilterState {
  switch (action.type) {
    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload.searchTerm };
    case 'CLEAR_SEARCH':
      return { ...state, searchTerm: '' };
    default:
      return state;
  }
}
