import type { Equal, Expect } from '@type-challenges/utils';

type Length<T extends readonly unknown[]> = T['length'];

function length<T>(list: readonly unknown[]): number {
  return list.length;
}

const tesla = ['tesla', 'model 3', 'model X', 'model Y'] as const;

const spaceX = ['FALCON 9', 'FALCON HEAVY', 'DRAGON', 'STARSHIP', 'HUMAN SPACEFLIGHT'] as const;
const spaceY = ['FALCON 9', 'FALCON HEAVY', 'DRAGON', 'STARSHIP', 'HUMAN SPACEFLIGHT'];

type X = Length<typeof spaceX>;
type Y = Length<typeof spaceY>;

type cases = [
  Expect<Equal<Length<typeof tesla>, 4>>,
  Expect<Equal<Length<typeof spaceX>, 5>>,
  Expect<Equal<Length<typeof spaceY>, number>>,

  // @ts-expect-error
  Length<5>,
  // @ts-expect-error
  Length<'hello world'>,
];
