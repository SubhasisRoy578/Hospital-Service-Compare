import { prisma } from '../database/prisma';

export class ReviewRepository {
  create(data: { userId: string; hospitalId: string; rating: number; comment?: string }) {
    return prisma.review.create({ data });
  }

  listByHospital(hospitalId: string, page: number, limit: number) {
    return prisma.review.findMany({
      where: { hospitalId },
      skip: (page - 1) * limit,
      take: limit,
      include: { user: { select: { name: true } } },
      orderBy: { createdAt: 'desc' }
    });
  }
}

