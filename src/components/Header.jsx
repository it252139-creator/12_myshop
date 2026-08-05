import { Link, NavLink } from "react-router-dom";

export default function Header({ cart }) {
  const cartCount = cart.total;

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__logo">
              MUSIC ROOM
        </Link>
        <nav className="site-header__nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? "is-active" : undefined}>home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "is-active" : undefined}>about</NavLink>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? "is-active" : undefined}>favorites</NavLink>
        </nav>
        <Link to="/cart" className="site-header__cart" aria-label="カート">
          <span className="site-header__cart-icon" aria-hidden="true">🛒</span>
          <span className="site-header__cart-badge">{cartCount}</span>
        </Link>
      </div>
    </header>
  );
}
