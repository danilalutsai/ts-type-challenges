import type { Equal, Expect } from '@type-challenges/utils';

const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const;
const tupleNumber = [1, 2, 3, 4] as const;
const sym1 = Symbol(1);
const sym2 = Symbol(2);
const tupleSymbol = [sym1, sym2] as const;
const tupleMix = [1, '2', 3, '4', sym1] as const;

// Built in type -> string | number | symbol
declare type PropertyKey = string | number | symbol;

function tupleToObject(list: readonly PropertyKey[]) {
  let result: Record<PropertyKey, PropertyKey> = {};
  for (const item in list) {
    result[item] = item;
  }
  return result;
}

// Real life code -> all together
function tupleToObjectReal<T extends readonly PropertyKey[]>(list: T): TupleToObject<T> {
  const result: Record<PropertyKey, PropertyKey> = {};
  for (const item of list) {
    result[item] = item;
  }
  return result as TupleToObject<T>;
}

const result = tupleToObjectReal(['tesla', 'model 3', 'model X', 'model Y']);
console.log(result);
console.log(result.banana);
console.log(result.tesla);
console.log(result['model 3']);

type TupleToObject<T extends readonly PropertyKey[]> = {
  [K in T[number]]: K
};

type Test = TupleToObject<typeof tuple>;

type cases = [
  Expect<Equal<TupleToObject<typeof tuple>, { 'tesla': 'tesla'; 'model 3': 'model 3'; 'model X': 'model X'; 'model Y': 'model Y' }>>,
  Expect<Equal<TupleToObject<typeof tupleNumber>, { 1: 1; 2: 2; 3: 3; 4: 4 }>>,
  Expect<Equal<TupleToObject<typeof tupleSymbol>, { [sym1]: typeof sym1; [sym2]: typeof sym2 }>>,
  Expect<Equal<TupleToObject<typeof tupleMix>, { 1: 1; '2': '2'; 3: 3; '4': '4'; [sym1]: typeof sym1 }>>,
];

// @ts-expect-error
type error = TupleToObject<[[1, 2], {}]>;
