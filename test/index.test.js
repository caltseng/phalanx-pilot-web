import assert from 'node:assert/strict';
import { test } from 'node:test';

import { chunk, clamp, sum, titleCase } from '../src/index.js';

test('titleCase capitalizes each word', () => {
  assert.equal(titleCase('hello phalanx world'), 'Hello Phalanx World');
});

test('titleCase preserves consecutive and surrounding spaces', () => {
  assert.equal(titleCase('hello  world'), 'Hello  World');
  assert.equal(titleCase(' hello world '), ' Hello World ');
});

test('titleCase accepts empty input', () => {
  assert.equal(titleCase(''), '');
});

test('chunk splits into fixed-size groups', () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
});

test('chunk rejects non-positive sizes', () => {
  assert.throws(() => chunk([1], 0), RangeError);
});

test('sum adds numbers', () => {
  assert.equal(sum([1, 2, 3]), 6);
  assert.equal(sum([]), 0);
});

test('clamp preserves values within the inclusive range', () => {
  assert.equal(clamp(2, 1, 3), 2);
  assert.equal(clamp(1, 1, 3), 1);
  assert.equal(clamp(3, 1, 3), 3);
  assert.equal(clamp(1, 1, 1), 1);
});

test('clamp raises values below the minimum', () => {
  assert.equal(clamp(0, 1, 3), 1);
});

test('clamp lowers values above the maximum', () => {
  assert.equal(clamp(4, 1, 3), 3);
});

test('clamp rejects an inverted range', () => {
  assert.throws(() => clamp(2, 3, 1), RangeError);
});
