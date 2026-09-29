import { describe, it, expect } from 'vitest';
import { sum } from './sum.js';

describe('sum', () => {
  it('additionne deux nombres positifs', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('gère les nombres négatifs', () => {
    expect(sum(-2, 5)).toBe(3);
  });
});
