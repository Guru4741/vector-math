/**
 * Unit tests for the vector operations in index.js.
 *
 * Uses Node's built-in test runner, so there is nothing to install.
 * Run from this folder with: node --test
 */
const { describe, test } = require("node:test");
const assert = require("node:assert/strict");
const { add, sub, scale, negate, dot, cross, mag, unit, dim } = require("./index");

describe("vector operations", () => {
  test("dim returns the number of components", () => {
    assert.equal(dim([1, 2, 3]), 3);
  });

  test("add and sub work component by component", () => {
    assert.deepEqual(add([1, 2, 3], [4, 5, 6]), [5, 7, 9]);
    assert.deepEqual(sub([1, 2, 3], [4, 5, 6]), [-3, -3, -3]);
  });

  test("scale and negate multiply every component", () => {
    assert.deepEqual(scale(2, [1, -2, 3]), [2, -4, 6]);
    assert.deepEqual(negate([1, -2, 3]), [-1, 2, -3]);
  });

  test("dot returns the sum of the component products", () => {
    assert.equal(dot([1, 2, 3], [4, 5, 6]), 32);
  });

  test("cross flips direction when the inputs are swapped", () => {
    assert.deepEqual(cross([1, 2, 3], [4, 5, 6]), [-3, 6, -3]);
    assert.deepEqual(cross([4, 5, 6], [1, 2, 3]), [3, -6, 3]);
  });

  test("mag returns the length of a vector", () => {
    assert.equal(mag([3, 4]), 5);
  });

  test("unit keeps the direction and has length 1", () => {
    assert.deepEqual(unit([3, 4]), [0.6, 0.8]);
    assert.ok(Math.abs(mag(unit([1, 2, 3])) - 1) < 1e-10);
  });
});

describe("invalid input", () => {
  test("rejects values that are not vectors of finite numbers", () => {
    assert.throws(() => add([], []), TypeError);
    assert.throws(() => add("12", [1, 2]), TypeError);
    assert.throws(() => mag([1, NaN]), TypeError);
  });

  test("rejects a scalar that is not a finite number", () => {
    assert.throws(() => scale(Infinity, [1, 2]), TypeError);
  });

  test("rejects vectors of the wrong dimension", () => {
    assert.throws(() => add([1, 2], [1, 2, 3]), RangeError);
    assert.throws(() => cross([1, 2], [3, 4]), RangeError);
  });

  test("unit rejects the zero vector", () => {
    assert.throws(() => unit([0, 0]), RangeError);
  });
});
