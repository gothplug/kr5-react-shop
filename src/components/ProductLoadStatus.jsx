export default function ProductLoadStatus({ isLoading, error, reload }) {
  if (isLoading) {
    return <p role="status">Загрузка товаров…</p>;
  }

  if (error) {
    return (
      <div className="notice">
        <p role="alert">Не удалось загрузить товары.</p>
        <button className="button button--secondary" type="button" onClick={reload}>
          Повторить загрузку
        </button>
      </div>
    );
  }

  return null;
}
