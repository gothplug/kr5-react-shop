const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^(?:\+7|8)[ -]*(?:\(\d{3}\)|\d{3})[ -]*\d{3}[ -]*\d{2}[ -]*\d{2}$/;

export function validateForm(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Введите имя (минимум 2 символа).';
  }

  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Введите корректный e-mail.';
  }

  if (!phonePattern.test(values.phone.trim())) {
    errors.phone = 'Введите телефон в формате +7 900 123-45-67 или 89001234567.';
  }

  if (!values.topic) {
    errors.topic = 'Выберите тему заявки.';
  }

  if (!values.agreement) {
    errors.agreement = 'Подтвердите согласие на обработку данных.';
  }

  return errors;
}
