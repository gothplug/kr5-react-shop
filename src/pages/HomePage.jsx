import { Link } from 'react-router';
import ProductList from '../components/ProductList';
import ProductLoadStatus from '../components/ProductLoadStatus';
import useProductData from '../hooks/useProductData';

const imagePath = `${import.meta.env.BASE_URL}images/hero/`;

export default function HomePage() {
  const { data: products, isLoading, error, reload } = useProductData();
  const popularProducts = products?.filter((product) => product.isPopular);

  return (
    <>
      <section className="hero">
        <div>
          <h1>Учебный интернет-магазин</h1>
          <p>Гаджеты для учёбы, работы и отдыха: наушники, умные часы и аксессуары.</p>
          <Link className="button button--primary" to="/catalog">Перейти в каталог</Link>
        </div>
        <picture className="hero__media">
          <source media="(min-width: 720px)" srcSet={`${imagePath}hero-desktop-960.webp`} />
          <img
            src={`${imagePath}hero-mobile-480.webp`}
            alt="Наушники и другие гаджеты из каталога"
            width="480"
            height="360"
          />
        </picture>
      </section>
      <section aria-labelledby="popular-heading">
        <h2 id="popular-heading">Популярные товары</h2>
        <ProductLoadStatus isLoading={isLoading} error={error} reload={reload} />
        {popularProducts && (
          popularProducts.length > 0
            ? <ProductList products={popularProducts} />
            : <p className="notice">Популярных товаров пока нет.</p>
        )}
      </section>
    </>
  );
}
