import { useParams } from "react-router-dom";
import { useState } from "react";

import clothingData from "../data/clothingData";
import interiorData from "../data/interiorData";
import booksData from "../data/booksData";
import animeData from "../data/animeData";

import ProductCard from "../components/ProductCard";

function Category() {
  const { type } = useParams();
  const [search, setSearch] = useState("");

  let products = [];

  if (type === "fashion") {
    products = [
      ...clothingData.mens,
      ...clothingData.womens,
      ...clothingData.accessories
    ];
  }

  if (type === "interior") {
    products = [
      ...interiorData.interior,
      ...interiorData.furniture
    ];
  }

  if (type === "books") {
    products = booksData;
  }

  if (type === "anime") {
    products = animeData;
  }

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px" }}>
      <input
        type="text"
        placeholder="Search products..."
        style={styles.search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div style={styles.grid}>
        {filtered.map(product => (
          <ProductCard key={`${type}-${product.id}`} product={product} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  search: {
    padding: "10px",
    width: "300px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px"
  }
};

export default Category;