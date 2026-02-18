import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaStore } from "react-icons/fa";
import "./Header.css";

function Header() {
  const navigate = useNavigate();

  return (
    <header className="header">
      {/* Left Side - Logo / Home */}
      <div className="header-left">
        <Link to="/" className="logo">
          𝖲𝖺𝗏𝗏𝗒 𝖲𝗁𝗈𝗉𝗉𝖾𝗋
        </Link>
      </div>

      {/* Right Side - Actions */}
      <div className="header-right">
        <button
          className="switch-store"
          onClick={() => navigate("/switchstore")}
        >
          <FaStore />
          <span>Switch Store</span>
        </button>
        
         <input
        type="text"
        placeholder="Search products..."
        className="search-bar"
        onChange={(e) => setSearch(e.target.value)}
      />

        <Link to="/cart" className="cart-link">
          <FaShoppingCart />
          <span>Cart</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;
