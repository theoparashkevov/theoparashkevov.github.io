import { describe, expect, it } from 'vitest';
import { getJourney, sortJourney } from '../src/components/about/data';

describe('sortJourney', () => {
  const steps = getJourney('en');
  const pinned = steps.filter((step) => step.pinned);

  it('every journey step has a sortable date range', () => {
    for (const step of steps) {
      expect(Number.isInteger(step.start)).toBe(true);
      if (step.end !== undefined) expect(step.end).toBeGreaterThanOrEqual(step.start);
    }
  });

  it('exactly one step is pinned (the primary current role)', () => {
    expect(pinned).toHaveLength(1);
    expect(pinned[0].end).toBeUndefined();
  });

  it('newest first: pinned role leads, the rest by descending start year', () => {
    const sorted = sortJourney(steps, 'newest');
    expect(sorted[0].pinned).toBe(true);
    const rest = sorted.slice(1);
    for (let i = 1; i < rest.length; i++) {
      const prev = rest[i - 1];
      const curr = rest[i];
      expect(prev.start).toBeGreaterThanOrEqual(curr.start);
      if (prev.start === curr.start) {
        expect(prev.end ?? Infinity).toBeGreaterThanOrEqual(curr.end ?? Infinity);
      }
    }
  });

  it('newest first: the most recent consulting role follows the pinned role', () => {
    const sorted = sortJourney(steps, 'newest');
    const maxStart = Math.max(...steps.filter((step) => !step.pinned).map((step) => step.start));
    expect(sorted[1].start).toBe(maxStart);
  });

  it('oldest first: ascending start years, pinning ignored', () => {
    const sorted = sortJourney(steps, 'oldest');
    expect(sorted[0].start).toBe(Math.min(...steps.map((step) => step.start)));
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i - 1].start).toBeLessThanOrEqual(sorted[i].start);
    }
  });

  it('keeps the original relative order for steps with identical dates', () => {
    const sorted = sortJourney(steps, 'newest');
    const interns = sorted.filter((step) => step.start === 2019 && step.end === 2020);
    const original = steps.filter((step) => step.start === 2019 && step.end === 2020);
    expect(interns).toEqual(original);
  });

  it('does not mutate the input', () => {
    const before = [...steps];
    sortJourney(steps, 'newest');
    expect(steps).toEqual(before);
  });
});
