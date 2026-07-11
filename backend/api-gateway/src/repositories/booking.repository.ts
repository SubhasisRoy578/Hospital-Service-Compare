import { BookingStatus, Prisma } from '@prisma/client';
import { prisma } from '../database/prisma';

export class BookingRepository {
  findSlot(slotId: string) {
    return prisma.appointmentSlot.findUnique({ where: { id: slotId } });
  }

  create(data: { userId: string; hospitalServiceId: string; slotId: string; confirmationCode: string }) {
    return prisma.$transaction(async (tx) => {
      const slot = await tx.appointmentSlot.findUnique({ where: { id: data.slotId } });
      if (!slot || !slot.isActive || slot.bookedCount >= slot.capacity) {
        throw new Error('Slot is not available.');
      }
      await tx.appointmentSlot.update({ where: { id: data.slotId }, data: { bookedCount: { increment: 1 } } });
      return tx.booking.create({ data, include: { hospitalService: { include: { hospital: true, service: true } }, slot: true } });
    });
  }

  listForUser(userId: string, page: number, limit: number) {
    return prisma.booking.findMany({
      where: { userId },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { hospitalService: { include: { hospital: true, service: true } }, slot: true }
    });
  }

  updateStatus(id: string, status: BookingStatus) {
    return prisma.booking.update({ where: { id }, data: { status } });
  }

  listForHospital(hospitalId: string, page: number, limit: number) {
    return prisma.booking.findMany({
      where: { hospitalService: { hospitalId } },
      skip: (page - 1) * limit,
      take: limit,
      include: { user: true, hospitalService: { include: { service: true } }, slot: true },
      orderBy: { createdAt: 'desc' }
    });
  }
}

