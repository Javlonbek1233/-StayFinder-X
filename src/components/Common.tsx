import { motion } from "motion/react";
import { ArrowRight, Star, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Hotel } from "../types";

export const Hero = () => {
  return (
    <div className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      <motion.div 
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2560&q=100" 
          alt="Futuristic Hotel"
          className="object-cover w-full h-full"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </motion.div>

      <div className="relative z-10 text-center max-w-4xl px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span className="text-xs uppercase tracking-[0.5em] text-white/60 mb-4 block">Redefining Tomorrow's Stay</span>
        <h1 className="text-7xl md:text-9xl font-light italic serif tracking-tight mb-8 leading-[0.9] text-glow">
          EXPEDITIONS <br />
          INTO <span className="font-bold border-b-2 border-gold pb-2 px-2 not-italic">THE FUTURE</span>
        </h1>
        <p className="text-xl text-white/40 font-light italic max-w-xl mx-auto mb-12 leading-relaxed">
          StayFinder X curates the world's most advanced architectural marvels and high-tech sanctuaries for the discerning explorer.
        </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/map" className="luxury-button w-full sm:w-auto">
              Explore Map
            </Link>
            <button className="flex items-center gap-2 group text-sm font-medium tracking-widest uppercase transition-all duration-300">
              <span className="border-b border-white/20 pb-1 group-hover:border-white transition-all">Discover Collections</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export const HotelCard = ({ hotel }: { hotel: Hotel }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="luxury-card group"
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img 
          src={hotel.images[0]} 
          alt={hotel.name}
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-8">
        <div className="flex justify-between items-end mb-6">
          <div>
            <div className="flex items-center gap-1 text-gold text-[9px] uppercase tracking-[0.2em] mb-2 font-bold">
              <MapPin size={10} />
              {hotel.location.city}
            </div>
            <h3 className="text-2xl font-light italic serif tracking-tight">{hotel.name}</h3>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-white/30 block uppercase tracking-widest mb-1">Stay Rate</span>
            <span className="text-2xl font-light italic serif leading-none">${hotel.pricePerNight}<span className="text-[10px] font-sans not-italic ml-1 opacity-40">/nt</span></span>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-6 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 duration-700">
          <div className="flex items-center gap-1 text-[11px] font-bold tracking-widest">
            <Star size={12} className="fill-gold text-gold" />
            {hotel.rating}
          </div>
          <Link to={`/hotel/${hotel.id}`} className="luxury-button py-2 px-6 text-[9px]">
            Explore Experience
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
