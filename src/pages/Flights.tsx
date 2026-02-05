import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/travel/Header";
import { BottomNav } from "@/components/travel/BottomNav";
import { FlightSearchForm, FlightSearchData } from "@/components/travel/FlightSearchForm";
import { FlightCard } from "@/components/travel/FlightCard";
import { Plane } from "lucide-react";

const mockFlights = [
  {
    airline: "Emirates",
    departure: { city: "New York", code: "JFK", time: "08:30" },
    arrival: { city: "Dubai", code: "DXB", time: "20:15" },
    duration: "11h 45m",
    price: 899,
    stops: 0,
  },
  {
    airline: "Qatar Airways",
    departure: { city: "New York", code: "JFK", time: "10:00" },
    arrival: { city: "Dubai", code: "DXB", time: "06:30" },
    duration: "13h 30m",
    price: 749,
    stops: 1,
  },
  {
    airline: "British Airways",
    departure: { city: "New York", code: "JFK", time: "18:45" },
    arrival: { city: "Dubai", code: "DXB", time: "19:20" },
    duration: "14h 35m",
    price: 689,
    stops: 1,
  },
  {
    airline: "Lufthansa",
    departure: { city: "New York", code: "JFK", time: "22:00" },
    arrival: { city: "Dubai", code: "DXB", time: "22:45" },
    duration: "15h 45m",
    price: 599,
    stops: 2,
  },
];

const Flights = () => {
  const [searchResults, setSearchResults] = useState<typeof mockFlights | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (data: FlightSearchData) => {
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setSearchResults(mockFlights);
      setIsSearching(false);
    }, 1500);
  };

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
            Search Flights ✈️
          </h1>
          <p className="text-muted-foreground">
            Find the best deals on flights worldwide
          </p>
        </motion.div>

        {/* Search Form */}
        <div className="mb-12">
          <FlightSearchForm onSearch={handleSearch} />
        </div>

        {/* Loading State */}
        {isSearching && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="relative">
              <Plane className="w-12 h-12 text-primary animate-bounce" />
            </div>
            <p className="mt-4 text-muted-foreground">Searching for flights...</p>
          </div>
        )}

        {/* Search Results */}
        {searchResults && !isSearching && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">
                {searchResults.length} flights found
              </h2>
              <select className="px-4 py-2 rounded-xl bg-muted border-none focus:outline-none cursor-pointer">
                <option>Best Match</option>
                <option>Lowest Price</option>
                <option>Shortest Duration</option>
                <option>Earliest Departure</option>
              </select>
            </div>

            {searchResults.map((flight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <FlightCard {...flight} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Initial State */}
        {!searchResults && !isSearching && (
          <div className="text-center py-16">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Plane className="w-12 h-12 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              Ready to take off?
            </h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Enter your travel details above to find the best flight deals
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Flights;
