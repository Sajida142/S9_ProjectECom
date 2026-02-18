import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div
      className="home-container"
      style={{ backgroundImage: "url('/bg1.jpg')" }}
    >
      <div className="category-section">
        <div className="store-card">
          <h2 className="store-title">Select Your Store</h2>

          <div className="category-list">

            <div
              className="category-item"
              style={{ backgroundImage: "url('/Fashion.jpg')" }}
              onClick={() => navigate("/category/fashion")}
            >
              <h4>Clothing & Accessories</h4>
              <p>Your fashion destination</p>
            </div>

            <div
              className="category-item"
              style={{ backgroundImage: "url('/interior.jpg')" }}
              onClick={() => navigate("/category/interior")}
            >
              <h4>Interior & Furniture</h4>
              <p>Design your space</p>
            </div>

            <div
              className="category-item"
              style={{ backgroundImage: "url('/books.jpg')" }}
              onClick={() => navigate("/category/books")}
            >
              <h4>Books</h4>
              <p>Your reading universe</p>
            </div>

            <div
              className="category-item"
              style={{ backgroundImage: "url('/anime.jpg')" }}
              onClick={() => navigate("/category/anime")}
            >
              <h4>Anime World</h4>
              <p>This might be your new love language</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
