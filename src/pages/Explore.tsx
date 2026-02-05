import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { Header } from "@/components/travel/Header";
import { BottomNav } from "@/components/travel/BottomNav";
import { DestinationCard } from "@/components/travel/DestinationCard";
import { Button } from "@/components/ui/button";
import parisDest from "@/assets/dest-paris.jpg";
import dubaiDest from "@/assets/dest-dubai.jpg";
import baliDest from "@/assets/dest-bali.jpg";
import switzerlandDest from "@/assets/dest-switzerland.jpg";
import newyorkDest from "@/assets/dest-newyork.jpg";
import heroImage from "@/assets/hero-maldives.jpg";

const allDestinations = [
  { id: "paris", title: "Paris", location: "France", image: parisDest, rating: 4.8, price: 899, category: "City" },
  { id: "dubai", title: "Dubai", location: "UAE", image: dubaiDest, rating: 4.9, price: 1299, category: "Luxury" },
  { id: "bali", title: "Bali", location: "Indonesia", image: baliDest, rating: 4.7, price: 749, category: "Beach" },
  { id: "switzerland", title: "Swiss Alps", location: "Switzerland", image: switzerlandDest, rating: 4.9, price: 1499, category: "Mountain" },
  { id: "newyork", title: "New York", location: "USA", image: newyorkDest, rating: 4.6, price: 999, category: "City" },
  { id: "maldives", title: "Maldives", location: "Maldives", image: heroImage, rating: 4.9, price: 1999, category: "Beach" },
];

const categories = ["All", "Beach", "Mountain", "City", "Luxury", "Adventure"];
const sortOptions = ["Popular", "Price: Low to High", "Price: High to Low", "Rating"];

const Explore = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSort, setSelectedSort] = useState("Popular");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDestinations = allDestinations.filter((dest) => {
    const matchesCategory = selectedCategory === "All" || dest.category === selectedCategory;
    const matchesSearch = dest.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedDestinations = [...filteredDestinations].sort((a, b) => {
    switch (selectedSort) {
      case "Price: Low to High":
        return a.price - b.price;
      case "Price: High to Low":
        return b.price - a.price;
      case "Rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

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
            Explore Destinations
          </h1>
          <p className="text-muted-foreground">
            Discover amazing places around the world
          </p>
        </motion.div>

        {/* Search & Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search destinations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-4 rounded-2xl bg-card border border-border/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-travel-sm"
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground shadow-travel-glow"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Sort & Filter */}
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">{sortedDestinations.length}</span> destinations found
            </p>
            <div className="flex items-center gap-2">
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="px-4 py-2 rounded-xl bg-muted border-none focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
              >
                {sortOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <Button variant="outline" size="icon" className="rounded-xl">
                <SlidersHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedDestinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <DestinationCard {...destination} />
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {sortedDestinations.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-4">🔍</p>
            <h3 className="text-xl font-semibold mb-2">No destinations found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Explore;
