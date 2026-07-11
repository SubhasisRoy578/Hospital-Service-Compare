import { Request, Response } from 'express';
import { NotificationService } from '../services/notification.service';
import { ok } from '../utils/api-response';

export class NotificationController {
  constructor(private readonly notifications = new NotificationService()) {}

  list = async (req: Request, res: Response) => ok(res, await this.notifications.listNotifications(req.user!.id));
}

