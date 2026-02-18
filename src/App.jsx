import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Welcome from "./pages/Welcome";
import Home from "./pages/SwitchStore";
import Category from "./pages/Category";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import GlobalStyles from "./styles/GlobalStyles";

function App() {
  const location = useLocation();

  const hideHeaderRoutes = ["/"]; // routes where header should NOT show

  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);

  return (
    <>
      <GlobalStyles />

      {!shouldHideHeader && <Header />}

      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/switchstore" element={<Home />} />
        <Route path="/category/:type" element={<Category />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </>
  );
}

export default App;
