import "./index.css";
import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

import HeroBanner from "./components/HeroBanner/HeroBanner";
import ProductGrid from "./components/ProductGrid/ProductGrid";

import ProductListing from "./components/ProductListing/ProductListing";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import Cart from "./components/Cart/Cart";
import Checkout from "./components/Checkout/Checkout";
import Orders from "./components/Orders/Orders";
import Wishlist from "./components/Wishlist/Wishlist";
import SelectAddress from "./components/SelectAddress/SelectAddress";
import Login from "./components/Login/Login";

import { products } from "./data/products";

function Home() {
  return (
    <main>
      <HeroBanner />
      <ProductGrid products={products} />
    </main>
  );
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/products"
          element={
            <main>
              <ProductListing />
            </main>
          }
        />

        <Route
          path="/product/:id"
          element={
            <main>
              <ProductDetails />
            </main>
          }
        />

        <Route
          path="/cart"
          element={
            <main>
              <Cart />
            </main>
          }
        />

        <Route
          path="/checkout"
          element={
            <main>
              <Checkout />
            </main>
          }
        />

        <Route
          path="/orders"
          element={
            <main>
              <Orders />
            </main>
          }
        />

        <Route
          path="/wishlist"
          element={
            <main>
              <Wishlist />
            </main>
          }
        />

        <Route
          path="/select-address"
          element={
            <main>
              <SelectAddress />
            </main>
          }
        />

        <Route
          path="/login"
          element={
            <main>
              <Login />
            </main>
          }
        />

        <Route
          path="*"
          element={
            <main className="not-found-page">
              <div className="inner">
                <h1>404</h1>
                <p>Page not found</p>
                <a href="/">Go Home</a>
              </div>
            </main>
          }
        />
      </Routes>

      <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;