import { MlPlaceholderService } from './ml-placeholder.service';

export class PricingService {
  constructor(private readonly ml = new MlPlaceholderService()) {}

  async estimate(input: { basePrice: number; demandScore?: number; insurance?: string }) {
    const predictedPrice = await this.ml.predictPrice({ basePrice: input.basePrice, demandScore: input.demandScore ?? 1 });
    return {
      basePrice: input.basePrice,
      predictedPrice,
      insuranceApplied: Boolean(input.insurance),
      estimatedPatientPay: input.insurance ? Number((predictedPrice * 0.25).toFixed(2)) : predictedPrice
    };
  }
}

