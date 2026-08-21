export class ValidationError extends Error {
  constructor(
    message: string,
    public readonly field: string
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}

export function validateEmail(email: string): void {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new ValidationError('Invalid email format', 'email');
  }
}

export function validateName(name: string): void {
  if (name.length < 2) {
    throw new ValidationError('Name must be at least 2 characters', 'name');
  }
  if (name.length > 100) {
    throw new ValidationError('Name must be at most 100 characters', 'name');
  }
}
