import styled from "styled-components";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

// Styled components
const ProductsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
`;

const ProductCardWrapper = styled.div`
  border: 1px solid #ddd;
  padding: 10px;
  width: 200px;
  text-align: center;
`;

function Products({ products }) {
  const { dispatch } = useContext(CartContext);

  return (
    <ProductsGrid className="products-grid">
      {products.map((product) => (
        <ProductCardWrapper className="product-card" key={product.id}>
          <img src={product.image} alt={product.title} height="120" />
          <h5>{product.title}</h5>
          <p>₹{product.price}</p>
          <button
            className="btn btn-primary"
            onClick={() => dispatch({ type: "ADD", item: product })}
          >
            Add to Cart
          </button>
        </ProductCardWrapper>
      ))}
    </ProductsGrid>
  );
}

export default Products;
