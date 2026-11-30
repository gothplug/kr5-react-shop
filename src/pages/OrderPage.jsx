import { useState } from 'react';
import { useSearchParams } from 'react-router';
import FormField from '../components/FormField';
import { validateForm } from '../utils/formValidation';

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  topic: '',
  comment: '',
  agreement: false,
};

export default function OrderPage() {
  const [searchParams] = useSearchParams();
  const product = searchParams.get('product');
  return <OrderForm key={product} product={product} />;
}

function OrderForm({ product }) {
  const initialValues = { ...emptyForm, topic: product ? 'product' : '' };
  const [values, setValues] = useState(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);
  const errors = submitted ? validateForm(values) : {};

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setValues((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setSuccess(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const [firstError] = Object.keys(validateForm(values));

    if (firstError) {
      setSuccess(false);
      setSubmitted(true);
      event.currentTarget.elements.namedItem(firstError)?.focus();
      return;
    }

    setValues(initialValues);
    setSubmitted(false);
    setSuccess(true);
  }

  return (
    <>
      <h1>Оформление заявки</h1>
      {product && values.topic === 'product' && <p>Товар: {product}</p>}
      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <FormField
          name="name"
          label="Имя"
          autoComplete="given-name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
          required
        />
        <FormField
          name="email"
          label="E-mail"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          required
        />
        <FormField
          name="phone"
          label="Телефон"
          type="tel"
          autoComplete="tel"
          placeholder="+7 900 123-45-67"
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
          required
        />
        <FormField
          name="topic"
          label="Тема заявки"
          as="select"
          value={values.topic}
          onChange={handleChange}
          error={errors.topic}
          required
        >
          <option value="">Выберите тему</option>
          <option value="product">Заказ товара</option>
          <option value="consultation">Консультация</option>
          <option value="delivery">Доставка</option>
        </FormField>
        <FormField
          name="comment"
          label="Комментарий"
          as="textarea"
          rows={4}
          value={values.comment}
          onChange={handleChange}
        />
        <div>
          <label className="order-form__agreement">
            <input
              name="agreement"
              type="checkbox"
              checked={values.agreement}
              onChange={handleChange}
              aria-invalid={errors.agreement ? true : undefined}
              aria-describedby={errors.agreement ? 'agreement-error' : undefined}
              required
            />
            Я согласен на обработку данных
          </label>
          {errors.agreement && (
            <p className="form-error" id="agreement-error">{errors.agreement}</p>
          )}
        </div>
        <button className="button button--primary" type="submit">Отправить заявку</button>
        {success && <p className="success-message" role="status">Заявка успешно подготовлена.</p>}
      </form>
    </>
  );
}
