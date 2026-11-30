import { Link } from 'react-router';

export default function CartPage() {
  return (
    <>
      <h1>Корзина</h1>
      <p>Добавление товаров в корзину пока недоступно. Заявку можно оформить со страницы товара.</p>
      <Link to="/catalog">Перейти в каталог</Link>
    </>
  );
}
