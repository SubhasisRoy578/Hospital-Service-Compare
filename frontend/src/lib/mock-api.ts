import type { HealthcareService, Hospital, SearchFilters, SortKey } from '../types/healthcare';

const services: HealthcareService[] = [
  { id: 'svc-mri', name: 'MRI Scan', category: 'Scan', keywords: ['mri', 'mri near me', 'mri price'] },
  { id: 'svc-xray', name: 'X-Ray', category: 'Scan', keywords: ['x-ray', 'xray', 'x ray near me'] },
  { id: 'svc-blood', name: 'Blood Test', category: 'Medical Test', keywords: ['blood test', 'cbc', 'full body blood test'] },
  { id: 'svc-kidney', name: 'Kidney Stone Surgery', category: 'Surgery', keywords: ['kidney stone surgery', 'kidney operation'] },
  { id: 'svc-diabetes', name: 'Diabetes Diagnosis', category: 'Diagnosis', keywords: ['diabetes diagnosis', 'sugar test'] },
  { id: 'svc-heart', name: 'Heart Checkup', category: 'Consultation', keywords: ['heart checkup', 'cardiology consultation'] },
  { id: 'svc-eye', name: 'Eye Operation', category: 'Surgery', keywords: ['eye operation', 'cataract surgery'] },
  { id: 'svc-ct', name: 'CT Scan', category: 'Scan', keywords: ['ct scan', 'ct scan near me'] }
];

const hospitals: Hospital[] = [
  {
    id: 'apollo-city',
    name: 'Apollo City Hospital',
    type: 'Multi-specialty',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=80',
    address: 'MG Road Medical District',
    distanceKm: 2.1,
    rating: 4.8,
    reviewCount: 2840,
    price: 92,
    waitingTime: '12 min',
    estimatedTravelTime: '9 min',
    availableSlots: ['Today 11:30 AM', 'Today 2:15 PM', 'Tomorrow 9:00 AM'],
    isOpen: true,
    services: ['MRI Scan', 'X-Ray', 'Blood Test', 'Heart Checkup', 'CT Scan'],
    departments: ['Radiology', 'Pathology', 'Cardiology', 'Emergency'],
    facilities: ['ICU', 'Digital Radiology', 'Pharmacy', 'Parking'],
    insuranceAccepted: ['Aetna', 'United Health', 'Blue Cross'],
    emergency: true,
    open24x7: true,
    wheelchairAccessible: true,
    equipment: ['3T MRI', '128-slice CT', 'Digital X-Ray'],
    doctors: [
      { name: 'Dr. Meera Shah', specialty: 'Radiology', experience: '14 years' },
      { name: 'Dr. Arjun Rao', specialty: 'Internal Medicine', experience: '11 years' }
    ]
  },
  {
    id: 'practo-diagnostics',
    name: 'Practo Prime Diagnostics',
    type: 'Diagnostics',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80',
    address: 'Green Park Health Avenue',
    distanceKm: 1.4,
    rating: 4.6,
    reviewCount: 1670,
    price: 78,
    waitingTime: '18 min',
    estimatedTravelTime: '6 min',
    availableSlots: ['Today 12:00 PM', 'Today 4:30 PM', 'Tomorrow 8:30 AM'],
    isOpen: true,
    services: ['X-Ray', 'Blood Test', 'Diabetes Diagnosis', 'CT Scan'],
    departments: ['Radiology', 'Pathology', 'Preventive Care'],
    facilities: ['Home Sample Pickup', 'Digital Reports', 'Parking'],
    insuranceAccepted: ['Blue Cross', 'Cigna'],
    emergency: false,
    open24x7: false,
    wheelchairAccessible: true,
    equipment: ['Digital X-Ray', 'Automated Analyzers', 'CT Scanner'],
    doctors: [{ name: 'Dr. Nisha Kapoor', specialty: 'Pathology', experience: '9 years' }]
  },
  {
    id: 'careplus-surgical',
    name: 'CarePlus Surgical Centre',
    type: 'Surgical Center',
    image: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=900&q=80',
    address: 'Central Surgery Complex',
    distanceKm: 3.8,
    rating: 4.7,
    reviewCount: 980,
    price: 1320,
    waitingTime: '35 min',
    estimatedTravelTime: '18 min',
    availableSlots: ['Tomorrow 10:00 AM', 'Tomorrow 5:00 PM', 'Friday 1:30 PM'],
    isOpen: true,
    services: ['Kidney Stone Surgery', 'Eye Operation', 'Consultation'],
    departments: ['Urology', 'Ophthalmology', 'Anesthesia'],
    facilities: ['Modular OT', 'Recovery Suite', 'Insurance Desk'],
    insuranceAccepted: ['Aetna', 'Cigna', 'United Health'],
    emergency: true,
    open24x7: true,
    wheelchairAccessible: true,
    equipment: ['Laser Lithotripsy', 'Phaco System', 'Endoscopy Suite'],
    doctors: [
      { name: 'Dr. Farhan Ali', specialty: 'Urology', experience: '16 years' },
      { name: 'Dr. Kavya Menon', specialty: 'Ophthalmology', experience: '13 years' }
    ]
  },
  {
    id: 'northstar-medical',
    name: 'NorthStar Medical Centre',
    type: 'Multi-specialty',
    image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&w=900&q=80',
    address: 'Lake View Road',
    distanceKm: 4.5,
    rating: 4.4,
    reviewCount: 1240,
    price: 104,
    waitingTime: '22 min',
    estimatedTravelTime: '21 min',
    availableSlots: ['Today 5:15 PM', 'Tomorrow 10:45 AM', 'Tomorrow 3:00 PM'],
    isOpen: false,
    services: ['MRI Scan', 'Blood Test', 'Heart Checkup', 'Diabetes Diagnosis'],
    departments: ['Radiology', 'Cardiology', 'Endocrinology'],
    facilities: ['Cath Lab', 'Day Care', 'Cafeteria'],
    insuranceAccepted: ['United Health'],
    emergency: false,
    open24x7: false,
    wheelchairAccessible: true,
    equipment: ['1.5T MRI', 'Echo Machine', 'Lab Automation'],
    doctors: [{ name: 'Dr. Isha Verma', specialty: 'Cardiology', experience: '12 years' }]
  },
  {
    id: 'clearview-eye',
    name: 'ClearView Eye Institute',
    type: 'Specialty Clinic',
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=900&q=80',
    address: 'South Point Clinic Lane',
    distanceKm: 2.9,
    rating: 4.9,
    reviewCount: 760,
    price: 890,
    waitingTime: '9 min',
    estimatedTravelTime: '13 min',
    availableSlots: ['Today 3:30 PM', 'Tomorrow 9:30 AM', 'Thursday 11:00 AM'],
    isOpen: true,
    services: ['Eye Operation', 'Consultation', 'Diabetes Diagnosis'],
    departments: ['Ophthalmology', 'Retina Care'],
    facilities: ['Laser Suite', 'Optical Store', 'Accessible Entry'],
    insuranceAccepted: ['Blue Cross', 'Cigna'],
    emergency: false,
    open24x7: false,
    wheelchairAccessible: true,
    equipment: ['Femtosecond Laser', 'OCT Scanner', 'Phaco System'],
    doctors: [{ name: 'Dr. Rhea Thomas', specialty: 'Ophthalmology', experience: '15 years' }]
  }
];

