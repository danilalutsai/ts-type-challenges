# Generic types cheatsheet

The examples show the tools, not the answers to the challenges.

## 1. Start here when you are stuck

1. Read the test cases. Write down: input is `...`, output is `...`.
2. Write it as a normal JS function first.
3. Translate each line using the table in section 2.
4. Ask: what kind of output do I need?

| I need to... | Tool | Section |
|---|---|---|
| Read one property or item | `T['key']`, `T[0]` | 4 |
| Get all keys of an object | `keyof T` | 4 |
| Get all items of a tuple as a union | `T[number]` | 4 |
| Build an object | `{ [K in ...]: ... }` | 5 |
| Make a choice (if / else) | `A extends B ? X : Y` | 6 |
| Filter a union | conditional type + `never` | 7 |
| Pull out a type hidden inside another | `infer` | 8 |
| Build or join tuples | `[...T, X]` | 9 |
| Loop over a tuple | recursion | 10 |
| Change or split a string | template literal types | 11 |

## 2. JavaScript to types

| JavaScript (values) | Types |
|---|---|
| `function f(x) { return ... }` | `type F<X> = ...` |
| `f(x)` | `F<X>` |
| `x: string` (rule for the input) | `X extends string` |
| `obj.key` or `obj['key']` | `Obj['key']` (brackets only) |
| `Object.keys(obj)` | `keyof Obj` |
| `for (const k of keys)` | `[K in Keys]` |
| `a ? b : c` | `A extends B ? X : Y` |
| `[...a, ...b]` | `[...A, ...B]` |
| `const [first, ...rest] = list` | `T extends [infer First, ...infer Rest]` |
| function calling itself | type using itself |

## 3. Values and types are two worlds

```ts
const car = { name: 'tesla', year: 2020 } // value
type Car = typeof car                     // type: { name: string; year: number }
type CarKeys = keyof typeof car           // 'name' | 'year'
```

- `typeof` turns a **value** into a type. `T` is already a type, so never write `typeof T`.
- `as const` keeps the exact values:

```ts
const a = ['x', 'y']          // string[]
const b = ['x', 'y'] as const // readonly ['x', 'y']
```

## 4. Reading from a type

```ts
type User = { name: string; age: number }
type Name = User['name']       // string
type Keys = keyof User         // 'name' | 'age'
type Values = User[keyof User] // string | number

type Colors = ['red', 'green']
type FirstColor = Colors[0]      // 'red'
type AnyColor = Colors[number]   // 'red' | 'green'
type Size = Colors['length']     // 2
```

For tuples, `keyof T` gives positions and array members (`'0'`, `'length'`, `'map'`...), **not the items**. For items use `T[number]`.

## 5. Mapped types: build an object

```ts
type User = { name: string; age: number }

type AllStrings = { [K in keyof User]: string }    // { name: string; age: string }
type Copy = { [K in keyof User]: User[K] }         // same as User
type Optional = { [K in keyof User]?: User[K] }    // every key optional
type FromUnion = { [K in 'a' | 'b']: K }           // { a: 'a'; b: 'b' }
```

Read `[K in Union]: Value` as: "for each K in the union, make a key K with this value".

| Modifier | Effect |
|---|---|
| `readonly [K in ...]` | add readonly |
| `-readonly [K in ...]` | remove readonly |
| `[K in ...]?` | make optional |
| `[K in ...]-?` | make required |
| `[K in ... as NewKey]` | rename the key (`as never` removes it) |

Do not forget the `{ }` around it.

## 6. The two jobs of `extends`

**Before the `=`: a rule for the input.** It does not change `T`.

```ts
type Wrap<T extends string> = { value: T }
type Ok = Wrap<'hi'> // { value: 'hi' }
// Wrap<123>         // error: 123 is not a string
```

**After the `=`: a question.** It always needs both `?` and `:`.

```ts
type IsString<T> = T extends string ? 'yes' : 'no'
type A = IsString<'hi'> // 'yes'
type B = IsString<42>   // 'no'
```

Read `A extends B` as "does A fit inside B?". `'hi'` fits inside `string`, but `string` does not fit inside `'hi'`.

Common rules:

| Rule | Meaning |
|---|---|
| `K extends keyof T` | K must be a key of T |
| `T extends readonly any[]` | T must be an array or tuple, readonly ones too |
| `T extends PropertyKey` | T can be an object key (`string \| number \| symbol`) |
| `T extends (...args: any[]) => any` | T must be a function |

