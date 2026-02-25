import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartModal from "./components/CartModal";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // Fetch Products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // Add to Cart
  const addToCart = (product) => {
    const alreadyExists = cart.find(item => item.id === product.id);
    if (alreadyExists) {
      alert("Item already added to the cart");
      return;
    }
    setCart([...cart, product]);
  };

  // Remove from Cart
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar cartCount={cart.length} openCart={() => setIsOpen(true)} />
      <ProductList products={products} addToCart={addToCart} />
      {isOpen && (
        <CartModal
          cart={cart}
          removeFromCart={removeFromCart}
          closeModal={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}