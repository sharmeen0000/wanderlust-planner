import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Header } from "@/components/travel/Header";
import { BottomNav } from "@/components/travel/BottomNav";
import { DestinationCard } from "@/components/travel/DestinationCard";
import parisDest from "@/assets/dest-paris.jpg";
import dubaiDest from "@/assets/dest-dubai.jpg";
import baliDest from "@/assets/dest-bali.jpg";

const favoriteDestinations = [
  { id: "paris", title: "Paris", location: "France", image: parisDest, rating: 4.8, price: 899, category: "City" },
  { id: "dubai", title: "Dubai", location: "UAE", image: dubaiDest, rating: 4.9, price: 1299, category: "Luxury" },
  { id: "bali", title: "Bali", location: "Indonesia", image: baliDest, rating: 4.7, price: 749, category: "Beach" },
];

const Favorites = () => {
  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
            My Favorites ❤️
          </h1>
          <p className="text-muted-foreground">
            Destinations you've saved for later
          </p>
        </motion.div>

        {/* Favorites Grid */}
        {favoriteDestinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteDestinations.map((destination, index) => (
              <motion.div
                key={destination.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <DestinationCard {...destination} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <Heart className="w-12 h-12 text-accent" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Start exploring destinations and save your favorites to plan your next adventure!
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Favorites;
