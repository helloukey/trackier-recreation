import { describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { easeOut, useCountUp } from '../../src/hooks/useCountUp.js';

vi.mock('../../src/hooks/useReducedMotion.js', () => ({ useReducedMotion: () => true }));

describe('useCountUp (FR-024)', () => {
  it('easing ends exactly at 1', () => {
    expect(easeOut(0)).toBe(0);
    expect(easeOut(1)).toBe(1);
  });
  it('shows the final value immediately under reduced motion', () => {
    const { result } = renderHook(() => useCountUp(1500));
    expect(result.current[1]).toBe(1500);
  });
});
