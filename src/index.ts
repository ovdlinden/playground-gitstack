import { UserService } from './services/user.js';

const userService = new UserService();

console.log('Git Stack Demo Application');
console.log('==========================\n');

const user = userService.createUser('demo@example.com', 'Demo User');
console.log('Created user:', user);
