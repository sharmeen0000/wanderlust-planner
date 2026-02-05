import { Plane, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface FlightCardProps {
  airline: string;
  departure: {
    city: string;
    code: string;
    time: string;
  };
  arrival: {
    city: string;
    code: string;
    time: string;
  };
  duration: string;
  price: number;
  stops: number;
}

export const FlightCard = ({
  airline,
  departure,
  arrival,
  duration,
  price,
  stops,
}: FlightCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-card rounded-2xl shadow-travel-md hover:shadow-travel-lg transition-all p-6"
    >
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        {/* Airline */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Plane className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="font-semibold">{airline}</p>
            <p className="text-sm text-muted-foreground">
              {stops === 0 ? "Direct" : `${stops} stop${stops > 1 ? "s" : ""}`}
            </p>
          </div>
        </div>

        {/* Flight Times */}
        <div className="flex-1 flex items-center justify-center gap-4">
          {/* Departure */}
          <div className="text-center">
            <p className="text-2xl font-bold">{departure.time}</p>
            <p className="text-lg font-semibold text-primary">{departure.code}</p>
            <p className="text-sm text-muted-foreground">{departure.city}</p>
          </div>

          {/* Duration Line */}
          <div className="flex-1 max-w-32 flex flex-col items-center">
            <div className="flex items-center w-full">
              <div className="h-0.5 flex-1 bg-border" />
              <Plane className="w-4 h-4 text-primary mx-2 rotate-90" />
              <div className="h-0.5 flex-1 bg-border" />
            </div>
            <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              {duration}
            </div>
          </div>

          {/* Arrival */}
          <div className="text-center">
            <p className="text-2xl font-bold">{arrival.time}</p>
            <p className="text-lg font-semibold text-primary">{arrival.code}</p>
            <p className="text-sm text-muted-foreground">{arrival.city}</p>
          </div>
        </div>

        {/* Price & Book */}
        <div className="flex md:flex-col items-center gap-4 md:text-right">
          <div>
            <p className="text-2xl font-bold text-primary">${price}</p>
            <p className="text-sm text-muted-foreground">per person</p>
          </div>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl px-6">
            Book Now
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
