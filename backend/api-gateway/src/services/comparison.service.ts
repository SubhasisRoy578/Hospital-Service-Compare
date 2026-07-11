import { HospitalRepository } from '../repositories/hospital.repository';
import { GoogleMapsService } from './google-maps.service';
import { HealthcareSearchEngineService } from './healthcare-search-engine.service';
import { MlPlaceholderService } from './ml-placeholder.service';

type SearchInput = {
  q: string;
  lat?: number;
  lng?: number;
  sortBy: 'nearest' | 'cheapest' | 'highest-rated' | 'earliest-slot' | 'best-value';
  distanceKm?: number;
  minRating?: number;
  maxPrice?: number;
  open24x7?: boolean;
  emergency?: boolean;
  wheelchairAccessible?: boolean;
  page: number;
  limit: number;
};

export class ComparisonService {
  constructor(
    private readonly engine = new HealthcareSearchEngineService(),
    private readonly hospitals = new HospitalRepository(),
    private readonly maps = new GoogleMapsService(),
    private readonly ml = new MlPlaceholderService()
  ) {}

  async search(input: SearchInput) {
    const analyzed = await this.engine.analyze(input.q);
    const [dbHospitals, googleHospitals, total] = await Promise.all([
      this.hospitals.searchByService(analyzed.serviceIds, input),
      this.maps.findNearbyHospitals({ lat: input.lat, lng: input.lng, query: analyzed.searchTerm }),
      this.hospitals.countByService(analyzed.serviceIds)
    ]);

    const googleByName = new Map(googleHospitals.map((hospital) => [hospital.name.toLowerCase(), hospital]));
    const results = await Promise.all(dbHospitals.map(async (hospital) => {
      const google = googleByName.get(hospital.name.toLowerCase());
      const matchedService = hospital.services.find((item) => analyzed.serviceIds.includes(item.serviceId)) ?? hospital.services[0];
      const firstSlot = matchedService?.slots[0];
      const distanceKm = this.maps.distanceKm({ lat: input.lat, lng: input.lng }, { lat: google?.lat ?? hospital.lat, lng: google?.lng ?? hospital.lng });
      const rating = google?.rating ?? hospital.googleRating ?? this.averageRating(hospital.reviews);
      const price = Number(matchedService?.price ?? 0);
      const recommendationScore = await this.ml.recommendationScore({ rating, price, distanceKm });

      return {
        hospital: {
          id: hospital.id,
          name: google?.name ?? hospital.name,
          type: hospital.type,
          address: google?.address ?? hospital.address,
          phone: google?.phone ?? hospital.phone,
          coordinates: { lat: google?.lat ?? hospital.lat, lng: google?.lng ?? hospital.lng },
          rating,
          photoUrl: hospital.photoUrl,
          openNow: google?.openNow ?? hospital.open24x7,
          verified: hospital.isVerified
        },
        service: {
          id: matchedService?.service.id,
          hospitalServiceId: matchedService?.id,
          name: matchedService?.service.name,
          category: analyzed.category,
          department: analyzed.department,
          equipment: analyzed.equipment,
          price
        },
        distanceKm,
        travelTime: this.maps.travelTime(distanceKm),
        availability: firstSlot ? { slotId: firstSlot.id, startsAt: firstSlot.startsAt, remaining: firstSlot.capacity - firstSlot.bookedCount } : null,
        facilities: hospital.facilities.map((item) => item.facility.name),
        equipment: hospital.equipment.map((item) => item.equipment.name),
        insurance: hospital.insurance.map((item) => item.insurance.name),
        emergency: hospital.emergency,
        open24x7: hospital.open24x7,
        wheelchairAccessible: hospital.wheelchairAccessible,
        recommendationScore
      };
    }));

    return {
      analyzedSearch: analyzed,
      results: this.sort(results, input.sortBy),
      total
    };
  }

  private averageRating(reviews: { rating: number }[]) {
    if (!reviews.length) return 4.2;
    return Number((reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1));
  }

  private sort(items: any[], sortBy: SearchInput['sortBy']) {
    const copy = [...items];
    if (sortBy === 'nearest') return copy.sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));
    if (sortBy === 'cheapest') return copy.sort((a, b) => a.service.price - b.service.price);
    if (sortBy === 'highest-rated') return copy.sort((a, b) => b.hospital.rating - a.hospital.rating);
    if (sortBy === 'earliest-slot') return copy.sort((a, b) => String(a.availability?.startsAt ?? '').localeCompare(String(b.availability?.startsAt ?? '')));
    return copy.sort((a, b) => b.recommendationScore - a.recommendationScore);
  }
}

