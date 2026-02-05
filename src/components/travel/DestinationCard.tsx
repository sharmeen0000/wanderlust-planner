import { Heart, MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";

interface DestinationCardProps {
  id: string;
  title: string;
  location: string;
  image: string;
  rating: number;
  price: number;
  category: string;
}

export const DestinationCard = ({
  id,
  title,
  location,
  image,
  rating,
  price,
  category,
}: DestinationCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative"
    >
      <Link to={`/destination/${id}`}>
        <div className="relative overflow-hidden rounded-2xl bg-card shadow-travel-md hover:shadow-travel-lg transition-all duration-300">
          {/* Image */}
          <div className="relative h-64 overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />
            
            {/* Category Badge */}
            <span className="absolute top-4 left-4 px-3 py-1 text-xs font-semibold rounded-full bg-primary/90 text-primary-foreground backdrop-blur-sm">
              {category}
            </span>

            {/* Favorite Button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsFavorite(!isFavorite);
              }}
              className="absolute top-4 right-4 p-2 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card transition-colors"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isFavorite ? "fill-accent text-accent" : "text-muted-foreground"
                }`}
              />
            </button>

            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-xl font-display font-semibold text-primary-foreground mb-1">
                {title}
              </h3>
              <div className="flex items-center gap-1 text-primary-foreground/80">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{location}</span>
              </div>
            </div>
          </div>

          {/* Bottom Info */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-sunset text-sunset" />
              <span className="font-semibold">{rating.toFixed(1)}</span>
              <span className="text-muted-foreground text-sm">(128 reviews)</span>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold text-primary">${price}</span>
              <span className="text-muted-foreground text-sm">/person</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
