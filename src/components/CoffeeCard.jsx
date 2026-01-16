import { motion } from "framer-motion";

export default function CoffeeCard({ name, description, price }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-xl shadow p-4 flex flex-col items-center text-center"
    >
      <div className="text-xl font-bold mb-2">{name}</div>
      <p className="text-gray-500 mb-2">{description}</p>
      <div className="font-semibold text-indigo-600">₹{price}</div>
    </motion.div>
  );
}
