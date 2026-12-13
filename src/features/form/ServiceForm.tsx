import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../app/store';
import { setFormField, cancelEditing, clearForm, setValidationError } from './formSlice';
import { addService, updateService } from '../services/servicesSlice';
import { validateForm } from '../../lib/validate';

export function ServiceForm() {
  const dispatch = useDispatch<AppDispatch>();
  const { name, price, editingId, errors } = useSelector(
    (state: RootState) => state.form,
  );

  const isEditing = editingId !== null;

  const handleField = (field: 'name' | 'price') =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      dispatch(setFormField(field, e.target.value));

  const handleSave = () => {
    const validation = validateForm(name, price);
    if (validation.name) dispatch(setValidationError('name', validation.name));
    if (validation.price) dispatch(setValidationError('price', validation.price));
    if (validation.name || validation.price) return;

    if (isEditing) dispatch(updateService(editingId, name, Number(price)));
    else dispatch(addService(name, Number(price)));
    dispatch(clearForm());
  };

  return (
    <form className={isEditing ? 'form editing' : 'form'} onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
      {isEditing && <div className="editing-banner">Редактирование: {name}</div>}
      <div className="form-row">
        <input
          type="text"
          value={name}
          onChange={handleField('name')}
          placeholder="Название услуги"
        />
        <input
          type="text"
          value={price}
          onChange={handleField('price')}
          placeholder="Цена"
        />
        <button type="submit">Save</button>
        {isEditing && (
          <button type="button" onClick={() => dispatch(cancelEditing())}>
            Cancel
          </button>
        )}
      </div>
      {errors.name && <div className="error">{errors.name}</div>}
      {errors.price && <div className="error">{errors.price}</div>}
    </form>
  );
}
