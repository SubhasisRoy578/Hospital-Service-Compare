import { Prisma } from '@prisma/client';
import { prisma } from '../database/prisma';

export class HospitalRepository {
  findById(id: string) {
    return prisma.hospital.findUnique({
      where: { id },
      include: this.includeDetails()
    });
  }

  searchByService(serviceIds: string[], filters: { maxPrice?: number; minRating?: number; open24x7?: boolean; emergency?: boolean; wheelchairAccessible?: boolean; page: number; limit: number }) {
    const where: Prisma.HospitalWhereInput = {
      services: {
        some: {
          serviceId: { in: serviceIds },
          isAvailable: true,
          ...(filters.maxPrice ? { price: { lte: filters.maxPrice } } : {})
        }
      },
      ...(filters.minRating ? { googleRating: { gte: filters.minRating } } : {}),
      ...(filters.open24x7 !== undefined ? { open24x7: filters.open24x7 } : {}),
      ...(filters.emergency !== undefined ? { emergency: filters.emergency } : {}),
      ...(filters.wheelchairAccessible !== undefined ? { wheelchairAccessible: filters.wheelchairAccessible } : {})
    };

    return prisma.hospital.findMany({
      where,
      skip: (filters.page - 1) * filters.limit,
      take: filters.limit,
      include: this.includeDetails()
    });
  }

  countByService(serviceIds: string[]) {
    return prisma.hospital.count({ where: { services: { some: { serviceId: { in: serviceIds } } } } });
  }

  list(page: number, limit: number) {
    return prisma.hospital.findMany({ skip: (page - 1) * limit, take: limit, include: this.includeDetails(), orderBy: { name: 'asc' } });
  }

  private includeDetails() {
    return {
      services: { include: { service: true, slots: { where: { isActive: true }, orderBy: { startsAt: 'asc' }, take: 3 } } },
      doctors: true,
      equipment: { include: { equipment: true } },
      facilities: { include: { facility: true } },
      insurance: { include: { insurance: true } },
      reviews: true
    } satisfies Prisma.HospitalInclude;
  }
}

