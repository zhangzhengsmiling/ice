import { SwitchCase } from './SwitchCase';
import { compose } from './compose';
import { curry } from './curry';

describe('SwitchCase', () => {
  it('maps conditions to results', () => {
    const result = SwitchCase.of<string, number>()
      .case('a', 1)
      .case('b', 2)
      .switch('b');
    expect(result).toBe(2);
  });

  it('returns undefined for an unknown condition', () => {
    const result = SwitchCase.of<string, number>().case('a', 1).switch('c');
    expect(result).toBeUndefined();
  });

  it('does not mutate the original instance', () => {
    const base = SwitchCase.of<string, number>().case('a', 1);
    const extended = base.case('b', 2);
    expect(base.switch('b')).toBeUndefined();
    expect(extended.switch('b')).toBe(2);
  });
});

describe('compose', () => {
  it('composes functions from right to left', () => {
    const add1 = (n: number) => n + 1;
    const double = (n: number) => n * 2;
    const fn = compose<number, number>(add1, double);
    expect(fn(2)).toBe(5);
  });

  it('ignores non-function values', () => {
    const fn = compose<number, number>((n: number) => n + 1, null as unknown);
    expect(fn(1)).toBe(2);
  });
});

describe('curry', () => {
  it('applies collected arguments before the new ones', () => {
    const add = (a: unknown, b: unknown) => (a as number) + (b as number);
    const add1 = curry<number>(add, 1);
    expect(add1(2)).toBe(3);
  });
});
