# phalanx-pilot-web

A tiny ESM Node package of small string, array, and number helpers. It has no
dependencies and uses the built-in `node:test` runner. Requires Node.js 20+.

This repository is a **Phalanx acceptance target**. It exists so
[Phalanx](https://github.com/caltseng/phalanx) end-to-end musters have a small,
real repository with CI, a protected default branch, and open issues to work on.

`clamp(value, min, max)` limits a number to the inclusive range from `min` to
`max`. It throws a `RangeError` if `min > max`.

## Test

```sh
npm test
```