## 7. Unions and `never`

`|` means "one of these". `never` means "nothing", so it disappears from a union:

```ts
type A = 'a' | never | 'b' // 'a' | 'b'
```

When `T` is a union, a conditional type checks **each member separately**:

```ts
type OnlyStrings<T> = T extends string ? T : never
type B = OnlyStrings<'a' | 1 | 'b'>
// 'a' -> 'a'
//  1  -> never (disappears)
// 'b' -> 'b'
// result: 'a' | 'b'
```

To check the whole union at once, wrap both sides: `[T] extends [string]`.

## 8. `infer`: pull a type out

`infer X` means "there is some type in this place, call it X". It only works after `extends` in a conditional type, and you can only use X in the `?` branch.

```ts
type ItemOf<T> = T extends (infer Item)[] ? Item : never
type A = ItemOf<string[]> // string

type InsideBox<T> = T extends { box: infer Inside } ? Inside : never
type B = InsideBox<{ box: number }> // number
```

Write the shape you expect, then put `infer X` where the part you want is.

| Shape | Finds |
|---|---|
| `(infer X)[]` | the item type |
| `[infer First, ...infer Rest]` | first item and the others |
| `[...infer Start, infer Last]` | last item and the others |
| `(...args: infer Args) => any` | function parameters |
| `(...args: any[]) => infer R` | function return type |
| `` `${infer First}${infer Rest}` `` | first letter and the rest |

For a `readonly` tuple, put `readonly` in the shape too: `T extends readonly [infer First, ...infer Rest]`.

## 9. Tuples: build and join

```ts
type T1 = [1, 2]
type AddInside = [...T1, 3] // [1, 2, 3]
type NoSpread = [T1, 3]     // [[1, 2], 3]
```

`...` opens the tuple. Without it you get a tuple inside a tuple.

## 10. Recursion: the loop of types

1. Take the first item.
2. Do something with it.
3. Call the type again with the rest.
4. Stop when the tuple is empty.

```ts
type Reverse<T extends any[]> =
  T extends [infer First, ...infer Rest]
    ? [...Reverse<Rest>, First] // do the work, then repeat with Rest
    : []                        // empty: stop

type A = Reverse<[1, 2, 3]> // [3, 2, 1]
```

To collect a result on the way, add an extra parameter with a default value:

```ts
type CountLetters<S extends string, Count extends any[] = []> =
  S extends `${string}${infer Rest}`
    ? CountLetters<Rest, [...Count, 1]>
    : Count['length']

type B = CountLetters<'cat'> // 3
```

This is also how you count: types have no `+`, so grow a tuple and read its `length`.

## 11. Strings

```ts
type Hello<Name extends string> = `Hello ${Name}`
type A = Hello<'Ana'> // 'Hello Ana'

type BeforeDash<S extends string> = S extends `${infer Left}-${string}` ? Left : S
type B = BeforeDash<'left-right'> // 'left'
```

Built in: `Uppercase<S>`, `Lowercase<S>`, `Capitalize<S>`, `Uncapitalize<S>`.

## 12. Comparing types

- `A extends B`: A **fits inside** B. `1 extends number` is true.
- `Equal<A, B>`: A and B are **exactly the same**. `Equal<1, number>` is `false`.

```ts
import type { Equal } from '@type-challenges/utils'

type Check<T> = Equal<T, string> extends true ? 'exactly string' : 'something else'
type A = Check<string> // 'exactly string'
type B = Check<'hi'>   // 'something else'
```

## 13. Common mistakes

| Mistake | Fix |
|---|---|
| `typeof T` | `T` is already a type, use `T` |
| `keyof T` to get tuple items | `T[number]` |
| `T.name` | `T['name']` |
| `T[name]` | `T['name']`, with quotes (unless `name` is a type) |
| `type X<T> = [K in keyof T]: ...` | add `{ }` around it |
| `T ? X : Y` | `T extends true ? X : Y` |
| `'a' & 'b'` for "a or b" | `'a' \| 'b'` (`&` gives `never`) |
| `[T, U]` to join tuples | `[...T, ...U]` |
| `as const` tuple is rejected | add `readonly` to the rule |
| Result is `string[]`, not exact values | add `as const` to the value |
