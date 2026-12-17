import type { Equal, Expect } from '@type-challenges/utils';

function foo(arg1: string, arg2: number): void {}
function bar(arg1: boolean, arg2: { a: 'A' }): void {}
function baz(): void {}

type MyParameters<T extends (...args: any[]) => any> =
  T extends (...args: infer P) => any ? P : never;

type cases = [
  Expect<Equal<MyParameters<typeof foo>, [string, number]>>,
  Expect<Equal<MyParameters<typeof bar>, [boolean, { a: 'A' }]>>,
  Expect<Equal<MyParameters<typeof baz>, []>>,
];

/**
 * Obtain the parameters of a function type in a tuple
 */
type Parameters<T extends (...args: any) => any> =
T extends (...args: infer P) => any ? P : never;

type casesBuiltIn = [
  Expect<Equal<Parameters<typeof foo>, [string, number]>>,
  Expect<Equal<Parameters<typeof bar>, [boolean, { a: 'A' }]>>,
  Expect<Equal<Parameters<typeof baz>, []>>,
];
