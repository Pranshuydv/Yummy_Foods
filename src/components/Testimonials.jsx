import React, { useState, useEffect } from "react";

const testimonials = [
    {
        name: "Sanya Kapoor",
        role: "Food Blogger",
        text: "Yummy Foods has completely changed the way I order online! The meals are always fresh, delicious, and arrive super fast. Highly recommend to everyone!"
    },
    {
        name: "Rohit Sharma",
        role: "Chef Enthusiast",
        text: "Amazing experience with Yummy Foods! The quality of the ingredients is top-notch and the service is impeccable. My go-to for every meal!"
    },
    {
        name: "Anjali Mehra",
        role: "Food Lover",
        text: "I absolutely love Yummy Foods! The dishes are flavorful, fresh, and delivered on time. Perfect for busy days when I want something tasty and hassle-free."
    },
    {
        name: "Amit Verma",
        role: "Student",
        text: "Fast delivery, tasty food, and amazing service. Yummy Foods is now my favorite online food option!"
    },
    {
        name: "Priya Singh",
        role: "Office Worker",
        text: "The meals are consistently delicious and perfectly packed. Highly satisfied with Yummy Foods!"
    },
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto slide every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 2) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    // Previous / Next buttons
    const prevSlide = () => {
        setCurrentIndex((prev) =>
            (prev - 2 + testimonials.length) % testimonials.length
        );
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 2) % testimonials.length);
    };

    const visibleTestimonials = [
        testimonials[currentIndex],
        testimonials[(currentIndex + 1) % testimonials.length],
    ];

    return (
        <section className="py-20 px-6 bg-gray-50">
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
                    What People Say
                </h2>

                <div className="relative flex items-center justify-center gap-6">
                    {/* Previous Button */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 md:left-[-40px] bg-red-600 hover:bg-red-700 text-white p-3 rounded-full shadow-lg"
                    >
                        &#8592;
                    </button>

                    {/* Testimonials */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {visibleTestimonials.map((t, index) => (
                            <div
                                key={index}
                                className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1"
                            >
                                <p className="text-gray-700 text-lg mb-6">"{t.text}"</p>
                                <h3 className="text-xl font-semibold text-gray-900">
                                    — {t.name}
                                </h3>
                                <p className="text-gray-500 mt-1">{t.role}</p>
                            </div>
                        ))}
                    </div>

                    {/* Next Button */}
                    <button
                        onClick={nextSlide}
                        className="absolute right-0 md:right-[-40px] bg-red-600 hover:bg-red-700 text-white p-3 rounded-full shadow-lg"
                    >
                        &#8594;
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
