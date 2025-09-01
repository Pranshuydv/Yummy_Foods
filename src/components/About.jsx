import React from 'react'

const About = () => {
    return (
        <>
            {/* About Section */}
            <section className="py-20 px-6 bg-gray-50">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                    {/* Image */}
                    <div className="md:w-1/2">
                        <img
                            src="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&w=800"
                            alt="About Yummy Foods"
                            className="w-full h-96 object-cover rounded-3xl shadow-xl hover:scale-105 transition-transform duration-500"
                        />
                    </div>

                    {/* Content */}
                    <div className="md:w-1/2 text-center md:text-left">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About Yummy Foods</h2>
                        <p className="text-gray-700 text-lg mb-6">
                            At <span className="font-semibold text-red-600">Yummy Foods</span>, we believe every meal should be an experience.
                            From fresh ingredients to delicious recipes, our mission is to serve happiness on every plate.
                        </p>

                        {/* Features */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                            <div className="flex items-center gap-4">
                                <div className="bg-red-600 text-white p-3 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span className="text-gray-800 font-medium">Fresh Ingredients</span>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="bg-red-600 text-white p-3 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4" />
                                    </svg>
                                </div>
                                <span className="text-gray-800 font-medium">Quality & Hygiene</span>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="bg-red-600 text-white p-3 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                                    </svg>
                                </div>
                                <span className="text-gray-800 font-medium">Fast Delivery</span>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="bg-red-600 text-white p-3 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span className="text-gray-800 font-medium">Delicious Recipes</span>
                            </div>
                        </div>

                        <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                            Learn More
                        </button>
                    </div>
                </div>
            </section>

        </>
    )
}

export default About