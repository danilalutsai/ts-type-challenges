import type { Equal, Expect } from '@type-challenges/utils';

/*
*
* If we have a type which is a wrapped type like Promise,
* how can we get the type which is inside the wrapped type?
*
* For example: if we have `Promise<ExampleType>` how to get ExampleType?
*
*/

type MyAwaited<T> = T extends PromiseLike<infer U> ? MyAwaited<U> : T;

type ItemOf<T> = T extends (infer Item)[] ? Item : never;
type A = ItemOf<string[]>;

type Test<T> = MyAwaited<Promise<T>>; // string

type X = Promise<string>;
type Y = Promise<{ field: number }>;
type Z = Promise<Promise<string | number>>;
type Z1 = Promise<Promise<Promise<string | boolean>>>;
type T = { then: (onfulfilled: (arg: number) => any) => any };

type cases = [
  Expect<Equal<MyAwaited<X>, string>>,
  Expect<Equal<MyAwaited<Y>, { field: number }>>,
  Expect<Equal<MyAwaited<Z>, string | number>>,
  Expect<Equal<MyAwaited<Z1>, string | boolean>>,
  Expect<Equal<MyAwaited<T>, number>>,
];
