import { Injectable, NotFoundException } from '@nestjs/common';
import { DataStore } from '../../shared/data-store';

type GoogleHospital = {
  id: string;
  name: string;
  address: string;
  phone: string;
  lat: number;
  lng: number;
  rating?: number;
};

@Injectable()
export class CatalogService {
  constructor(private readonly store: DataStore) {}

  async search(type: string, location: string, lat?: number, lng?: number) {
    const userPoint = await this.findUserPoint(location, lat, lng);
    const googleHospitals = await this.findGoogleHospitals(userPoint.lat, userPoint.lng);

    if (googleHospitals.length) {
      return googleHospitals.map((hospital, index) => {
        const price = this.estimatedPrice(type, hospital.rating ?? 4.2, index);
        return {
          id: `google:${hospital.id}:${this.cleanServiceType(type)}`,
          hospitalId: hospital.id,
          serviceType: this.cleanServiceType(type),
          basePrice: price,
          currency: 'USD',
          hospital: {
            id: hospital.id,
            name: hospital.name,
            address: hospital.address,
            phone: hospital.phone,
            lat: hospital.lat,
            lng: hospital.lng,
            ratings: hospital.rating ?? 4.2
          },
          distanceKm: this.distanceKm(userPoint.lat, userPoint.lng, hospital.lat, hospital.lng),
          availableSlots: this.availability(`google:${hospital.id}:${this.cleanServiceType(type)}`).slice(0, 3),
          priceNow: this.applyPricingRules(price, new Date()),
          insuranceCovered: this.cleanServiceType(type) !== 'Cosmetic',
          mapProvider: 'google-maps'
        };
      });
    }

    return this.store.services
      .filter((service) => this.matchesSearch(service.serviceType, type))
      .map((service) => {
        const hospital = this.store.hospitals.find((item) => item.id === service.hospitalId);
        const distanceKm = hospital ? this.distanceKm(userPoint.lat, userPoint.lng, hospital.lat, hospital.lng) : 999;
        const availableSlots = this.availability(service.id).slice(0, 3);
        return {
          ...service,
          hospital,
          distanceKm,
          availableSlots,
          priceNow: this.applyPricingRules(service.basePrice, new Date()),
          insuranceCovered: service.serviceType !== 'Cosmetic',
          mapProvider: process.env.GOOGLE_MAPS_API_KEY ? 'google-maps' : 'openstreetmap-fallback'
        };
      })
      .sort((a, b) => a.distanceKm - b.distanceKm || a.priceNow - b.priceNow)
      .slice(0, 5);
  }

  availability(id: string) {
    if (!id.startsWith('google:')) {
      this.requireService(id);
    }
    const today = new Date();
    return Array.from({ length: 14 }).map((_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() + index);
      return {
        date: date.toISOString().slice(0, 10),
        slotsAvailable: Math.max(0, 8 - (index % 5)),
        slots: ['09:00', '10:30', '13:00', '15:30'].filter((_, slotIndex) => slotIndex <= index % 4)
      };
    });
  }

  priceHistory(id: string) {
    this.requireService(id);
    return this.store.priceHistory.filter((row) => row.serviceId === id);
  }

  compare(serviceIds: string[]) {
    return serviceIds.map((id) => {
      const service = this.requireService(id);
      return {
        serviceId: id,
        serviceType: service.serviceType,
        price: this.applyPricingRules(service.basePrice, new Date()),
        bulkDiscountPrice: this.bulkDiscount(service.basePrice, serviceIds.length)
      };
    });
  }

  private requireService(id: string) {
    const service = this.store.services.find((item) => item.id === id);
    if (!service) throw new NotFoundException('Service was not found.');
    return service;
  }

  private applyPricingRules(basePrice: number, date: Date) {
    const weekend = [0, 6].includes(date.getDay());
    const demand = date.getHours() >= 9 && date.getHours() <= 12 ? 1.12 : 1;
    return Number((basePrice * demand * (weekend ? 0.95 : 1)).toFixed(2));
  }

  private bulkDiscount(basePrice: number, count: number) {
    const discount = count >= 3 ? 0.9 : 1;
    return Number((basePrice * discount).toFixed(2));
  }

  private matchesSearch(serviceType: string, search: string) {
    const cleanSearch = (search || '').toLowerCase();
    const cleanType = serviceType.toLowerCase();
    return cleanType.includes(cleanSearch) || cleanSearch.includes(cleanType) || cleanSearch.includes(cleanType.replace('-', ''));
  }

  private async findUserPoint(location: string, lat?: number, lng?: number) {
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      return { lat: lat as number, lng: lng as number };
    }

    if (process.env.GOOGLE_MAPS_API_KEY && location) {
      try {
        const url = new URL('https://maps.googleapis.com/maps/api/geocode/json');
        url.searchParams.set('address', location);
        url.searchParams.set('key', process.env.GOOGLE_MAPS_API_KEY);
        const response = await fetch(url);
        const body = await response.json();
        const point = body.results?.[0]?.geometry?.location;
        if (point) return { lat: point.lat, lng: point.lng };
      } catch {
        // If Google Maps fails, the app still works with the sample map area.
      }
    }

    return { lat: 40.7168, lng: -74.006 };
  }

  private async findGoogleHospitals(lat: number, lng: number): Promise<GoogleHospital[]> {
    const key = process.env.GOOGLE_MAPS_API_KEY;
    if (!key) return [];

    try {
      const response = await fetch('https://places.googleapis.com/v1/places:searchNearby', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': key,
          'X-Goog-FieldMask':
            'places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.nationalPhoneNumber,places.internationalPhoneNumber'
        },
        body: JSON.stringify({
          includedTypes: ['hospital'],
          maxResultCount: 5,
          rankPreference: 'DISTANCE',
          locationRestriction: {
            circle: {
              center: { latitude: lat, longitude: lng },
              radius: 10000
            }
          }
        })
      });

      if (!response.ok) return [];
      const body = await response.json();
      return (body.places ?? []).slice(0, 5).map((place: any): GoogleHospital => ({
        id: place.id,
        name: place.displayName?.text ?? 'Hospital',
        address: place.formattedAddress ?? 'Address not available',
        phone: place.nationalPhoneNumber ?? place.internationalPhoneNumber ?? 'Phone not available',
        lat: place.location?.latitude,
        lng: place.location?.longitude,
        rating: place.rating
      })).filter((place: any) => Number.isFinite(place.lat) && Number.isFinite(place.lng));
    } catch {
      return [];
    }
  }

  private cleanServiceType(search: string) {
    const value = (search || '').toLowerCase();
    if (value.includes('x-ray') || value.includes('xray')) return 'X-Ray';
    if (value.includes('blood')) return 'Blood Test';
    if (value.includes('mri')) return 'MRI';
    return search || 'Hospital Service';
  }

  private estimatedPrice(search: string, rating: number, index: number) {
    const service = this.cleanServiceType(search);
    const base = service === 'MRI' ? 430 : service === 'X-Ray' ? 85 : 36;
    const ratingAdjustment = rating >= 4.6 ? 1.08 : rating < 4.2 ? 0.95 : 1;
    const distanceAdjustment = 1 + index * 0.02;
    return Number((base * ratingAdjustment * distanceAdjustment).toFixed(2));
  }

  private distanceKm(lat1: number, lng1: number, lat2: number, lng2: number) {
    const toRad = (value: number) => (value * Math.PI) / 180;
    const earthKm = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return Number((earthKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1));
  }
}
