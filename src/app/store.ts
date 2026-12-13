import { legacy_createStore as createStore, combineReducers } from 'redux';
import { servicesReducer } from '../features/services/servicesSlice';
import { formReducer } from '../features/form/formSlice';
import { filterReducer } from '../features/filter/filterSlice';

const rootReducer = combineReducers({
  services: servicesReducer,
  form: formReducer,
  filter: filterReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

export const store = createStore(rootReducer);
