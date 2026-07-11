export type ServiceCategory = 'Medical Test' | 'Scan' | 'Surgery' | 'Diagnosis' | 'Consultation';

export type HealthcareService = {
  id: string;
  name: string;
  category: ServiceCategory;
  keywords: string[];
};

export type Hospital = {
  id: string;
  name: string;
  type: 'Multi-specialty' | 'Diagnostics' | 'Specialty Clinic' | 'Surgical Center';
  image: string;
  address: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  price: number;
  waitingTime: string;
  estimatedTravelTime: string;
  availableSlots: string[];
  isOpen: boolean;
  services: string[];
  departments: string[];
  facilities: string[];
  insuranceAccepted: string[];
  emergency: boolean;
  open24x7: boolean;
  wheelchairAccessible: boolean;
  equipment: string[];
  doctors: Array<{ name: string; specialty: string; experience: string }>;
};

export type SearchFilters = {
  distance: number;
  priceRange: [number, number];
  hospitalType: string;
  rating: number;
  emergency: boolean;
  open24x7: boolean;
  insurance: boolean;
  wheelchairAccessible: boolean;
};

export type SortKey = 'Best Value' | 'Cheapest' | 'Nearest' | 'Highest Rated' | 'Earliest Appointment';

