import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useAdvancedMarkerRef } from '@vis.gl/react-google-maps';
import { useState } from 'react';
import { Hotel } from '../types';
import { MOCK_HOTELS } from '../data/mockHotels';
import { Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

const MapMarker = ({ hotel }: { hotel: Hotel }) => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: hotel.location.lat, lng: hotel.location.lng }}
        onClick={() => setIsOpen(true)}
      >
        <div className="bg-black border border-white/40 px-2 py-1 rounded-full text-[10px] font-bold text-white shadow-xl hover:scale-110 transition-transform">
          ${hotel.pricePerNight}
        </div>
      </AdvancedMarker>

      {isOpen && (
        <InfoWindow anchor={marker} onCloseClick={() => setIsOpen(false)}>
          <div className="flex flex-col p-1 text-black max-w-[200px]">
            <img 
              src={hotel.images[0]} 
              className="w-full h-24 object-cover rounded mb-2" 
              alt={hotel.name}
              referrerPolicy="no-referrer"
            />
            <h4 className="font-bold text-sm leading-tight mb-1">{hotel.name}</h4>
            <div className="flex items-center gap-1 text-[10px] text-zinc-500 mb-2">
              <Star size={10} className="fill-zinc-800 text-zinc-800" />
              {hotel.rating} · {hotel.location.city}
            </div>
            <Link 
              to={`/hotel/${hotel.id}`} 
              className="mt-1 flex items-center justify-between text-[10px] uppercase font-bold tracking-widest text-black group"
            >
              Explore <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const HotelMap = () => {
  if (!hasValidKey) {
    return (
      <div className="h-screen flex items-center justify-center p-12 text-center bg-zinc-950">
        <div className="max-w-md">
          <h2 className="text-2xl font-light mb-4 text-glow">MAP ACCESS REQUIRED</h2>
          <p className="text-white/40 text-sm mb-8 leading-relaxed italic">
            To unlock the StayFinder X discovery grid, please configure your Google Maps API Key in the application secrets.
          </p>
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-left">
            <ol className="text-xs space-y-3 text-white/60 list-decimal list-inside">
              <li>Open Settings (⚙️) on the top-right</li>
              <li>Select <span className="text-white font-bold">Secrets</span></li>
              <li>Add key: <code className="bg-white/10 px-1 py-0.5 rounded">GOOGLE_MAPS_PLATFORM_KEY</code></li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full relative pt-24 pb-6 px-6">
      <div className="w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
        <APIProvider apiKey={API_KEY} version="weekly">
          <Map
            defaultCenter={{ lat: 20, lng: 0 }}
            defaultZoom={2}
            mapId="STAYFINDER_MAP_ID"
            colorScheme="DARK"
            disableDefaultUI={true}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          >
            {MOCK_HOTELS.map(hotel => (
              <MapMarker key={hotel.id} hotel={hotel} />
            ))}
          </Map>
        </APIProvider>
      </div>
    </div>
  );
};
