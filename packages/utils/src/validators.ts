export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidURL(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function isValidJSON(str: string): boolean {
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
}

export function isNumber(value: unknown): value is number {
  return typeof value === 'number' && !isNaN(value);
}

export function isString(value: unknown): value is string {
  return typeof value === 'string';
}

export function isBoolean(value: unknown): value is boolean {
  return typeof value === 'boolean';
}

export function isFunction(value: unknown): value is Function {
  return typeof value === 'function';
}

export function isArray(value: unknown): value is any[] {
  return Array.isArray(value);
}

export function isDate(value: unknown): value is Date {
  return value instanceof Date && !isNaN(value.getTime());
}

export function isPromise(value: unknown): value is Promise<any> {
  return value instanceof Promise || (
    isObject(value) && isFunction((value as any).then)
  );
}

export function isObject(value: unknown): value is Record<string, any> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isNil(value: unknown): value is null | undefined {
  return value === null || value === undefined;
}

export function isDefined<T>(value: T | undefined | null): value is T {
  return value !== null && value !== undefined;
}

export function isEmptyString(value: unknown): boolean {
  return isString(value) && value.trim() === '';
}

export function isPositiveNumber(value: unknown): boolean {
  return isNumber(value) && value > 0;
}

export function isNonNegativeNumber(value: unknown): boolean {
  return isNumber(value) && value >= 0;
}

export function isInteger(value: unknown): boolean {
  return isNumber(value) && Number.isInteger(value);
}

export function isInRange(
  value: number,
  min: number,
  max: number
): boolean {
  return value >= min && value <= max;
}

export function hasLength(
  value: string | any[],
  min: number,
  max?: number
): boolean {
  const length = value.length;
  if (max !== undefined) {
    return length >= min && length <= max;
  }
  return length >= min;
}

export function matchesPattern(value: string, pattern: RegExp): boolean {
  return pattern.test(value);
}
