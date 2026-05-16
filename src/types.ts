export interface Hotel {
  id: string;
  name: string;
  description: string;
  location: {
    lat: number;
    lng: number;
    city: string;
    country: string;
    address: string;
  };
  pricePerNight: number;
  rating: number;
  images: string[];
  amenities: string[];
  futuristicFeatures: string[];
}

export interface Booking {
  id: string;
  hotelId: string;
  userId: string;
  checkIn: string;
  checkOut: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Review {
  id: string;
  hotelId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}
