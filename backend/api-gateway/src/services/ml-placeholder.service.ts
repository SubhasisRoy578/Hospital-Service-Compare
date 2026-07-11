export interface PredictionEngine {
  predictPrice(input: { basePrice: number; demandScore: number }): Promise<number>;
  predictWaitingTime(input: { bookedSlots: number; capacity: number }): Promise<string>;
  recommendationScore(input: { rating: number; price: number; distanceKm?: number }): Promise<number>;
  forecastDemand(input: { hospitalId: string; serviceId: string }): Promise<number[]>;
}

export class MlPlaceholderService implements PredictionEngine {
  async predictPrice(input: { basePrice: number; demandScore: number }) {
    return Number((input.basePrice * (1 + input.demandScore * 0.05)).toFixed(2));
  }

  async predictWaitingTime(input: { bookedSlots: number; capacity: number }) {
    const ratio = input.capacity ? input.bookedSlots / input.capacity : 0;
    return `${Math.round(8 + ratio * 35)} min`;
  }

  async recommendationScore(input: { rating: number; price: number; distanceKm?: number }) {
    const distance = input.distanceKm ?? 5;
    return Number(((input.rating * 20) - input.price / 100 - distance * 2).toFixed(2));
  }

  async forecastDemand() {
    return [12, 14, 17, 16, 18, 11, 10];
  }
}

