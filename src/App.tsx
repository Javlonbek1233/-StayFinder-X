import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Hero, HotelCard } from './components/Common';
import { Navbar } from './components/Navbar';
import { HotelMap } from './components/HotelMap';
import { HotelDetails } from './components/HotelDetails';
import { AIConcierge } from './components/AIConcierge';
import { MOCK_HOTELS } from './data/mockHotels';

function Dashboard() {
  return (
    <div className="relative">
      <Hero />
      <div className="max-w-7xl mx-auto px-8 py-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-xs uppercase tracking-[0.4em] text-white/40 mb-6 font-bold">Curated Selections</h2>
            <h3 className="text-5xl md:text-7xl font-light italic serif tracking-tighter leading-none">
              COLLECTIONS <span className="font-bold text-white/20 not-italic ml-2">2026</span>
            </h3>
          </div>
          <p className="text-white/30 text-sm max-w-xs leading-relaxed italic border-l border-gold/30 pl-6">
            Each selection in our portfolio undergoes rigorous architectural and technological vetting to ensure a stay that feels decades ahead.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_HOTELS.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="relative bg-black min-h-screen">
        <Navbar />
        
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/map" element={<HotelMap />} />
            <Route path="/hotel/:id" element={<HotelDetails />} />
            <Route path="/planner" element={
              <div className="h-screen flex items-center justify-center p-12 text-center">
                <div className="max-w-md">
                   <h2 className="text-3xl font-light text-glow mb-4 uppercase tracking-tighter">AI EXPEDITION PLANNER</h2>
                   <p className="text-white/40 leading-relaxed italic text-sm">
                     Access our premium AI concierge. Navigate to the Sparkles icon on your right to initiate a request.
                   </p>
                </div>
              </div>
            } />
          </Routes>
        </AnimatePresence>

        <AIConcierge />
        
        <footer className="border-t border-white/5 p-12 mt-20">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
             <span className="text-xl font-light tracking-tighter uppercase">StayFinder <span className="font-bold">X</span></span>
             <div className="flex gap-12 text-[10px] uppercase tracking-[0.2em] text-white/20">
                <a href="#" className="hover:text-white transition-colors">Privacy Paradigm</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Vector</a>
                <a href="#" className="hover:text-white transition-colors">Neural Hub</a>
             </div>
             <span className="text-[10px] text-white/10 uppercase tracking-widest">© 2026 STAYFINDER X. ALL RIGHTS RESERVED.</span>
          </div>
        </footer>
      </div>
    </Router>
  );
}
