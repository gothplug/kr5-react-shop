import { Link, useParams } from 'react-router';
import ProductLoadStatus from '../components/ProductLoadStatus';
import useProductData from '../hooks/useProductData';
import { categories, formatPrice, getProductImage } from '../utils/productUtils';

export default function ProductPage() {
  const { productId } = useParams();
  const { data: product, isLoading, error, reload } = useProductData(productId);

  return (
    <>
      <Link to="/catalog">Назад в каталог</Link>
      <ProductLoadStatus isLoading={isLoading} error={error} reload={reload} />
      {product === null && <h1>Товар не найден</h1>}
      {product && (
        <article className="product-detail">
          <img src={getProductImage(product.id, 800)} alt={product.imageAlt} width="800" height="533" />
          <div>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <p className="product-detail__price">{formatPrice(product.price)}</p>
            <dl>
              <dt>Категория</dt>
              <dd>{categories[product.category]}</dd>
              <dt>Характеристика</dt>
              <dd>{product.specification}</dd>
              <dt>Наличие</dt>
              <dd>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</dd>
            </dl>
            <Link className="button button--primary" to={`/order?product=${encodeURIComponent(product.title)}`}>
              Оставить заявку
            </Link>
          </div>
        </article>
      )}
    </>
  );
}
