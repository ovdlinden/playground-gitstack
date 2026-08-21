import type { User } from './user.js';

export interface Notification {
  id: string;
  userId: string;
  type: 'welcome' | 'reminder' | 'alert';
  message: string;
  sentAt: Date;
}

export class NotificationService {
  private notifications: Notification[] = [];

  sendWelcome(user: User): Notification {
    const notification: Notification = {
      id: crypto.randomUUID(),
      userId: user.id,
      type: 'welcome',
      message: `Welcome to the platform, ${user.name}!`,
      sentAt: new Date(),
    };
    this.notifications.push(notification);
    console.log(`[Notification] Sent welcome to ${user.email}`);
    return notification;
  }

  getNotificationsForUser(userId: string): Notification[] {
    return this.notifications.filter((n) => n.userId === userId);
  }
}
