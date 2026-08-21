import { validateEmail, validateName } from '../validation.js';

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

export class UserService {
  private users: Map<string, User> = new Map();

  createUser(email: string, name: string): User {
    console.log(`[UserService] Creating user: ${email}`);
    validateEmail(email);
    validateName(name);

    const id = crypto.randomUUID();
    const user: User = {
      id,
      email,
      name,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  getUser(id: string): User | undefined {
    return this.users.get(id);
  }
}
