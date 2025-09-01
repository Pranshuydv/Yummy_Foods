import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
    const { cartItems, addToCart, removeFromCart, updateQuantity } = useContext(CartContext);

    const deliveryPerItem = 20; // ✅ same as Checkout page
    const itemsTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const deliveryFee = cartItems.reduce((acc, item) => acc + item.quantity * deliveryPerItem, 0);
    const tax = Math.round(itemsTotal * 0.05);
    const totalPrice = itemsTotal + deliveryFee + tax;

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
                <Link
                    to="/menu"
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full transition-transform transform hover:scale-105"
                >
                    Explore Menu
                </Link>
            </div>
        );
    }

    return (
        <div className="px-6 md:px-20 py-12 font-sans">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Your Cart</h2>

            {/* Cart Items */}
            <div className="flex flex-col gap-6">
                {cartItems.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 bg-white p-4 rounded-2xl shadow-lg"
                    >
                        <img
                            src={item.img}
                            alt={item.name}
                            className="w-32 h-32 object-cover rounded-xl"
                        />
                        <div className="flex-1 text-center sm:text-left">
                            <h3 className="text-xl font-semibold">{item.name}</h3>
                            <p className="text-gray-600 mt-1">₹{item.price}</p>

                            {/* Quantity Controls */}
                            <div className="flex items-center gap-4 mt-3 justify-center sm:justify-start">
                                <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    disabled={item.quantity <= 1}
                                    className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-lg"
                                >
                                    -
                                </button>
                                <span>{item.quantity}</span>
                                <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-lg"
                                >
                                    +
                                </button>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="ml-4 text-red-600 hover:text-red-800 font-semibold"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>

                        <div className="text-lg font-semibold mt-3 sm:mt-0">
                            Subtotal: ₹{item.price * item.quantity}
                        </div>
                    </div>
                ))}
            </div>

            {/* Total */}
            <div className="mt-8 flex flex-col md:flex-row justify-end gap-6 text-right">
                <div className="text-lg font-medium">
                    <p>Items Total: ₹{itemsTotal}</p>
                    <p>Delivery Fee: ₹{deliveryFee}</p>
                    <p>Tax (5%): ₹{tax}</p>
                    <p className="text-xl font-bold">Total: ₹{totalPrice}</p>
                </div>
                <Link
                    to="/checkout"
                    className="mt-12 w-full md:w-auto bg-red-600 hover:bg-red-700 text-white text-lg md:text-xl px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 text-center"
                >
                    Proceed to Checkout
                </Link>
            </div>
        </div>
    );
};

export default Cart;
