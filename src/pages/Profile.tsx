import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin, Calendar, Settings, LogOut, CreditCard, Ticket, Edit } from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "@/components/travel/Header";
import { BottomNav } from "@/components/travel/BottomNav";
import { ExpenseTracker } from "@/components/travel/ExpenseTracker";
import { Button } from "@/components/ui/button";

const upcomingTrips = [
  {
    id: "1",
    destination: "Paris, France",
    date: "Mar 15 - Mar 22, 2024",
    status: "confirmed",
  },
  {
    id: "2",
    destination: "Dubai, UAE",
    date: "Apr 5 - Apr 12, 2024",
    status: "pending",
  },
];

const Profile = () => {
  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-2xl shadow-travel-md p-6 text-center"
            >
              <div className="relative inline-block mb-4">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-ocean flex items-center justify-center">
                  <User className="w-12 h-12 text-primary-foreground" />
                </div>
                <button className="absolute bottom-0 right-0 p-2 rounded-full bg-accent text-accent-foreground shadow-travel-sm">
                  <Edit className="w-4 h-4" />
                </button>
              </div>
              <h2 className="text-xl font-display font-bold mb-1">John Traveler</h2>
              <p className="text-muted-foreground mb-4">Premium Member</p>
              <div className="flex justify-center gap-6 text-center">
                <div>
                  <p className="text-2xl font-bold text-primary">12</p>
                  <p className="text-sm text-muted-foreground">Trips</p>
                </div>
                <div className="w-px bg-border" />
                <div>
                  <p className="text-2xl font-bold text-primary">8</p>
                  <p className="text-sm text-muted-foreground">Countries</p>
                </div>
                <div className="w-px bg-border" />
                <div>
                  <p className="text-2xl font-bold text-primary">4.9</p>
                  <p className="text-sm text-muted-foreground">Rating</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl shadow-travel-md p-6 space-y-4"
            >
              <h3 className="font-semibold mb-4">Contact Information</h3>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5" />
                <span>john@traveler.com</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5" />
                <span>+1 234 567 8900</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5" />
                <span>New York, USA</span>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-2xl shadow-travel-md p-4 space-y-2"
            >
              <Link
                to="/settings"
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors"
              >
                <Settings className="w-5 h-5 text-muted-foreground" />
                <span>Settings</span>
              </Link>
              <Link
                to="/payments"
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors"
              >
                <CreditCard className="w-5 h-5 text-muted-foreground" />
                <span>Payment Methods</span>
              </Link>
              <button className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors w-full text-left text-destructive">
                <LogOut className="w-5 h-5" />
                <span>Log Out</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column - Trips & Expenses */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming Trips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-card rounded-2xl shadow-travel-md p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-display font-semibold">Upcoming Trips</h3>
                <Link to="/bookings" className="text-primary font-medium hover:underline">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {upcomingTrips.map((trip) => (
                  <div
                    key={trip.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="p-3 rounded-xl bg-primary/10">
                      <Ticket className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{trip.destination}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {trip.date}
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        trip.status === "confirmed"
                          ? "bg-tropical/10 text-tropical"
                          : "bg-sunset/10 text-sunset"
                      }`}
                    >
                      {trip.status === "confirmed" ? "Confirmed" : "Pending"}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Expense Tracker */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <ExpenseTracker />
            </motion.div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Profile;
