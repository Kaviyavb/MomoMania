import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import "./Order.css";

function Order() {
  const { cartItems, updateQuantity, removeFromCart, clearCart } = useCart();
  const [address, setAddress] = useState("");

  const handleWhatsAppOrder = () => {
    if (!address) {
      alert("Please enter delivery address");
      return;
    }
    const msgItems = cartItems
      .map((i) => `${i.quantity} x ${i.name} (₹${i.price * i.quantity})`)
      .join(", ");
    const total = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const msg = `Hi! I want to order: ${msgItems}. Total: ₹${total}. Delivery address: ${address}`;
    const encodedMsg = encodeURIComponent(msg);
    window.open(`https://wa.me/919043962197?text=${encodedMsg}`, "_blank");
  };

  if (cartItems.length === 0) {
    return (
      <div className="order-page">
        <div className="order-content">
          <h2>Your cart is empty</h2>
          <p>Please add items to cart before ordering.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="order-page">
      <div className="order-content">
        <h2>Your Cart</h2>
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <span>{item.name}</span>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
            />
            <span>₹{item.price * item.quantity}</span>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))}

        <label>
          Delivery Address:
          <textarea
            placeholder="Enter your full delivery address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </label>

        <button className="whatsapp-btn" onClick={handleWhatsAppOrder}>
          📲 Place Order on WhatsApp
        </button>

        <button className="clear-btn" onClick={clearCart}>
          Clear Cart
        </button>
      </div>
    </div>
  );
}

export default Order;
