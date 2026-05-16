import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_HOTELS } from '../data/mockHotels';
import { Navbar } from './Navbar';
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  ShieldCheck, 
  Wifi, 
  Coffee, 
  Moon, 
  Waves,
  Calendar,
  Lock
} from 'lucide-react';
import { cn } from '../lib/utils';
import { format, addDays } from 'date-fns';

export const HotelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const hotel = MOCK_HOTELS.find(h => h.id === id);
  
  const [activeImage, setActiveImage] = useState(0);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  if (!hotel) return <div>Hotel not found</div>;

  const handleBookNow = async () => {
    setIsBooking(true);
    setBookingStatus('processing');
    // Simulate real-time booking update
    await new Promise(r => setTimeout(r, 2000));
    setBookingStatus('success');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      {/* Immersive Header */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={hotel.images[activeImage]} 
          className="w-full h-full object-cover"
          alt={hotel.name}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-28 left-8 p-3 rounded-full premium-blur hover:bg-white hover:text-black transition-all"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
          <div className="max-w-2xl">
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-[9px] uppercase tracking-[0.2em] border border-white/20">Hyper-Suite Verified</span>
                <span className="px-3 py-1 bg-gold/20 text-gold text-[9px] uppercase tracking-[0.2em] border border-gold/30 font-bold">98% Smart Match</span>
              </div>
              <h1 className="text-7xl md:text-9xl font-light italic serif tracking-tight leading-[0.9] text-glow">{hotel.name}</h1>
            </motion.div>
          </div>
          <div className="flex gap-2">
            {hotel.images.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setActiveImage(i)}
                className={cn(
                  "w-12 h-12 rounded-lg border-2 overflow-hidden transition-all",
                  activeImage === i ? "border-white" : "border-transparent opacity-50"
                )}
              >
                <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-12 py-20 grid grid-cols-1 lg:grid-cols-3 gap-20">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-xs uppercase tracking-[0.4em] text-white/40 mb-12 font-bold">Verified Chronicles</h2>
            <div className="space-y-12">
              {[1, 2].map((_, i) => (
                <div key={i} className="border-b border-white/5 pb-12">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10" />
                      <div>
                        <span className="text-sm font-bold block">Explorer #{120 + i}</span>
                        <span className="text-[10px] text-white/40 uppercase tracking-widest">Verified Voyager</span>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(s => <Star key={s} size={10} className="fill-white" />)}
                    </div>
                  </div>
                  <p className="text-white/60 font-light italic leading-loose">
                    "The integration of AI into the room's biometric systems was flawless. Waking up to the simulated Mars sunrise in the heart of Tokyo was a highlight. StayFinder X truly curated a stay that felt like stepping 50 years into the future."
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs uppercase tracking-[0.4em] text-white/40 mb-6 font-bold">The Experience</h2>
            <p className="text-2xl font-light leading-relaxed text-white/80">
              {hotel.description}
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="luxury-card p-8 bg-white/5 border-white/5 h-full">
              <h3 className="text-xs uppercase tracking-widest mb-6 font-bold flex items-center gap-2">
                <ShieldCheck size={14} className="text-white" />
                Futuristic Amenities
              </h3>
              <ul className="space-y-4">
                {hotel.futuristicFeatures.map(f => (
                  <li key={f} className="text-sm text-white/60 flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-white" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="luxury-card p-8 bg-white/5 border-white/5 h-full">
              <h3 className="text-xs uppercase tracking-widest mb-6 font-bold">Resort Features</h3>
              <div className="grid grid-cols-2 gap-4">
                {hotel.amenities.map(a => (
                  <div key={a} className="flex items-center gap-2 text-xs text-white/40">
                    {a.toLowerCase().includes('wifi') && <Wifi size={14} />}
                    {a.toLowerCase().includes('spa') && <Waves size={14} />}
                    {a.toLowerCase().includes('cinema') && <Moon size={14} />}
                    {a.toLowerCase().includes('garden') && <Coffee size={14} />}
                    {a}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="relative">
          <div className="sticky top-32 p-8 luxury-card border-white/10 shadow-2xl">
            <div className="flex justify-between items-center mb-10">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 block mb-1">Standard Rate</span>
                <span className="text-xs line-through opacity-30 text-white block mb-1">$1,420</span>
                <span className="text-4xl font-light italic serif text-white">${hotel.pricePerNight}<span className="text-sm italic opacity-40 font-sans not-italic ml-1">/night</span></span>
              </div>
              <div className="flex items-center gap-1 bg-gold/10 px-4 py-2 rounded-full border border-gold/20">
                <Star size={14} className="fill-gold text-gold" />
                <span className="font-bold text-sm text-gold">{hotel.rating}</span>
              </div>
            </div>

            <div className="space-y-6 mb-10">
              <h3 className="text-[10px] uppercase tracking-[0.22em] opacity-40 font-bold">Stay Interval</h3>
              <div className="grid grid-cols-2 gap-px bg-white/10 border border-white/10">
                <div className="p-4 bg-black">
                  <span className="text-[9px] uppercase tracking-tighter text-white/30 block mb-1">Check In</span>
                  <div className="flex items-center gap-2 text-sm font-light">
                    <Calendar size={14} className="text-gold" /> {format(new Date(), 'Dec 14, 2026')}
                  </div>
                </div>
                <div className="p-4 bg-black">
                  <span className="text-[9px] uppercase tracking-tighter text-white/30 block mb-1">Check Out</span>
                  <div className="flex items-center gap-2 text-sm font-light">
                    <Calendar size={14} className="text-gold" /> {format(addDays(new Date(), 7), 'Dec 21, 2026')}
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={handleBookNow}
              disabled={isBooking}
              className="luxury-button-primary w-full py-5"
            >
              <AnimatePresence mode="wait">
                {bookingStatus === 'idle' && (
                  <motion.div key="idle" exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2">
                    Reserve Experience <ArrowRight size={16} />
                  </motion.div>
                )}
                {bookingStatus === 'processing' && (
                  <motion.div key="processing" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex items-center gap-2">
                    Securing Node...
                  </motion.div>
                )}
                {bookingStatus === 'success' && (
                  <motion.div key="success" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex items-center gap-2">
                    Confirmed <Lock size={14} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
            <p className="text-[10px] text-center text-white/30 uppercase tracking-widest mt-6">
              Encrypted transaction via Quantum Stripe
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
