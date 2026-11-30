export default function FormField({
  name, label, error, as: Field = 'input', children, ...fieldProps
}) {
  const id = `order-${name}`;
  const errorId = `${id}-error`;

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <Field
        {...fieldProps}
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      >
        {children}
      </Field>
      {error && <p className="form-error" id={errorId}>{error}</p>}
    </div>
  );
}
