import { nanoid } from 'nanoid';

export interface Service {
  id: string;
  name: string;
  price: number;
}

export interface ServicesState {
  items: Service[];
}

const initialState: ServicesState = { items: [] };

export const addService = (name: string, price: number) => ({
  type: 'ADD_SERVICE' as const,
  payload: { id: nanoid(), name, price },
});

export const updateService = (id: string, name: string, price: number) => ({
  type: 'UPDATE_SERVICE' as const,
  payload: { id, name, price },
});

export const deleteService = (id: string) => ({
  type: 'DELETE_SERVICE' as const,
  payload: id,
});

type ServicesAction =
  | ReturnType<typeof addService>
  | ReturnType<typeof updateService>
  | ReturnType<typeof deleteService>;

export function servicesReducer(
  state: ServicesState = initialState,
  action: ServicesAction,
): ServicesState {
  switch (action.type) {
    case 'ADD_SERVICE':
      return { ...state, items: [...state.items, action.payload] };
    case 'UPDATE_SERVICE':
      return {
        ...state,
        items: state.items.map((s) =>
          s.id === action.payload.id
            ? { ...s, name: action.payload.name, price: action.payload.price }
            : s,
        ),
      };
    case 'DELETE_SERVICE':
      return { ...state, items: state.items.filter((s) => s.id !== action.payload) };
    default:
      return state;
  }
}
