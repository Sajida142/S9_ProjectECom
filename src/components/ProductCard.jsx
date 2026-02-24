import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { dispatch } = useContext(CartContext);

  return (
    <div style={styles.card}>
      <img
        src={product.image || "https://via.placeholder.com/200"}
        alt={product.name}
        style={styles.image}
      />
      <h4 style={styles.title}>{product.name}</h4>
      <p style={styles.price}>₹{product.price}</p>

      <button
        style={styles.button}
        onClick={() => dispatch({ type: "ADD", item: product })}
      >
        Add to Cart
      </button>
    </div>
  );
}

const styles = {
  card: {
    width: "220px",
    padding: "15px",
    borderRadius: "12px",
    background: "white",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    textAlign: "center"
  },
  image: {
    width: "100%",
    height: "160px",
    objectFit: "cover",
    borderRadius: "10px"
  },
  title: {
    margin: "10px 0 5px"
  },
  price: {
    fontWeight: "600"
  },
  button: {
    marginTop: "10px",
    padding: "8px",
    width: "100%",
    borderRadius: "8px",
    border: "none",
    background: "#412b2e",
    color: "white",
    cursor: "pointer"
  }
};

export default ProductCard;