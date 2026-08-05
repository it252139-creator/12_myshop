import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import ItemDetail from "./pages/ItemDetail.jsx";
import About from "./pages/About.jsx";
import Favorites from "./pages/Favorites.jsx";
import Cart from "./pages/Cart.jsx";
import { useFavorites } from "./hooks/useFavorites.js";
import { useCart } from "./hooks/useCart.js";

export default function App() {
  const favorites = useFavorites();
  const cart = useCart();
  const location = useLocation();

  return (
    <div className="app">
      <Header cart={cart} />
      <main className="app__main">
        <div key={location.pathname} className="page-transition">
          <Routes location={location}>
            <Route path="/" element={<Home favorites={favorites} cart={cart} />} />
            <Route path="/items/:id" element={<ItemDetail favorites={favorites} cart={cart} />} />
            <Route path="/about" element={<About />} />
            <Route path="/favorites" element={<Favorites favorites={favorites} cart={cart} />} />
            <Route path="/cart" element={<Cart cart={cart} />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
}