const wait = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getPopularSearches() {
  await wait(120);
  return ['MRI near me', 'Blood test', 'Kidney stone surgery', 'CT Scan', 'Diabetes diagnosis', 'Heart checkup', 'Eye operation'];
}

export async function getServices() {
  await wait(160);
  return services;
}

export async function searchHospitals(query: string, filters?: Partial<SearchFilters>, sort: SortKey = 'Best Value') {
  await wait(520);
  const normalized = query.toLowerCase();
  const matchedServices = services
    .filter((service) => service.name.toLowerCase().includes(normalized) || service.keywords.some((keyword) => normalized.includes(keyword) || keyword.includes(normalized)))
    .map((service) => service.name);
  const serviceNames = matchedServices.length ? matchedServices : services.map((service) => service.name);

  let results = hospitals.filter((hospital) => hospital.services.some((service) => serviceNames.includes(service)));

  const distance = filters?.distance;
  const priceRange = filters?.priceRange;
  const rating = filters?.rating;

  if (distance) results = results.filter((hospital) => hospital.distanceKm <= distance);
  if (priceRange) results = results.filter((hospital) => hospital.price >= priceRange[0] && hospital.price <= priceRange[1]);
  if (filters?.hospitalType && filters.hospitalType !== 'All') results = results.filter((hospital) => hospital.type === filters.hospitalType);
  if (rating) results = results.filter((hospital) => hospital.rating >= rating);
  if (filters?.emergency) results = results.filter((hospital) => hospital.emergency);
  if (filters?.open24x7) results = results.filter((hospital) => hospital.open24x7);
  if (filters?.insurance) results = results.filter((hospital) => hospital.insuranceAccepted.length > 0);
  if (filters?.wheelchairAccessible) results = results.filter((hospital) => hospital.wheelchairAccessible);

  return sortHospitals(results, sort);
}

export async function getHospitalById(id: string) {
  await wait(280);
  return hospitals.find((hospital) => hospital.id === id) ?? hospitals[0];
}

export async function getSavedDashboard() {
  await wait(350);
  return {
    savedHospitals: hospitals.slice(0, 3),
    savedSearches: ['MRI near me', 'Heart checkup', 'Blood test'],
    bookings: [
      { id: 'BK-1042', hospital: 'Apollo City Hospital', service: 'MRI Scan', time: 'Today 2:15 PM', status: 'Confirmed' },
      { id: 'BK-1039', hospital: 'Practo Prime Diagnostics', service: 'Blood Test', time: 'Yesterday 9:00 AM', status: 'Completed' }
    ],
    notifications: ['Your MRI slot is confirmed.', 'New lower price found for Blood Test.'],
    profile: { name: 'Patient User', email: 'patient@example.com', phone: '+1 555 010 1000' },
    preferences: ['Wheelchair accessible', 'Insurance accepted', 'Morning slots']
  };
}

export async function getAdminMetrics() {
  await wait(320);
  return {
    hospitals: hospitals.length,
    users: 18420,
    bookings: 4260,
    pendingVerification: 12,
    revenue: '$482K',
    reports: ['Pricing variance report', 'Hospital verification report', 'Booking conversion report']
  };
}

function sortHospitals(items: Hospital[], sort: SortKey) {
  const copy = [...items];
  if (sort === 'Cheapest') return copy.sort((a, b) => a.price - b.price);
  if (sort === 'Nearest') return copy.sort((a, b) => a.distanceKm - b.distanceKm);
  if (sort === 'Highest Rated') return copy.sort((a, b) => b.rating - a.rating);
  if (sort === 'Earliest Appointment') return copy.sort((a, b) => a.waitingTime.localeCompare(b.waitingTime));
  return copy.sort((a, b) => b.rating / b.price - a.rating / a.price);
}
