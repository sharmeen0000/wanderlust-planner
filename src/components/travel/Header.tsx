import { Bell, Search, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface HeaderProps {
  showSearch?: boolean;
}

export const Header = ({ showSearch = false }: HeaderProps) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border/50"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl gradient-ocean flex items-center justify-center">
            <span className="text-xl">✈️</span>
          </div>
          <span className="text-xl font-display font-bold hidden sm:block">
            Travel<span className="text-primary">Ease</span>
          </span>
        </Link>

        {/* Search Bar - Desktop */}
        {showSearch && (
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search destinations, flights..."
                className="w-full h-12 pl-12 pr-4 rounded-xl bg-muted/50 border border-border/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button className="p-3 rounded-xl hover:bg-muted transition-colors relative">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full" />
          </button>
          <Link
            to="/auth"
            className="hidden sm:flex px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            Sign In
          </Link>
          <button className="sm:hidden p-3 rounded-xl hover:bg-muted transition-colors">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.header>
  );
};
