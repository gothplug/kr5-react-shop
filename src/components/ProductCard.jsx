import { Link } from 'react-router';
import { categories, formatPrice, getProductImage } from '../utils/productUtils';

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img
        className="product-card__image"
        src={getProductImage(product.id, 400)}
        alt={product.imageAlt}
        width="400"
        height="267"
        loading="lazy"
      />
      <p className="product-card__meta">{categories[product.category]}</p>
      <h3>{product.title}</h3>
      <p className="product-card__description">{product.description}</p>
      <p className="product-card__price">{formatPrice(product.price)}</p>
      <p className="product-card__meta">{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
      <div className="product-card__actions">
        <Link className="button button--secondary" to={`/catalog/${product.id}`}>
          Подробнее
        </Link>
        <button className="button button--secondary" type="button" disabled>В корзину</button>
      </div>
    </article>
  );
}
