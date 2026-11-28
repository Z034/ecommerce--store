import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { fetchProducts } from "./store/productsSlice";
import StarField from "./components/StarField";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import AuthModal from "./components/AuthModal";
import Notice from "./components/Notice";

function App() {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <>
      <StarField />
      <div className="app">
        <Header
          search={search}
          onSearch={setSearch}
          onOpenCart={() => setCartOpen(true)}
          onOpenAuth={() => setAuthOpen(true)}
        />
        <Hero />
        <main className="container">
          <ProductList search={search} />
          <Features />
        </main>
        <Footer />
      </div>
      <Cart open={cartOpen} onClose={() => setCartOpen(false)} />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <Notice onSignIn={() => setAuthOpen(true)} />
    </>
  );
}

export default App;