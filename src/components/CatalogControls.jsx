import { categories } from '../utils/productUtils';

export default function CatalogControls({ filters, onChange, onReset }) {
  return (
    <section className="catalog-filters" aria-labelledby="filters-heading">
      <h2 id="filters-heading">Фильтры</h2>
      <label>
        Поиск по названию
        <input name="search" type="search" value={filters.search} onChange={onChange} />
      </label>
      <label>
        Категория
        <select name="category" value={filters.category} onChange={onChange}>
          <option value="">Все категории</option>
          {Object.entries(categories).map(([value, name]) => (
            <option key={value} value={value}>{name}</option>
          ))}
        </select>
      </label>
      <label>
        Сортировка
        <select name="sort" value={filters.sort} onChange={onChange}>
          <option value="">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
        </select>
      </label>
      <button className="button button--secondary" type="button" onClick={onReset}>
        Сбросить
      </button>
    </section>
  );
}
