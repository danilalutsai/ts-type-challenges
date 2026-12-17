import type { Equal, Expect } from '@type-challenges/utils';

type Test1 = Pick<Todo, 'title'>;
type Test2 = MyPick<Todo, 'title' | 'completed'>;

interface Todo {
  title: string;
  description: string;
  completed: boolean;
}

type Includes<T extends readonly any[], U> =
  T extends [infer First, ...infer Rest]
    ? Equal<First, U> extends true
      ? true
      : Includes<Rest, U>
    : false;

type Test = Includes<['Kars', 'Esidisi', 'Wamuu', 'Santana'], 'Kars'>;

type MyPick<T, K extends keyof T> = {
  [Key in K]: T[Key]
};

type List = ['Tesla', 'Mercedes'];
