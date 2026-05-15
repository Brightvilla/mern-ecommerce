import { useState } from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

function Cart() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart") || "[]"));
  const [paid, setPaid] = useState(false);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  return (
    <div className="container">
      <h2 className="section-title">Your Cart <span className="product-count">({cart.length} items)</span></h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>🛒 Your cart is empty.</p>
          <a href="/" className="continue-btn">Continue Shopping</a>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-col">
            {cart.map((item, i) => (
              <div key={i} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <span className="cart-item-name">{item.name}</span>
                  {item.category && <span className="cart-item-cat">{item.category}</span>}
                </div>
                <span className="cart-item-price">${item.price}</span>
                <button className="cart-remove-btn" onClick={() => removeItem(i)}>✕</button>
              </div>
            ))}
            <button className="clear-cart-btn" onClick={clearCart}>Clear Cart</button>
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row"><span>Subtotal</span><span>${total}</span></div>
            <div className="summary-row"><span>Shipping</span><span className="free-ship">FREE</span></div>
            <div className="summary-row total-row"><span>Total</span><span>${total}</span></div>

            {paid ? (
              <div className="payment-success">✅ Payment Successful! Thank you.</div>
            ) : (
              <PayPalScriptProvider options={{ "client-id": "sb", currency: "USD" }}>
                <div className="paypal-wrap">
                  <PayPalButtons
                    style={{ layout: "vertical", color: "gold", shape: "rect", label: "pay" }}
                    createOrder={(data, actions) => actions.order.create({
                      purchase_units: [{ amount: { value: total.toFixed(2) } }]
                    })}
                    onApprove={(data, actions) => actions.order.capture().then(() => {
                      setPaid(true);
                      clearCart();
                    })}
                  />
                </div>
              </PayPalScriptProvider>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
