import React, { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import ProductList from "./components/ProductList";
import CartModel from "./components/CartModel";

function App() {
  const [products, setProducts] = useState([]); // Store all products
  const [cart, setCart] = useState([]); // Store cart items
  const [isModelOpen, setIsModelOpen] = useState(false); // model open/close

  //  Fetch products from API

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        console.log("products fetched", data);
      })
      .catch((err) => console.log("API error :", err));
  }, []);

  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      alert("already product added to the cart");
      console.log("already exist");

      return;
    }
    setCart([...cart, product]);
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <>
      <div className="min-h-screen bg-purple-100">
        <NavBar
          cartCount={cart.length}
          openModel={() => {
            setIsModelOpen(true);
          }}
        />
        <div className="container mx-auto p-4">
          <ProductList products={products} addToCart={addToCart} />
        </div>

        <CartModel
          isOpen={isModelOpen}
          closeModel={() => setIsModelOpen(false)}
          cart={cart}
          removeItem={removeItem}
        />
      </div>
    </>
  );
}

export default App;
