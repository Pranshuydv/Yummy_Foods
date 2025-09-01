import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import toast from "react-hot-toast";

// Local images import
import Background from "../assets/images/Foods/Background.jpg";
import Pizza1 from "../assets/images/Foods/Pizza1.jpg";
import Burger1 from "../assets/images/Foods/Burger1.jpg";
import Paneer1 from "../assets/images/Foods/Panner1.jpg";

import About from "../components/About";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";

const Home = () => {
  const { addToCart } = useContext(CartContext);

  const featuredFoods = [
    { id: 1, name: "Margherita Pizza", price: 199, img: Pizza1 },
    { id: 2, name: "Veggie Burger", price: 149, img: Burger1 },
    { id: 3, name: "Paneer Tikka", price: 249, img: Paneer1 },
  ];

  const handleAddToCart = (item) => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[95vh] flex items-center px-6 md:px-20"
        style={{ backgroundImage: `url(${Background})` }}
      >
        <div className="max-w-3xl text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-gray-900">
            Best food for your taste
          </h1>
          <p className="mt-3 text-sm sm:text-base md:text-lg text-gray-700">
            Discover delectable cuisine and unforgettable moments in our welcoming, culinary haven.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-start">
            <Link
              to="/book-table"
              className="cursor-pointer bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full text-base shadow-md transition-transform transform hover:scale-105 text-center"
            >
              Book A Table
            </Link>
            <Link
              to="/menu"
              className="cursor-pointer border-2 border-gray-900 text-gray-900 px-5 py-2.5 rounded-full text-base hover:bg-gray-100 transition text-center"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Foods Section */}
      <section className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800">
          Featured Foods
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 lg:gap-10">
          {featuredFoods.map((food) => (
            <div
              key={food.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 hover:scale-105"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={food.img}
                  alt={food.name}
                  className="w-full h-64 sm:h-72 md:h-64 lg:h-72 object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-800">{food.name}</h3>
                <p className="text-gray-600 text-lg mt-2">₹{food.price}</p>
                <button
                  onClick={() => handleAddToCart(food)}
                  className="mt-6 inline-block bg-red-600 hover:bg-red-700 text-white text-lg px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <About />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Contact Section */}
      <Contact />
    </div>
  );
};

export default Home;
