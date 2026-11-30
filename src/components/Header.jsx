import { Link, NavLink } from 'react-router';

const links = [
  { path: '/', label: 'Главная' },
  { path: '/catalog', label: 'Каталог' },
  { path: '/order', label: 'Заявка' },
  { path: '/cart', label: 'Корзина' },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-logo" to="/">ShopProject</Link>
        <nav aria-label="Основная навигация">
          <ul className="site-nav">
            {links.map(({ path, label }) => (
              <li key={path}>
                <NavLink to={path} end={path === '/'}>{label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
