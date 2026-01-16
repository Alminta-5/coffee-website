import { useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["home", "menu", "about", "contact"];

  return (
    <nav className="fixed top-0 w-full bg-white shadow z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="font-bold text-xl text-indigo-600">CoffeeTime</h1>

        {/* Desktop menu */}
        <ul className="hidden md:flex space-x-6">
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link}`} className="hover:text-indigo-500 capitalize">
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.ul
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          className="md:hidden bg-white px-4 pb-4"
        >
          {links.map((link) => (
            <li key={link} className="py-2">
              <a href={`#${link}`} onClick={() => setOpen(false)} className="capitalize">
                {link}
              </a>
            </li>
          ))}
        </motion.ul>
      )}
    </nav>
  );
}
