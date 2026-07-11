import { Injectable } from '@nestjs/common';

export type Hospital = {
  id: string;
  name: string;
  address: string;
  phone: string;
  lat: number;
  lng: number;
  ratings: number;
};

export type HospitalServiceItem = {
  id: string;
  hospitalId: string;
  serviceType: string;
  basePrice: number;
  currency: string;
};

export type Booking = {
  id: string;
  userId: string;
  serviceId: string;
  slotTime: string;
  status: 'confirmed' | 'cancelled' | 'waiting' | 'rescheduled';
  qrCode?: string;
};

export type User = {
  id: string;
  email: string;
  phone?: string;
  passwordHash: string;
  role: string;
};

@Injectable()
export class DataStore {
  users: User[] = [{ id: 'demo-user', email: 'demo@example.com', phone: '+15550001000', passwordHash: '$2b$10$0QX1qHh7v2GfKz7jJ8f4geU9DcdAgO2Sx1M7eSA48Y3dq9HPTEoAa', role: 'patient' }];

  hospitals: Hospital[] = [
    { id: 'h1', name: 'City Care Hospital', address: '100 Main Street', phone: '+1 555 010 1001', lat: 40.7128, lng: -74.006, ratings: 4.6 },
    { id: 'h2', name: 'Metro Diagnostics', address: '200 Center Avenue', phone: '+1 555 010 1002', lat: 40.721, lng: -74.001, ratings: 4.3 },
    { id: 'h3', name: 'North Star Medical', address: '50 River Road', phone: '+1 555 010 1003', lat: 40.733, lng: -73.995, ratings: 4.8 },
    { id: 'h4', name: 'Green Valley Hospital', address: '18 Park Lane', phone: '+1 555 010 1004', lat: 40.706, lng: -74.012, ratings: 4.1 },
    { id: 'h5', name: 'Sunrise Imaging Center', address: '77 Lake Street', phone: '+1 555 010 1005', lat: 40.744, lng: -73.989, ratings: 4.7 },
    { id: 'h6', name: 'Care Plus Diagnostics', address: '12 Health Plaza', phone: '+1 555 010 1006', lat: 40.718, lng: -74.018, ratings: 4.4 }
  ];

  services: HospitalServiceItem[] = [
    { id: 's1', hospitalId: 'h1', serviceType: 'MRI', basePrice: 450, currency: 'USD' },
    { id: 's2', hospitalId: 'h1', serviceType: 'X-Ray', basePrice: 90, currency: 'USD' },
    { id: 's6', hospitalId: 'h1', serviceType: 'Blood Test', basePrice: 42, currency: 'USD' },
    { id: 's3', hospitalId: 'h2', serviceType: 'Blood Test', basePrice: 35, currency: 'USD' },
    { id: 's4', hospitalId: 'h2', serviceType: 'MRI', basePrice: 420, currency: 'USD' },
    { id: 's7', hospitalId: 'h2', serviceType: 'X-Ray', basePrice: 85, currency: 'USD' },
    { id: 's5', hospitalId: 'h3', serviceType: 'X-Ray', basePrice: 80, currency: 'USD' },
    { id: 's8', hospitalId: 'h3', serviceType: 'MRI', basePrice: 475, currency: 'USD' },
    { id: 's9', hospitalId: 'h3', serviceType: 'Blood Test', basePrice: 39, currency: 'USD' },
    { id: 's10', hospitalId: 'h4', serviceType: 'X-Ray', basePrice: 76, currency: 'USD' },
    { id: 's11', hospitalId: 'h4', serviceType: 'MRI', basePrice: 440, currency: 'USD' },
    { id: 's12', hospitalId: 'h4', serviceType: 'Blood Test', basePrice: 32, currency: 'USD' },
    { id: 's13', hospitalId: 'h5', serviceType: 'X-Ray', basePrice: 88, currency: 'USD' },
    { id: 's14', hospitalId: 'h5', serviceType: 'MRI', basePrice: 405, currency: 'USD' },
    { id: 's15', hospitalId: 'h5', serviceType: 'Blood Test', basePrice: 37, currency: 'USD' },
    { id: 's16', hospitalId: 'h6', serviceType: 'X-Ray', basePrice: 82, currency: 'USD' },
    { id: 's17', hospitalId: 'h6', serviceType: 'MRI', basePrice: 430, currency: 'USD' },
    { id: 's18', hospitalId: 'h6', serviceType: 'Blood Test', basePrice: 34, currency: 'USD' }
  ];

  bookings: Booking[] = [];

  priceHistory = [
    { serviceId: 's1', price: 450, timestamp: '2026-07-01T09:00:00Z' },
    { serviceId: 's1', price: 470, timestamp: '2026-07-02T09:00:00Z' },
    { serviceId: 's4', price: 420, timestamp: '2026-07-01T09:00:00Z' }
  ];

  ratings = [
    { id: 'r1', userId: 'demo-user', hospitalId: 'h1', score: 5, review: 'Clean and fast.' },
    { id: 'r2', userId: 'demo-user', hospitalId: 'h2', score: 4, review: 'Good price.' }
  ];
}
