import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaStore } from "react-icons/fa";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Header.css";

function Header() {
  const navigate = useNavigate();
  const { cart } = useContext(CartContext);

  return (
    <header className="header">
      <Link to="/switchstore" className="logo">
        Savvy Shopper
      </Link>

      <div className="header-right">
        <button
          className="switch-store"
          onClick={() => navigate("/switchstore")}
        >
          <FaStore />
          Switch Store
        </button>

        <Link to="/cart" className="cart-link">
          <FaShoppingCart />
          Cart ({cart.length})
        </Link>
      </div>
    </header>
  );
}

export default Header;