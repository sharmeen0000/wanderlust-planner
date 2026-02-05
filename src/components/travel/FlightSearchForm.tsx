import { useState } from "react";
import { Plane, Calendar, Users, ArrowRightLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

interface FlightSearchFormProps {
  onSearch?: (data: FlightSearchData) => void;
}

export interface FlightSearchData {
  from: string;
  to: string;
  departDate: string;
  returnDate: string;
  passengers: number;
  tripType: "roundtrip" | "oneway";
}

export const FlightSearchForm = ({ onSearch }: FlightSearchFormProps) => {
  const [tripType, setTripType] = useState<"roundtrip" | "oneway">("roundtrip");
  const [formData, setFormData] = useState<FlightSearchData>({
    from: "",
    to: "",
    departDate: "",
    returnDate: "",
    passengers: 1,
    tripType: "roundtrip",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.({ ...formData, tripType });
  };

  const swapLocations = () => {
    setFormData((prev) => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl shadow-travel-lg p-6 md:p-8"
    >
      {/* Trip Type Toggle */}
      <div className="flex gap-4 mb-6">
        <button
          type="button"
          onClick={() => setTripType("roundtrip")}
          className={`px-4 py-2 rounded-full font-medium transition-all ${
            tripType === "roundtrip"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          Round Trip
        </button>
        <button
          type="button"
          onClick={() => setTripType("oneway")}
          className={`px-4 py-2 rounded-full font-medium transition-all ${
            tripType === "oneway"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          One Way
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* From */}
          <div className="relative">
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              From
            </label>
            <div className="relative">
              <Plane className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="City or Airport"
                value={formData.from}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, from: e.target.value }))
                }
                className="pl-10 h-12 rounded-xl border-border/50 focus:border-primary"
              />
            </div>
          </div>

          {/* Swap Button */}
          <div className="hidden lg:flex items-end justify-center pb-3">
            <button
              type="button"
              onClick={swapLocations}
              className="p-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <ArrowRightLeft className="w-5 h-5" />
            </button>
          </div>

          {/* To */}
          <div className="relative lg:col-start-2">
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              To
            </label>
            <div className="relative">
              <Plane className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground rotate-90" />
              <Input
                type="text"
                placeholder="City or Airport"
                value={formData.to}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, to: e.target.value }))
                }
                className="pl-10 h-12 rounded-xl border-border/50 focus:border-primary"
              />
            </div>
          </div>

          {/* Departure Date */}
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Departure
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="date"
                value={formData.departDate}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, departDate: e.target.value }))
                }
                className="pl-10 h-12 rounded-xl border-border/50 focus:border-primary"
              />
            </div>
          </div>

          {/* Return Date */}
          {tripType === "roundtrip" && (
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Return
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="date"
                  value={formData.returnDate}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      returnDate: e.target.value,
                    }))
                  }
                  className="pl-10 h-12 rounded-xl border-border/50 focus:border-primary"
                />
              </div>
            </div>
          )}

          {/* Passengers */}
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Passengers
            </label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="number"
                min={1}
                max={9}
                value={formData.passengers}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    passengers: parseInt(e.target.value) || 1,
                  }))
                }
                className="pl-10 h-12 rounded-xl border-border/50 focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Search Button */}
        <Button
          type="submit"
          size="lg"
          className="w-full md:w-auto px-12 h-12 rounded-xl bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-accent-glow"
        >
          <Plane className="w-5 h-5 mr-2" />
          Search Flights
        </Button>
      </form>
    </motion.div>
  );
};
