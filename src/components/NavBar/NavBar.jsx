import "./NavBar.css";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useCart } from "../../context/CartContext";

function NavBar({ title }) {
  const { theme, toggleTheme } = useTheme();
  const { totalQuantity } = useCart();

  return (
    <header className="nav">
      <div className="nav__inner">

        <Link className="nav__brand" to="/">
          {title}
        </Link>

        <nav className="nav__links">
          <Link to="/category/camperas">Camperas</Link>
          <Link to="/category/pantalones">Pantalones</Link>
          <Link to="/category/zapatillas">Zapatillas</Link>
        </nav>

        <div className="nav__actions">

          <button onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <Link to="/cart" className="cart-btn">
            🛒 {totalQuantity}
          </Link>

        </div>
      </div>
    </header>
  );
}

export default NavBar;