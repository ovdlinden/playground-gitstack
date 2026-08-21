import { UserService } from './services/user.js';
import { NotificationService } from './services/notification.js';
import { ValidationError } from './validation.js';

const userService = new UserService();
const notificationService = new NotificationService();

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export function createUserEndpoint(
  email: string,
  name: string
): ApiResponse<{ userId: string }> {
  try {
    const user = userService.createUser(email, name);
    notificationService.sendWelcome(user);
    return { success: true, data: { userId: user.id } };
  } catch (err) {
    if (err instanceof ValidationError) {
      return { success: false, error: `${err.field}: ${err.message}` };
    }
    return { success: false, error: 'Internal error' };
  }
}

export function getUserEndpoint(id: string): ApiResponse<{ email: string; name: string }> {
  const user = userService.getUser(id);
  if (!user) {
    return { success: false, error: 'User not found' };
  }
  return { success: true, data: { email: user.email, name: user.name } };
}

export function getNotificationsEndpoint(
  userId: string
): ApiResponse<{ count: number }> {
  const notifications = notificationService.getNotificationsForUser(userId);
  return { success: true, data: { count: notifications.length } };
}
