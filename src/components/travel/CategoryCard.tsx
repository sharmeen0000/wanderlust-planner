import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface CategoryCardProps {
  title: string;
  icon: string;
  count: number;
  gradient: string;
}

export const CategoryCard = ({ title, icon, count, gradient }: CategoryCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      <Link
        to={`/explore?category=${title.toLowerCase()}`}
        className={`block p-6 rounded-2xl ${gradient} text-primary-foreground shadow-travel-md hover:shadow-travel-lg transition-shadow`}
      >
        <span className="text-4xl mb-3 block">{icon}</span>
        <h3 className="text-lg font-semibold mb-1">{title}</h3>
        <p className="text-sm opacity-80">{count} destinations</p>
      </Link>
    </motion.div>
  );
};
