import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Star, Heart, Share2, Calendar, Users, Clock, Check } from "lucide-react";
import { Header } from "@/components/travel/Header";
import { BottomNav } from "@/components/travel/BottomNav";
import { Button } from "@/components/ui/button";
import parisDest from "@/assets/dest-paris.jpg";
import dubaiDest from "@/assets/dest-dubai.jpg";
import baliDest from "@/assets/dest-bali.jpg";
import switzerlandDest from "@/assets/dest-switzerland.jpg";
import newyorkDest from "@/assets/dest-newyork.jpg";
import heroImage from "@/assets/hero-maldives.jpg";

const destinations: Record<string, any> = {
  paris: {
    title: "Paris",
    location: "France",
    image: parisDest,
    rating: 4.8,
    reviews: 2384,
    price: 899,
    duration: "5-7 days",
    groupSize: "2-8",
    description: "Experience the magic of the City of Light. From the iconic Eiffel Tower to the charming streets of Montmartre, Paris offers an unforgettable blend of art, culture, cuisine, and romance.",
    highlights: [
      "Visit the Eiffel Tower and Louvre Museum",
      "Stroll along the Champs-Élysées",
      "Explore Montmartre and Sacré-Cœur",
      "Cruise the Seine River",
      "Taste authentic French cuisine",
    ],
    includes: ["Flights", "4-star Hotel", "Breakfast", "City Tours", "Airport Transfer"],
  },
  dubai: {
    title: "Dubai",
    location: "United Arab Emirates",
    image: dubaiDest,
    rating: 4.9,
    reviews: 1876,
    price: 1299,
    duration: "4-6 days",
    groupSize: "2-10",
    description: "Discover the futuristic city of Dubai, where modern architecture meets Arabian heritage. Experience luxury shopping, desert adventures, and world-class entertainment.",
    highlights: [
      "Visit Burj Khalifa observation deck",
      "Shop at Dubai Mall",
      "Desert safari with BBQ dinner",
      "Dhow cruise in Dubai Marina",
      "Palm Jumeirah and Atlantis",
    ],
    includes: ["Flights", "5-star Hotel", "All Meals", "Safari", "City Tours"],
  },
  bali: {
    title: "Bali",
    location: "Indonesia",
    image: baliDest,
    rating: 4.7,
    reviews: 3156,
    price: 749,
    duration: "7-10 days",
    groupSize: "2-6",
    description: "Immerse yourself in the spiritual heart of Indonesia. Bali offers pristine beaches, ancient temples, lush rice terraces, and a vibrant cultural scene.",
    highlights: [
      "Temple visits and sunrise ceremonies",
      "Rice terrace trekking in Ubud",
      "Beach hopping in Seminyak",
      "Traditional Balinese spa treatments",
      "Snorkeling and water sports",
    ],
    includes: ["Flights", "Villa Stay", "Breakfast", "Temple Tours", "Water Activities"],
  },
  switzerland: {
    title: "Swiss Alps",
    location: "Switzerland",
    image: switzerlandDest,
    rating: 4.9,
    reviews: 1542,
    price: 1499,
    duration: "5-8 days",
    groupSize: "2-8",
    description: "Experience the breathtaking beauty of the Swiss Alps. From scenic train rides to charming villages, Switzerland offers adventure and tranquility in equal measure.",
    highlights: [
      "Scenic Glacier Express train ride",
      "Visit Jungfraujoch - Top of Europe",
      "Explore Interlaken and Lucerne",
      "Swiss chocolate and cheese tasting",
      "Mountain hiking and cable car rides",
    ],
    includes: ["Flights", "Chalet Stay", "Swiss Travel Pass", "Guided Tours", "Meals"],
  },
  newyork: {
    title: "New York",
    location: "United States",
    image: newyorkDest,
    rating: 4.6,
    reviews: 4521,
    price: 999,
    duration: "4-7 days",
    groupSize: "2-10",
    description: "The city that never sleeps awaits! From Broadway shows to iconic landmarks, New York City offers endless excitement, culture, and world-famous attractions.",
    highlights: [
      "Statue of Liberty and Ellis Island",
      "Times Square and Broadway",
      "Central Park exploration",
      "Empire State Building views",
      "World-class museums and galleries",
    ],
    includes: ["Flights", "Manhattan Hotel", "City Pass", "Walking Tours", "Broadway Show"],
  },
  maldives: {
    title: "Maldives",
    location: "Maldives",
    image: heroImage,
    rating: 4.9,
    reviews: 2891,
    price: 1999,
    duration: "5-7 days",
    groupSize: "2-4",
    description: "Paradise found! The Maldives offers crystal-clear waters, pristine beaches, and luxurious overwater villas. The ultimate tropical escape for romance and relaxation.",
    highlights: [
      "Stay in overwater villa",
      "Snorkeling with manta rays",
      "Private beach dinners",
      "Sunset dolphin cruise",
      "Spa treatments over the ocean",
    ],
    includes: ["Flights", "Overwater Villa", "All-Inclusive", "Water Sports", "Spa Credit"],
  },
};

const DestinationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const destination = destinations[id || "paris"];

  if (!destination) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>Destination not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />

      {/* Hero Image */}
      <div className="relative h-[50vh] min-h-[400px]">
        <img
          src={destination.image}
          alt={destination.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        {/* Actions */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button className="p-3 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card transition-colors">
            <Heart className="w-5 h-5" />
          </button>
          <button className="p-3 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-20 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-2xl shadow-travel-md p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-display font-bold mb-2">
                    {destination.title}
                  </h1>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{destination.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-sunset/10 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-sunset text-sunset" />
                  <span className="font-semibold">{destination.rating}</span>
                  <span className="text-muted-foreground text-sm">
                    ({destination.reviews})
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{destination.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>{destination.groupSize} people</span>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {destination.description}
              </p>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl shadow-travel-md p-6"
            >
              <h2 className="text-xl font-display font-semibold mb-4">
                Trip Highlights
              </h2>
              <ul className="space-y-3">
                {destination.highlights.map((highlight: string, index: number) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-tropical/10 mt-0.5">
                      <Check className="w-4 h-4 text-tropical" />
                    </div>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* What's Included */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-2xl shadow-travel-md p-6"
            >
              <h2 className="text-xl font-display font-semibold mb-4">
                What's Included
              </h2>
              <div className="flex flex-wrap gap-2">
                {destination.includes.map((item: string, index: number) => (
                  <span
                    key={index}
                    className="px-4 py-2 rounded-full bg-muted text-sm font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-card rounded-2xl shadow-travel-lg p-6 sticky top-24"
            >
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-primary">
                    ${destination.price}
                  </span>
                  <span className="text-muted-foreground">/person</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  All-inclusive package
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="date"
                    className="w-full h-12 pl-12 pr-4 rounded-xl bg-muted border-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <select className="w-full h-12 pl-12 pr-4 rounded-xl bg-muted border-none focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer">
                    <option>1 Traveler</option>
                    <option>2 Travelers</option>
                    <option>3 Travelers</option>
                    <option>4 Travelers</option>
                    <option>5+ Travelers</option>
                  </select>
                </div>
              </div>

              <Button className="w-full h-12 rounded-xl bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-accent-glow mb-4">
                Book Now
              </Button>

              <Button
                variant="outline"
                className="w-full h-12 rounded-xl border-primary/30 hover:bg-primary/5"
              >
                Contact Us
              </Button>

              <p className="text-center text-sm text-muted-foreground mt-4">
                Free cancellation up to 24 hours before
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default DestinationDetail;
