import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, dispatch } = useContext(CartContext);

  return (
    <div className="container mt-4">
      {cart.map(item => (
        <div key={item.id}>
          {item.title}
          <button
            className="btn btn-danger btn-sm mx-2"
            onClick={() => dispatch({ type: "REMOVE", id: item.id })}
          >
            X
          </button>
        </div>
      ))}
      <Link to="/checkout" className="btn btn-success mt-3">Checkout</Link>
    </div>
  );
}

export default Cart;
