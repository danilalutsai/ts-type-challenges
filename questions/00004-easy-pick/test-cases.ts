import type { Equal, Expect } from '@type-challenges/utils';

type MyPick<T, K extends keyof T> = {
  [Key in K]: T[Key]
};

type Test1 = MyPick<Todo, 'title'>;
type Test2 = MyPick<Todo, 'title' | 'completed'>;

type cases = [
  Expect<Equal<Expected1, MyPick<Todo, 'title'>>>,
  Expect<Equal<Expected2, MyPick<Todo, 'title' | 'completed'>>>,
  // @ts-expect-error
  MyPick<Todo, 'title' | 'completed' | 'invalid'>, // Error
];

interface Todo {
  title: string;
  description: string;
  completed: boolean;
}

interface Expected1 {
  title: string;
}

interface Expected2 {
  title: string;
  completed: boolean;
}

const example: MyPick<Todo, 'title' | 'completed'> = {
  title: 'abc',
  completed: false,
};

console.log(example);
