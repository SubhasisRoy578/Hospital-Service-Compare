import { env } from '../config/env';
import { logger } from '../utils/logger';

export type GoogleHospital = {
  googlePlaceId: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  rating?: number;
  photoUrl?: string;
  phone?: string;
  openNow?: boolean;
};

export class GoogleMapsService {
  async findNearbyHospitals(input: { lat?: number; lng?: number; query: string }): Promise<GoogleHospital[]> {
    if (!env.GOOGLE_MAPS_API_KEY || input.lat === undefined || input.lng === undefined) return [];

    try {
      const response = await fetch(`${env.GOOGLE_MAPS_BASE_URL}/places:searchNearby`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': env.GOOGLE_MAPS_API_KEY,
          'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.photos,places.nationalPhoneNumber,places.currentOpeningHours'
        },
        body: JSON.stringify({
          includedTypes: ['hospital'],
          maxResultCount: 10,
          rankPreference: 'DISTANCE',
          locationRestriction: { circle: { center: { latitude: input.lat, longitude: input.lng }, radius: 15000 } }
        })
      });
      if (!response.ok) return [];
      const body = await response.json();
      return (body.places ?? []).map((place: any) => ({
        googlePlaceId: place.id,
        name: place.displayName?.text ?? 'Hospital',
        address: place.formattedAddress ?? '',
        lat: place.location?.latitude,
        lng: place.location?.longitude,
        rating: place.rating,
        phone: place.nationalPhoneNumber,
        openNow: place.currentOpeningHours?.openNow
      })).filter((place: GoogleHospital) => Number.isFinite(place.lat) && Number.isFinite(place.lng));
    } catch (error) {
      logger.warn({ error }, 'Google Maps search failed');
      return [];
    }
  }

  distanceKm(from: { lat?: number; lng?: number }, to: { lat: number; lng: number }) {
    if (from.lat === undefined || from.lng === undefined) return undefined;
    const toRad = (value: number) => (value * Math.PI) / 180;
    const earthKm = 6371;
    const dLat = toRad(to.lat - from.lat);
    const dLng = toRad(to.lng - from.lng);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.sin(dLng / 2) ** 2;
    return Number((earthKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2));
  }

  travelTime(distanceKm?: number) {
    if (!distanceKm) return 'Not available';
    return `${Math.max(4, Math.round(distanceKm * 4))} min`;
  }
}

