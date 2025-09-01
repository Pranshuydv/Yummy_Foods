import React from "react";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
            <div className="max-w-7xl mx-auto px-6 md:px-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

                {/* Brand */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-4">YummyFoods</h2>
                    <p className="text-gray-400 text-sm">
                        Taste the best foods from around the world. Fresh ingredients, delicious flavors.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        <li>
                            <Link to="/" className="hover:text-red-600 transition-colors duration-200">Home</Link>
                        </li>
                        <li>
                            <Link to="/menu" className="hover:text-red-600 transition-colors duration-200">Menu</Link>
                        </li>
                        <li>
                            <Link to="/cart" className="hover:text-red-600 transition-colors duration-200">Cart</Link>
                        </li>
                        <li>
                            <Link to="/checkout" className="hover:text-red-600 transition-colors duration-200">Checkout</Link>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="font-semibold text-white mb-4">Contact</h3>
                    <p className="text-gray-400 text-sm">123 Food Street, Yummy City</p>
                    <p className="text-gray-400 text-sm">Phone: +91 98765 43210</p>
                    <p className="text-gray-400 text-sm">Email: info@yummyfoods.com</p>
                </div>

                {/* Social */}
                <div>
                    <h3 className="font-semibold text-white mb-4">Follow Us</h3>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-red-600 transition-colors duration-200">Facebook</a>
                        <a href="#" className="hover:text-red-600 transition-colors duration-200">Instagram</a>
                        <a href="#" className="hover:text-red-600 transition-colors duration-200">Twitter</a>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} YummyFoods. All rights reserved.
            </div>
        </footer>
    );
}

export default Footer;
