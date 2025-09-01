import React, { useState, useContext } from "react";
import { foodData } from "../context/Data/FoodData.js";
import { CartContext } from "../context/CartContext";
import toast from "react-hot-toast";

const Menu = () => {
  const { addToCart } = useContext(CartContext);

  const categories = ["All", ...new Set(foodData.map((item) => item.category))];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter foods by category + search
  const filteredFoods = foodData.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (item) => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-4xl font-extrabold mb-10 text-center text-gray-900 tracking-tight">
        🍴 Explore Our Menu
      </h2>

      {/* Search + Category Section */}
      <div className="flex flex-col gap-6 mb-12">
        {/* Search Bar */}
        <div className="flex justify-center">
          <input
            type="text"
            placeholder="🔍 Search delicious food..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-2/3 lg:w-1/2 px-5 py-3 rounded-full bg-white/70 shadow-lg border border-gray-200 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-red-500 text-lg placeholder-gray-400"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 shadow-sm ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-red-500 to-red-700 text-white shadow-md scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-red-100 hover:text-red-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Food Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {filteredFoods.length > 0 ? (
          filteredFoods.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 hover:scale-105"
            >
              {/* Image */}
              <div className="overflow-hidden w-full h-64">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.name}
                </h3>
                <p className="text-red-600 text-lg font-bold mt-2">
                  ₹{item.price}
                </p>
                <button
                  onClick={() => handleAddToCart(item)}
                  className="mt-5 w-full bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white text-lg px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  🛒 Add to Cart
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 text-lg">
            ❌ No food items found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Menu;
