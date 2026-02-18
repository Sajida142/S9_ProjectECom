import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

import {
  getInterior,
  getFashion,
  getBooks,
  getAnime
} from "../api/productsApi";

function Category() {
  const { type } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    if (type === "interior") {
      getInterior().then(res => {
        setProducts(res.data);
        setLoading(false);
      });
    }

    else if (type === "fashion") {
      getFashion().then(res => {
        setProducts(res.data);
        setLoading(false);
      });
    }

    else if (type === "anime") {   // ✅ lowercase
      getAnime().then(res => {
        const animeProducts = res.data.data.map((a) => ({
          id: a.mal_id,
          title: a.title,
          price: 499, // fake price since anime API has no price
          image: a.images.jpg.image_url
        }));

        setProducts(animeProducts);
        setLoading(false);
      });
    }

    else if (type === "books") {
      getBooks().then(res => {
        const books = res.data.items.map((b, i) => ({
          id: i,
          title: b.volumeInfo.title,
          price: 299,
          image: b.volumeInfo.imageLinks?.thumbnail,
        }));

        setProducts(books);
        setLoading(false);
      });
    }

  }, [type]);

  return (
    <div className="container mt-3">
      <CategoryTabs />

      {loading ? (
        <div className="text-center mt-4">Loading products...</div>
      ) : (
        <div className="d-flex flex-wrap justify-content-center">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Category;
