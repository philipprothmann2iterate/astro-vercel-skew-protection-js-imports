/**
 * Shared utility module — imported by multiple Vue components to force
 * Vite code-splitting into a shared chunk.
 */

const LABELS: Record<string, string> = {
  count: 'Current count',
  greeting: 'Hello from shared module',
  status: 'Active',
};

export function formatNumber(n: number): string {
  return `[shared] ${LABELS.count}: ${n.toLocaleString('en-US')}`;
}

export function getGreeting(name: string): string {
  return `${LABELS.greeting}, ${name}!`;
}

export function getStatus(active: boolean): string {
  return active ? LABELS.status : 'Inactive';
}

export function range(start: number, end: number): number[] {
  const result: number[] = [];
  for (let i = start; i <= end; i++) {
    result.push(i);
  }
  return result;
}

export function sum(numbers: number[]): number {
  return numbers.reduce((acc, n) => acc + n, 0);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
