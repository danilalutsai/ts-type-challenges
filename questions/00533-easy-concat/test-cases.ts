import type { Equal, Expect } from '@type-challenges/utils';

const tuple = [1] as const;

type Concat<T extends readonly unknown[], U extends readonly unknown[]> = [...T, ...U];

function concat(a: unknown[], b: unknown[]) {
  return [...a, ...b];
}

console.log(concat([1, 2, 3], [4, 5, 6]));

type cases = [
  Expect<Equal<Concat<[], []>, []>>,
  Expect<Equal<Concat<[], [1]>, [1]>>,
  Expect<Equal<Concat<typeof tuple, typeof tuple>, [1, 1]>>,
  Expect<Equal<Concat<[1, 2], [3, 4]>, [1, 2, 3, 4]>>,
  Expect<Equal<Concat<['1', 2, '3'], [false, boolean, '4']>, ['1', 2, '3', false, boolean, '4']>>,
];

// @ts-expect-error
type error = Concat<null, undefined>;
