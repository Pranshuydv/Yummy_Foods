import React, { useState } from "react";
import toast from "react-hot-toast";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) {
            alert("⚠️ Please fill all required fields!");
            return;
        }

        // Toast success message instead of alert
        toast.success(`Thank you, ${formData.name}! Your message has been sent.`);

        // Reset form
        setFormData({
            name: "",
            email: "",
            subject: "",
            message: "",
        });
    };

    return (
        <div className="max-w-5xl mx-auto py-20 px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900">
                Contact Us
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="space-y-6">
                    <h3 className="text-2xl font-semibold text-gray-800">Get in Touch</h3>
                    <p className="text-gray-600 text-lg">
                        Have questions or feedback? We would love to hear from you. Fill out
                        the form and our team will get back to you shortly.
                    </p>
                    <div className="space-y-4 text-gray-700 text-lg">
                        <p><strong>Email:</strong> support@yummyfoods.com</p>
                        <p><strong>Phone:</strong> +91 98765 43210</p>
                        <p><strong>Address:</strong> 123 Food Street, Delhi, India</p>
                    </div>
                </div>

                {/* Contact Form */}
                <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-3xl shadow-xl">
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-red-600 outline-none"
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-red-600 outline-none"
                        required
                    />
                    <input
                        type="text"
                        name="subject"
                        placeholder="Subject (Optional)"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-red-600 outline-none"
                    />
                    <textarea
                        name="message"
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-red-600 outline-none"
                        rows="5"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full bg-red-600 hover:bg-red-700 text-white text-lg px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-transform transform hover:scale-105"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
