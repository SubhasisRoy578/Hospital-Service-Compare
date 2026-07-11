import { Injectable, NotFoundException } from '@nestjs/common';
import { DataStore } from '../../shared/data-store';

@Injectable()
export class HospitalService {
  constructor(private readonly store: DataStore) {}

  nearby(lat: number, lng: number, radiusKm: number) {
    return this.store.hospitals
      .map((hospital) => ({ ...hospital, distanceKm: this.distanceKm(lat, lng, hospital.lat, hospital.lng) }))
      .filter((hospital) => hospital.distanceKm <= radiusKm)
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }

  details(id: string) {
    const hospital = this.store.hospitals.find((item) => item.id === id);
    if (!hospital) throw new NotFoundException('Hospital was not found.');
    return {
      ...hospital,
      mapProvider: process.env.GOOGLE_MAPS_API_KEY ? 'google-maps' : 'openstreetmap',
      weightedScore: this.weightedScore(id)
    };
  }

  services(id: string) {
    return this.store.services.filter((service) => service.hospitalId === id).map((service) => ({
      ...service,
      priceNow: this.dynamicPrice(service.basePrice, new Date())
    }));
  }

  ratings(id: string) {
    return {
      items: this.store.ratings.filter((rating) => rating.hospitalId === id),
      weightedScore: this.weightedScore(id)
    };
  }

  private weightedScore(hospitalId: string) {
    const ratings = this.store.ratings.filter((rating) => rating.hospitalId === hospitalId);
    if (!ratings.length) return 0;
    const total = ratings.reduce((sum, rating) => sum + rating.score, 0);
    const base = total / ratings.length;
    return Number((base * 0.8 + ratings.length * 0.05).toFixed(2));
  }

  private dynamicPrice(basePrice: number, date: Date) {
    const busyHour = date.getHours() >= 9 && date.getHours() <= 12;
    return Number((basePrice * (busyHour ? 1.1 : 1)).toFixed(2));
  }

  private distanceKm(lat1: number, lng1: number, lat2: number, lng2: number) {
    const toRad = (value: number) => (value * Math.PI) / 180;
    const earthKm = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return Number((earthKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2));
  }
}

