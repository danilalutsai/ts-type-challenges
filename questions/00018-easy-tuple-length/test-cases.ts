import type { Equal, Expect } from '@type-challenges/utils'

type Length<T extends readonly unknown[]> = T['length'];

type Test1 = Length<typeof spaceY>;
type Test2 = Length<typeof spaceX>;

const tesla = ['tesla', 'model 3', 'model X', 'model Y'] as const

const spaceX = ['FALCON 9', 'FALCON HEAVY', 'DRAGON', 'STARSHIP', 'HUMAN SPACEFLIGHT'] as const
const spaceY = ['FALCON 9', 'FALCON HEAVY', 'DRAGON', 'STARSHIP', 'HUMAN SPACEFLIGHT']

type cases = [
  Expect<Equal<Length<typeof tesla>, 4>>,
  Expect<Equal<Length<typeof spaceX>, 5>>,
  // @ts-expect-error
  Length<5>,
  // @ts-expect-error
  Length<'hello world'>,
]
