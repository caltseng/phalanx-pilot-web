# phalanx-pilot-web

A tiny ESM Node package of small string, array, and number helpers. It has no
dependencies and uses the built-in `node:test` runner. Requires Node.js 20+.

This repository is a **Phalanx acceptance target**. It exists so
[Phalanx](https://github.com/caltseng/phalanx) end-to-end musters have a small,
real repository with CI, a protected default branch, and open issues to work on.

## Usage

- `titleCase(text)` uppercases the first letter of each word in text separated by single spaces.
- `chunk(items, size)` splits an array into groups of at most `size` items, where `size` is a positive integer.
- `sum(values)` adds the numbers in an array.
- `clamp(value, min, max)` limits a number to the inclusive range and throws `RangeError` if `min > max`.

```js
import { titleCase, chunk, sum, clamp } from 'phalanx-pilot-web';

titleCase('hello world'); // 'Hello World'
chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
sum([1, 2, 3]); // 6
clamp(10, 0, 5); // 5
```

## Test

```sh
npm test
```
