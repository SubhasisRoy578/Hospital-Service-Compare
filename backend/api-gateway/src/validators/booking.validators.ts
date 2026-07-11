import { z } from 'zod';

export const createBookingSchema = z.object({
  body: z.object({
    hospitalServiceId: z.string().uuid(),
    slotId: z.string().uuid()
  })
});

