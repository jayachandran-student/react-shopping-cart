import React, { useState } from "react";
import products from "./data/products";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const toggleCart = (id) => {
    setCartItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <>
      <Navbar cartCount={cartItems.length} />
      <header className="bg-dark py-5">
        <div className="container px-4 px-lg-5 my-5">
          <div className="text-center text-white">
            <h1 className="display-4 fw-bolder">Shop in Style</h1>
            <p className="lead fw-normal text-white-50 mb-0">
              With this React Bootstrap shop template
            </p>
          </div>
        </div>
      </header>
      <section className="py-5">
        <div className="container px-4 px-lg-5 mt-5">
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inCart={cartItems.includes(product.id)}
                toggleCart={toggleCart}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
