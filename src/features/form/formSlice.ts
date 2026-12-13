import type { Service } from '../services/servicesSlice';

export interface FormState {
  name: string;
  price: string;
  editingId: string | null; // null = добавление, id = редактирование
  errors: { name?: string; price?: string };
}

const initialState: FormState = { name: '', price: '', editingId: null, errors: {} };

export const setFormField = (field: 'name' | 'price', value: string) => ({
  type: 'SET_FORM_FIELD' as const,
  payload: { field, value },
});

export const startEditing = (service: Service) => ({
  type: 'START_EDITING' as const,
  payload: service,
});

export const cancelEditing = () => ({ type: 'CANCEL_EDITING' as const });

export const clearForm = () => ({ type: 'CLEAR_FORM' as const });

export const setValidationError = (field: 'name' | 'price', error: string) => ({
  type: 'SET_VALIDATION_ERROR' as const,
  payload: { field, error },
});

type FormAction =
  | ReturnType<typeof setFormField>
  | ReturnType<typeof startEditing>
  | ReturnType<typeof cancelEditing>
  | ReturnType<typeof clearForm>
  | ReturnType<typeof setValidationError>
  | { type: 'DELETE_SERVICE'; payload: string };

export function formReducer(
  state: FormState = initialState,
  action: FormAction,
): FormState {
  switch (action.type) {
    case 'SET_FORM_FIELD': {
      const { field, value } = action.payload;
      const errors = { ...state.errors };
      delete errors[field];
      return { ...state, [field]: value, errors };
    }
    case 'START_EDITING':
      return {
        name: action.payload.name,
        price: String(action.payload.price),
        editingId: action.payload.id,
        errors: {},
      };
    case 'CANCEL_EDITING':
    case 'CLEAR_FORM':
      return { ...initialState };
    case 'SET_VALIDATION_ERROR':
      return {
        ...state,
        errors: { ...state.errors, [action.payload.field]: action.payload.error },
      };
    case 'DELETE_SERVICE':
      return state.editingId === action.payload ? { ...initialState } : state;
    default:
      return state;
  }
}
