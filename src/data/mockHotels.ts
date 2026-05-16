import { Hotel } from '../types';

export const MOCK_HOTELS: Hotel[] = [
  {
    id: "h1",
    name: "Nebula Heights",
    description: "A gravity-defying architectural marvel set in the heart of Neo-Tokyo. Experience the zenith of luxury with 360° panoramic views and holographic personal concierges.",
    location: {
      lat: 35.6762,
      lng: 139.6503,
      city: "Tokyo",
      country: "Japan",
      address: "1-1-1 Nishi-Shinjuku, Shinjuku City"
    },
    pricePerNight: 1200,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80"
    ],
    amenities: ["Quantum Wi-Fi", "Zero-G Spa", "Holographic Cinema"],
    futuristicFeatures: ["AI Sleep Optimization", "Gesture-Controlled Room", "Biometric Access"]
  },
  {
    id: "h2",
    name: "Aetheria Bali",
    description: "Where bioluminescence meets traditional luxury. A sustainable futuristic retreat nestled between tropical rainforests and crystalline shores.",
    location: {
      lat: -8.4095,
      lng: 115.1889,
      city: "Ubud",
      country: "Indonesia",
      address: "Jalan Raya Sanggingan, Ubud"
    },
    pricePerNight: 850,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80"
    ],
    amenities: ["Bioluminescent Pool", "Organic Synth-Garden", "Eco-Glass Pods"],
    futuristicFeatures: ["Self-Sufficient Power", "Smart Water Recycling", "Drone Delivery Service"]
  },
  {
    id: "h3",
    name: "Lunar Oasis",
    description: "A desert sanctuary inspired by extra-terrestrial colonies. Minimalist design, stark contrasts, and absolute silence in the heart of the Sahara.",
    location: {
      lat: 24.3216,
      lng: 12.8765,
      city: "Saharan Oasis",
      country: "Algeria",
      address: "District Zero, Oasis Prime"
    },
    pricePerNight: 1500,
    rating: 5.0,
    images: [
      "https://images.unsplash.com/photo-1449156059431-787c1be17d18?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600&q=80"
    ],
    amenities: ["Oxygen-Rich Pods", "Sand-Proof Infrastructure", "Star-Mapping Observatory"],
    futuristicFeatures: ["Thermal Adaptation Suits", "Deep Space Telescope Access", "Silent Levitation Shuttles"]
  }
];
