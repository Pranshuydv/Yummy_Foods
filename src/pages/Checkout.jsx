import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import toast from "react-hot-toast"; // ✅ Import toast

const Checkout = () => {
  const { cartItems, setCartItems } = useContext(CartContext);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    payment: "COD",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    if (!formData.name || !formData.phone || !formData.address) {
      toast.error("⚠️ Please fill all required fields!");
      return;
    }

    // ✅ Success Toast
    toast.success(`🎉 Order Placed Successfully! Thank you, ${formData.name}`);

    // ✅ Clear cart & localStorage
    setCartItems([]);
    localStorage.removeItem("cartItems");

    // Reset form
    setFormData({
      name: "",
      phone: "",
      address: "",
      city: "",
      pincode: "",
      payment: "COD",
    });
  };

  // ✅ Totals calculation
  const deliveryCharge = cartItems.reduce(
    (acc, item) => acc + item.quantity * 20,
    0
  );
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryCharge + tax;

  return (
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-8">
      {/* Left: Form */}
      <div className="bg-white shadow-lg p-6 rounded-2xl">
        <h2 className="text-2xl font-semibold mb-4">Delivery Details</h2>
        <form className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />
          <textarea
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
            <input
              type="text"
              name="pincode"
              placeholder="Pin Code"
              value={formData.pincode}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

          {/* Payment Options */}
          <div className="mt-4">
            <h3 className="font-medium mb-2">Payment Method</h3>
            <select
              name="payment"
              value={formData.payment}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            >
              <option value="COD">Cash on Delivery</option>
              <option value="UPI">UPI</option>
              <option value="Card">Credit/Debit Card</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handlePlaceOrder}
            disabled={cartItems.length === 0} // ✅ disable if cart empty
            className={`w-full p-3 rounded-xl mt-4 transition-transform transform hover:scale-105 ${cartItems.length === 0
                ? "bg-gray-400 cursor-not-allowed text-gray-700"
                : "bg-red-600 hover:bg-red-700 text-white"
              }`}
          >
            {cartItems.length === 0 ? "Add items to cart first" : "Place Order"}
          </button>

        </form>
      </div>

      {/* Right: Order Summary */}
      <div className="bg-gray-50 shadow-lg p-6 rounded-2xl">
        <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>
        {cartItems.length > 0 ? (
          <div className="space-y-3">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b pb-2"
              >
                <p>
                  {item.name} × {item.quantity}
                </p>
                <p>₹{item.price * item.quantity}</p>
              </div>
            ))}
            <div className="flex justify-between mt-3">
              <span>Subtotal:</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery:</span>
              <span>₹{deliveryCharge}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (5%):</span>
              <span>₹{tax}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total:</span>
              <span>₹{total}</span>
            </div>
          </div>
        ) : (
          <p className="text-gray-500">Your cart is empty.</p>
        )}
      </div>
    </div>
  );
};

export default Checkout;
