import { Router } from 'express';
import { authRouter } from './auth.routes';
import { searchRouter } from './search.routes';
import { hospitalRouter } from './hospital.routes';
import { bookingRouter } from './booking.routes';
import { reviewRouter } from './review.routes';
import { pricingRouter } from './pricing.routes';
import { notificationRouter } from './notification.routes';
import { adminRouter } from './admin.routes';
import { hospitalDashboardRouter } from './hospital-dashboard.routes';
import { mlRouter } from './ml.routes';

export const apiRouter = Router();

apiRouter.get('/health', (_req, res) => res.json({ success: true, data: { status: 'ok', service: 'healthcare-api' } }));
apiRouter.use('/auth', authRouter);
apiRouter.use('/search', searchRouter);
apiRouter.use('/hospitals', hospitalRouter);
apiRouter.use('/bookings', bookingRouter);
apiRouter.use('/reviews', reviewRouter);
apiRouter.use('/pricing', pricingRouter);
apiRouter.use('/notifications', notificationRouter);
apiRouter.use('/admin', adminRouter);
apiRouter.use('/hospital-dashboard', hospitalDashboardRouter);
apiRouter.use('/ml', mlRouter);

