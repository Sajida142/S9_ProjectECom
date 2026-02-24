import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cart, dispatch } = useContext(CartContext);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleOrder = (e) => {
    e.preventDefault();
    dispatch({ type: "CLEAR" });
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div style={styles.container}>
        <h2>✅ Order Placed Successfully!</h2>
        <p>Your products will arrive soon 🚚</p>
        <button onClick={() => navigate("/switchstore")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>Cart is empty.</p>}

      {cart.map((item, index) => (
        <div key={index} style={styles.item}>
          <span>{item.name}</span>
          <span>₹{item.price}</span>
          <button
            onClick={() =>
              dispatch({ type: "REMOVE", id: item.id })
            }
          >
            X
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <h3>Total: ₹{total}</h3>

          {!showCheckout ? (
            <button
              style={styles.checkoutBtn}
              onClick={() => setShowCheckout(true)}
            >
              Checkout
            </button>
          ) : (
            <form style={styles.form} onSubmit={handleOrder}>
              <h3>Delivery Details</h3>

              <input required placeholder="Full Name" />
              <input required placeholder="Phone Number" />
              <input required placeholder="Address" />
              <input required placeholder="City" />
              <input required placeholder="Pincode" />

              <button type="submit" style={styles.placeBtn}>
                Place Order
              </button>
            </form>
          )}
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px"
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #ddd"
  },
  checkoutBtn: {
    marginTop: "15px",
    padding: "10px 20px",
    background: "#111",
    color: "white",
    border: "none",
    borderRadius: "6px"
  },
  form: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    maxWidth: "300px"
  },
  placeBtn: {
    padding: "10px",
    background: "green",
    color: "white",
    border: "none",
    borderRadius: "6px"
  }
};

export default Cart;