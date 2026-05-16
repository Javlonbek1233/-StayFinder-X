import { motion } from "motion/react";
import { Search, Map as MapIcon, Calendar, User, Compass, Sparkles } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";

export const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { name: "Discover", path: "/", icon: Compass },
    { name: "Map", path: "/map", icon: MapIcon },
    { name: "Planner", path: "/planner", icon: Sparkles },
    { name: "Profile", path: "/profile", icon: User },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 h-24 border-b border-white/10 premium-blur"
    >
      <Link to="/" className="flex items-center gap-4">
        <span className="text-2xl font-light tracking-[0.2em] uppercase italic serif text-glow leading-none">
          StayFinder <span className="font-bold text-white not-italic">X</span>
        </span>
      </Link>
      
      <div className="hidden md:flex gap-8 items-center">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-500",
                isActive 
                  ? "text-gold underline underline-offset-8 decoration-gold" 
                  : "text-white/60 hover:text-white"
              )}
            >
              {item.name}
            </Link>
          );
        })}
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden sm:block text-right">
          <div className="text-[10px] opacity-40 uppercase tracking-widest leading-none mb-1">Explorer Status</div>
          <div className="text-[11px] text-gold font-bold tracking-widest uppercase">Elite Voyager</div>
        </div>
        <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center p-0.5">
          <div className="w-full h-full rounded-full bg-gradient-to-tr from-gold/50 to-gold flex items-center justify-center text-[10px] font-bold text-black uppercase tracking-tighter">EV</div>
        </div>
      </div>
    </motion.nav>
  );
};
