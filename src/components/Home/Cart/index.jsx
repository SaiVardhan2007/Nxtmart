import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import Cookies from "js-cookie";
import { BeatLoader } from "react-spinners";
import Header from "../Header";
import "./index.css";

const API_URL = "https://apis2.ccbp.in/nxt-mart/category-list-details";

const Cart = () => {
  const [productsMap, setProductsMap] = useState({});
  const [quantities, setQuantities] = useState(() => {
    const saved = localStorage.getItem("cartQuantities");
    return saved ? JSON.parse(saved) : {};
  });
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const processProduct = (product) => ({
          ...product,
          price: Number(product.price.replace(/[^\d.]/g, "")),
        });

        const allProducts = data.categories.flatMap((cat) =>
          cat.products.map(processProduct)
        );

        const map = {};
        allProducts.forEach((p) => {
          map[p.id] = p;
        });

        setProductsMap(map);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    localStorage.setItem("cartQuantities", JSON.stringify(quantities));
  }, [quantities]);

  const increase = (id) =>
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));

  const decrease = (id) =>
    setQuantities((prev) => {
      const count = (prev[id] || 0) - 1;
      const updated = { ...prev };
      if (count <= 0) delete updated[id];
      else updated[id] = count;
      return updated;
    });

  const clearCart = () => {
    setQuantities({});
    localStorage.removeItem("cartQuantities");
  };

  const handlePayment = () => {
    setShowPaymentSuccess(true);
    clearCart();
    setTimeout(() => {
      setShowPaymentSuccess(false);
    }, 3000);
  };

  const jwtToken = Cookies.get("jwt_token");
  if (!jwtToken) return <Navigate to="/login" />;

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="cart-page loader-container">
          <BeatLoader className="loader" color="#6fa26e" />
        </div>
      </>
    );
  }

  const cartItems = Object.entries(quantities)
    .map(([id, qty]) => {
      const product = productsMap[id];
      if (!product) return null;
      return { ...product, quantity: qty };
    })
    .filter(Boolean);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <Header />
      <div className="cart-page">
        <h2>Your Cart</h2>

        {showPaymentSuccess && (
          <div className="payment-success-message">
            Payment Completed Successfully! Thank you for your purchase.
          </div>
        )}

        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="details">
                    <h4>{item.name}</h4>
                    <p>{item.weight}</p>
                    <p>₹{item.price}</p>
                    <div className="quantity-control">
                      <button onClick={() => decrease(item.id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increase(item.id)}>+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <h3>Total: ₹{total}</h3>
              <div className="cart-buttons">
                <button onClick={handlePayment} className="pay-now-button">
                  Pay Now
                </button>
                <button onClick={clearCart} className="clear-cart-button">
                  Clear Cart
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Cart;
