import { useState } from 'react';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import ProductLoadStatus from '../components/ProductLoadStatus';
import useProductData from '../hooks/useProductData';
import { filterProducts } from '../utils/productUtils';

const emptyFilters = { search: '', category: '', sort: '' };

export default function CatalogPage() {
  const [filters, setFilters] = useState(emptyFilters);
  const { data: products, isLoading, error, reload } = useProductData();
  const filteredProducts = filterProducts(products ?? [], filters);

  function changeFilter(event) {
    const { name, value } = event.target;
    setFilters((previous) => ({ ...previous, [name]: value }));
  }

  return (
    <>
      <h1>Каталог товаров</h1>
      <div className="catalog-layout">
        <CatalogControls
          filters={filters}
          onChange={changeFilter}
          onReset={() => setFilters(emptyFilters)}
        />
        <section aria-labelledby="products-heading">
          <h2 id="products-heading">Товары</h2>
          <ProductLoadStatus isLoading={isLoading} error={error} reload={reload} />
          {products && (
            <>
              <p className="catalog-count" role="status">Найдено товаров: {filteredProducts.length}</p>
              {filteredProducts.length > 0
                ? <ProductList products={filteredProducts} />
                : <p className="notice">По выбранным условиям товаров нет.</p>}
            </>
          )}
        </section>
      </div>
    </>
  );
}
