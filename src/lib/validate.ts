export interface FormErrors {
  name?: string;
  price?: string;
}

export function validateForm(name: string, price: string): FormErrors {
  const errors: FormErrors = {};

  if (name.trim().length < 2) {
    errors.name = 'Название: обязательное поле, минимум 2 символа';
  }

  const value = Number(price);
  if (price.trim() === '' || Number.isNaN(value) || value <= 0) {
    errors.price = 'Цена: обязательное поле, число больше 0';
  }

  return errors;
}
