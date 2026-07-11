import { Role } from '@prisma/client';
import { prisma } from '../database/prisma';

export class UserRepository {
  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  }

  findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  }

  create(data: { name: string; email: string; phone?: string; passwordHash: string; role?: Role }) {
    return prisma.user.create({ data: { ...data, role: data.role ?? Role.USER } });
  }

  list(page: number, limit: number) {
    return prisma.user.findMany({ skip: (page - 1) * limit, take: limit, orderBy: { createdAt: 'desc' } });
  }
}

