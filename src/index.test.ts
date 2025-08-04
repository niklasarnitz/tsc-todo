import { test, expect } from 'bun:test';
import { greet, add } from './index';

test('greet function', () => {
  expect(greet('World')).toBe('Hello, World!');
  expect(greet('Bun')).toBe('Hello, Bun!');
});

test('add function', () => {
  expect(add(2, 3)).toBe(5);
  expect(add(-1, 1)).toBe(0);
  expect(add(0, 0)).toBe(0);
});
