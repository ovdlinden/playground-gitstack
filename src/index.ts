import { UserService } from './services/user.js';
import { NotificationService } from './services/notification.js';

const userService = new UserService();
const notificationService = new NotificationService();

console.log('Git Stack Demo Application');
console.log('==========================\n');

const user = userService.createUser('demo@example.com', 'Demo User');
console.log('Created user:', user);

const welcome = notificationService.sendWelcome(user);
console.log('Sent notification:', welcome);
