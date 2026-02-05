import { motion } from "framer-motion";
import { ArrowRight, MapPin, Star, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "@/components/travel/Header";
import { BottomNav } from "@/components/travel/BottomNav";
import { DestinationCard } from "@/components/travel/DestinationCard";
import { FlightSearchForm } from "@/components/travel/FlightSearchForm";
import { CategoryCard } from "@/components/travel/CategoryCard";
import heroImage from "@/assets/hero-maldives.jpg";
import parisDest from "@/assets/dest-paris.jpg";
import dubaiDest from "@/assets/dest-dubai.jpg";
import baliDest from "@/assets/dest-bali.jpg";
import switzerlandDest from "@/assets/dest-switzerland.jpg";
import newyorkDest from "@/assets/dest-newyork.jpg";

const featuredDestinations = [
  {
    id: "paris",
    title: "Paris",
    location: "France",
    image: parisDest,
    rating: 4.8,
    price: 899,
    category: "City",
  },
  {
    id: "dubai",
    title: "Dubai",
    location: "United Arab Emirates",
    image: dubaiDest,
    rating: 4.9,
    price: 1299,
    category: "Luxury",
  },
  {
    id: "bali",
    title: "Bali",
    location: "Indonesia",
    image: baliDest,
    rating: 4.7,
    price: 749,
    category: "Beach",
  },
  {
    id: "switzerland",
    title: "Swiss Alps",
    location: "Switzerland",
    image: switzerlandDest,
    rating: 4.9,
    price: 1499,
    category: "Mountain",
  },
  {
    id: "newyork",
    title: "New York",
    location: "United States",
    image: newyorkDest,
    rating: 4.6,
    price: 999,
    category: "City",
  },
];

const categories = [
  { title: "Beaches", icon: "🏖️", count: 128, gradient: "gradient-ocean" },
  { title: "Mountains", icon: "🏔️", count: 86, gradient: "gradient-tropical" },
  { title: "Cities", icon: "🌆", count: 214, gradient: "gradient-sunset" },
  { title: "Adventure", icon: "🎯", count: 64, gradient: "bg-primary" },
];

const deals = [
  { destination: "Maldives", discount: 30, originalPrice: 2499, image: heroImage },
  { destination: "Swiss Alps", discount: 25, originalPrice: 1999, image: switzerlandDest },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background pb-24">
      <Header showSearch />
      
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img
          src={heroImage}
          alt="Paradise destination"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        
        <div className="relative z-10 h-full flex flex-col justify-end container mx-auto px-4 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/90 text-accent-foreground text-sm font-medium mb-4">
              <TrendingUp className="w-4 h-4" />
              Trending Destination
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-4">
              Discover Paradise in <span className="text-gradient">Maldives</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-6 max-w-lg">
              Crystal clear waters, pristine beaches, and luxury overwater villas await you in this tropical paradise.
            </p>
            <div className="flex items-center gap-4">
              <Link
                to="/destination/maldives"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors shadow-travel-glow"
              >
                Explore Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="flex items-center">
                  <Star className="w-5 h-5 fill-sunset text-sunset" />
                  <span className="ml-1 font-semibold text-foreground">4.9</span>
                </div>
                <span>•</span>
                <span>2.3k reviews</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Flight Search */}
      <section className="container mx-auto px-4 -mt-16 relative z-20">
        <FlightSearchForm />
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-2">
              Explore by Category
            </h2>
            <p className="text-muted-foreground">Find your perfect getaway</p>
          </div>
          <Link
            to="/explore"
            className="hidden sm:flex items-center gap-2 text-primary font-medium hover:underline"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <CategoryCard key={category.title} {...category} />
          ))}
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="container mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-2">
              Featured Destinations
            </h2>
            <p className="text-muted-foreground">Handpicked places you'll love</p>
          </div>
          <Link
            to="/explore"
            className="hidden sm:flex items-center gap-2 text-primary font-medium hover:underline"
          >
            See More
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredDestinations.slice(0, 4).map((destination, index) => (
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
      </section>

      {/* Special Deals */}
      <section className="container mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-2">
              Special Deals 🔥
            </h2>
            <p className="text-muted-foreground">Limited time offers</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {deals.map((deal, index) => (
            <motion.div
              key={deal.destination}
              initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="relative overflow-hidden rounded-2xl h-64 group cursor-pointer"
            >
              <img
                src={deal.image}
                alt={deal.destination}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-center p-8">
                <span className="inline-block px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-semibold w-fit mb-3">
                  {deal.discount}% OFF
                </span>
                <h3 className="text-2xl font-display font-bold text-primary-foreground mb-2">
                  {deal.destination}
                </h3>
                <div className="flex items-center gap-3">
                  <span className="text-xl font-bold text-primary-foreground">
                    ${Math.round(deal.originalPrice * (1 - deal.discount / 100))}
                  </span>
                  <span className="text-muted-foreground line-through">
                    ${deal.originalPrice}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Destinations", value: "500+" },
              { label: "Happy Travelers", value: "1M+" },
              { label: "5-Star Reviews", value: "50K+" },
              { label: "Years Experience", value: "15+" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">
                  {stat.value}
                </p>
                <p className="text-primary-foreground/80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary to-ocean rounded-3xl p-8 md:p-12 text-center"
        >
          <h2 className="text-2xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Join millions of travelers who have discovered their dream destinations with TravelEase.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/auth"
              className="px-8 py-3 rounded-xl bg-card text-foreground font-semibold hover:bg-card/90 transition-colors"
            >
              Create Account
            </Link>
            <Link
              to="/explore"
              className="px-8 py-3 rounded-xl border-2 border-primary-foreground/30 text-primary-foreground font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              Browse Destinations
            </Link>
          </div>
        </motion.div>
      </section>

      <BottomNav />
    </div>
  );
};

export default Index;
