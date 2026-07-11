import { Injectable } from '@nestjs/common';

@Injectable()
export class MlService {
  private readonly baseUrl = process.env.ML_SERVICE_URL ?? 'http://localhost:8000';

  async waitTime(hospitalId: string, service: string) {
    return this.fetchOrFallback(`/predict/wait-time?hospitalId=${hospitalId}&service=${service}`, { minutes: 22, modelVersion: 'fallback' });
  }

  async price(serviceId: string, datetime: string) {
    return this.fetchOrFallback(`/predict/price?serviceId=${serviceId}&datetime=${datetime}`, { price: 120, modelVersion: 'fallback' });
  }

  async recommend(userId: string) {
    return this.fetchOrFallback(`/recommend/hospitals?userId=${userId}`, { hospitalIds: ['h1', 'h2'], modelVersion: 'fallback' });
  }

  async demand(hospitalId: string) {
    return this.fetchOrFallback(`/forecast/demand?hospitalId=${hospitalId}`, { next7Days: [11, 13, 10, 16, 14, 9, 8], modelVersion: 'fallback' });
  }

  private async fetchOrFallback(path: string, fallback: unknown) {
    try {
      const response = await fetch(`${this.baseUrl}${path}`);
      if (!response.ok) return fallback;
      return response.json();
    } catch {
      return fallback;
    }
  }
}

