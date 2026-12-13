import { FormEvent, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../app/store';
import { setFormField, cancelEditing, setValidationError, clearForm, startEditing } from '../features/form/actions';
import { addService, updateService } from '../features/services/actions';
import { validateForm } from '../lib/validate';

export default function ServiceForm() {
  const dispatch = useDispatch<AppDispatch>();
  const { name, price, editingId, errors } = useSelector((state: RootState) => state.form);
  const services = useSelector((state: RootState) => state.services.items);
  const editingService = editingId
    ? services.find((s) => s.id === editingId)
    : null;

  useEffect(() => {
    if (editingService) {
      dispatch(startEditing(editingService));
    }
    // перезаполнение, если editingId установлен извне
  }, [editingId, dispatch]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(name, price);
    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) dispatch(setValidationError('name', validationErrors.name));
      if (validationErrors.price) dispatch(setValidationError('price', validationErrors.price));
      return;
    }
    if (editingId) {
      dispatch(updateService(editingId, name.trim(), Number(price)));
    } else {
      dispatch(addService(name.trim(), Number(price)));
    }
    dispatch(clearForm());
  };

  return (
    <div>
      <form
        className={`service-form${editingId ? ' editing' : ''}`}
        onSubmit={handleSubmit}
      >
        <input
          name="name"
          value={name}
          onChange={(e) => dispatch(setFormField('name', e.target.value))}
        />
        <input
          name="price"
          value={price}
          onChange={(e) => dispatch(setFormField('price', e.target.value))}
        />
        <button type="submit">Save</button>
        {editingId ? (
          <button type="button" onClick={() => dispatch(cancelEditing())}>
            Cancel
          </button>
        ) : null}
      </form>
      {errors.name ? <p className="field-error">{errors.name}</p> : null}
      {errors.price ? <p className="field-error">{errors.price}</p> : null}
      {editingService ? (
        <p className="editing-note">Редактирование: {editingService.name}</p>
      ) : null}
    </div>
  );
}
