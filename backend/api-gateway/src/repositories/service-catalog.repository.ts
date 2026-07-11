import { ServiceCategory } from '@prisma/client';
import { prisma } from '../database/prisma';

export class ServiceCatalogRepository {
  list() {
    return prisma.healthcareService.findMany({ orderBy: { name: 'asc' } });
  }

  findMatching(query: string) {
    const normalized = query.toLowerCase();
    return prisma.healthcareService.findMany({
      where: {
        OR: [
          { name: { contains: normalized, mode: 'insensitive' } },
          { normalizedName: { contains: normalized, mode: 'insensitive' } },
          { synonyms: { hasSome: [normalized] } }
        ]
      }
    });
  }

  findByCategory(category: ServiceCategory) {
    return prisma.healthcareService.findMany({ where: { category } });
  }
}

