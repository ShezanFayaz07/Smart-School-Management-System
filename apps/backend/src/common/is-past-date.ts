import { registerDecorator, ValidationOptions } from 'class-validator';

/** Accepts a real calendar date (YYYY-MM-DD, optional time part) that is not in the future. */
export function IsPastDate(options?: ValidationOptions) {
  return (target: object, propertyName: string): void => {
    registerDecorator({
      name: 'isPastDate',
      target: target.constructor,
      propertyName,
      options: {
        message: `${propertyName} must be a real date that is not in the future`,
        ...options,
      },
      validator: {
        validate(value: unknown): boolean {
          if (typeof value !== 'string') return false;
          const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
          if (!match) return false;
          const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
          const date = new Date(Date.UTC(year, month - 1, day));
          const real =
            date.getUTCFullYear() === year &&
            date.getUTCMonth() === month - 1 &&
            date.getUTCDate() === day;
          return real && date.getTime() <= Date.now();
        },
      },
    });
  };
}
