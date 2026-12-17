import type { Equal, Expect } from '@type-challenges/utils';

function myExclude(all: unknown[], remove: unknown[]) {
  return all.filter(piece => remove.includes(piece));
}

type MyExclude<T, U> = any;

type Test = MyExclude<'a' | 'b' | 'c', 'a'>;

type cases = [
  Expect<Equal<MyExclude<'a' | 'b' | 'c', 'a'>, 'b' | 'c'>>,
  Expect<Equal<MyExclude<'a' | 'b' | 'c', 'a' | 'b'>, 'c'>>,
  Expect<Equal<MyExclude<string | number | (() => void), Function>, string | number>>,
];
