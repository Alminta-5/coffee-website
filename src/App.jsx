import Navbar from "./components/Navbar";
import CoffeeCard from "./components/CoffeeCard";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";

export default function App() {
  const coffeeMenu = [
    { name: "Espresso", description: "Strong & bold", price: 100 },
    { name: "Latte", description: "Smooth & creamy", price: 200 },
    { name: "Cappuccino", description: "Frothy delight", price: 250 },
    { name: "Mocha", description: "Chocolate coffee", price: 150 },
  ];

  return (
    <div className="font-sans">
      <Navbar />

      {/* Home Section */}
      <section
        id="home"
        className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-yellow-100 to-yellow-300 px-4"
      >
        <h1 className="text-5xl font-bold mb-4 text-indigo-600">
          CoffeeTime 
        </h1>
        <p className="text-gray-700 mb-6 text-center max-w-xl">
          The best coffee in town, brewed fresh for you every day!
        </p>
        <a
          href="#menu"
          className="bg-indigo-500 text-white px-6 py-3 rounded-lg hover:bg-indigo-600"
        >
          See Menu
        </a>
      </section>

      {/* Menu Section */}
      <section
        id="menu"
        className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4"
      >
        <h2 className="text-4xl font-bold mb-8 text-indigo-600">
          Our Menu
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 w-full max-w-6xl">
          {coffeeMenu.map((coffee, index) => (
            <CoffeeCard key={index} {...coffee} />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex flex-col items-center justify-center bg-yellow-50 px-4"
      >
        <h2 className="text-4xl font-bold mb-4 text-indigo-600">
          About Us
        </h2>
        <p className="text-gray-700 max-w-2xl text-center">
          CoffeeTime is a family-owned coffee shop delivering the perfect brew every morning.
          We believe in quality, freshness, and a cozy environment for all coffee lovers.
        </p>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center bg-gray-100 px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md md:max-w-lg bg-white shadow rounded-xl p-6 md:p-8 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-indigo-600">
            Contact Us
          </h2>

          <div className="space-y-5">
            {/* Email */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <FaEnvelope className="text-indigo-500 text-lg" />
              <a
                href="mailto:almintavj512004@gmail.com"
                className="text-gray-700 hover:text-indigo-600 break-all"
              >
                almintavj512004@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <FaPhoneAlt className="text-indigo-500 text-lg" />
              <a
                href="tel:6238642986"
                className="text-gray-700 hover:text-indigo-600"
              >
                6238642986
              </a>
            </div>

            {/* Location */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <FaMapMarkerAlt className="text-indigo-500 text-lg" />
              <p className="text-gray-700 text-center sm:text-left">
                CoffeeTime Cafe, MG Road, Kochi, Kerala
              </p>
            </div>

            {/* Instagram */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <FaInstagram className="text-indigo-500 text-lg" />
              <a
                href="https://www.instagram.com/cafe1am?igsh=M3M4dGFldGR0dDJ2"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-indigo-600"
              >
                @CoffeeTime Cafe
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
