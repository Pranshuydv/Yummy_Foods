import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-red-500 text-white px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-md">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold">YummyFoods</Link>

            {/* Desktop Links */}
            <div className="hidden md:flex space-x-6 text-lg font-medium">
                <Link to="/" className="cursor-pointer hover:text-gray-200">Home</Link>
                <Link to="/menu" className="cursor-pointer hover:text-gray-200">Menu</Link>
                <Link to="/cart" className="cursor-pointer hover:text-gray-200">Cart</Link>
                <Link to="/checkout" className="cursor-pointer hover:text-gray-200">Checkout</Link>

            </div>

            {/* Mobile Hamburger */}
            <div className="md:hidden">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="cursor-pointer"
                >
                    {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
                </button>

            </div>

            {/* Mobile Menu */}
            <div
                className={`absolute top-full left-0 w-full bg-red-500 flex flex-col items-center py-1 space-y-4 md:hidden transition-all duration-300 overflow-hidden ${isOpen ? "max-h-64" : "max-h-0"
                    }`}
            >
                <Link to="/" className="hover:text-gray-200 text-lg" onClick={() => setIsOpen(false)}>Home</Link>
                <Link to="/menu" className="hover:text-gray-200 text-lg" onClick={() => setIsOpen(false)}>Menu</Link>
                <Link to="/cart" className="hover:text-gray-200 text-lg" onClick={() => setIsOpen(false)}>Cart</Link>
                <Link to="/checkout" className="hover:text-gray-200 text-lg" onClick={() => setIsOpen(false)}>Checkout</Link>
            </div>
        </nav>
    );
}

export default Navbar;
