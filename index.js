// @ts-check

/**
 * Returns the dimension of a vector.
 *
 * @param {number[]} v - Input vector.
 * @returns {number} Number of components.
 */
const dim = (v) => v.length;

/**
 * Checks that every vector is a non-empty array of finite numbers and that all
 * of them have the same dimension.
 *
 * @private
 * @param {number[][]} vectors - Vectors to check.
 * @param {number} [size] - Required dimension. Defaults to the first vector's.
 * @throws {TypeError} If a vector is not a non-empty array of finite numbers.
 * @throws {RangeError} If a vector has the wrong dimension.
 */
const validate = (vectors, size) => {
  vectors.forEach((v) => {
    if (!Array.isArray(v) || v.length === 0 || !v.every(Number.isFinite)) {
      throw new TypeError("Vector must be a non-empty array of finite numbers");
    }
  });

  const expected = size ?? dim(vectors[0]);

  vectors.forEach((v) => {
    if (dim(v) !== expected) {
      throw new RangeError(`Expected a ${expected}D vector, got ${dim(v)}D`);
    }
  });
};

/**
 * Adds two vectors component by component.
 *
 * @param {number[]} a - First vector.
 * @param {number[]} b - Second vector.
 * @returns {number[]} New vector `a + b`.
 * @throws {TypeError} If an input is not a valid vector.
 * @throws {RangeError} If the dimensions differ.
 * @example
 * add([1, 2], [3, 4]); // [4, 6]
 */
const add = (a, b) => {
  validate([a, b]);
  return a.map((x, i) => x + b[i]);
};

/**
 * Subtracts the second vector from the first.
 *
 * @param {number[]} a - Vector to subtract from.
 * @param {number[]} b - Vector to subtract.
 * @returns {number[]} New vector `a - b`.
 * @throws {TypeError} If an input is not a valid vector.
 * @throws {RangeError} If the dimensions differ.
 * @example
 * sub([3, 4], [1, 1]); // [2, 3]
 */
const sub = (a, b) => {
  validate([a, b]);
  return a.map((x, i) => x - b[i]);
};

/**
 * Multiplies a vector by a scalar.
 *
 * @param {number} k - Scalar multiplier.
 * @param {number[]} v - Vector to scale.
 * @returns {number[]} New scaled vector.
 * @throws {TypeError} If `k` is not a finite number or `v` is not a valid vector.
 * @example
 * scale(2, [1, 2]); // [2, 4]
 */
const scale = (k, v) => {
  validate([v]);

  if (!Number.isFinite(k)) {
    throw new TypeError("Scalar must be a finite number");
  }

  return v.map((x) => k * x);
};

/**
 * Reverses the direction of a vector.
 *
 * @param {number[]} v - Input vector.
 * @returns {number[]} New vector `-v`.
 * @throws {TypeError} If `v` is not a valid vector.
 * @example
 * negate([1, -2]); // [-1, 2]
 */
const negate = (v) => scale(-1, v);

/**
 * Computes the dot (scalar) product of two vectors.
 *
 * @param {number[]} a - First vector.
 * @param {number[]} b - Second vector.
 * @returns {number} Dot product `a · b`.
 * @throws {TypeError} If an input is not a valid vector.
 * @throws {RangeError} If the dimensions differ.
 * @example
 * dot([1, 2, 3], [4, 5, 6]); // 32
 */
const dot = (a, b) => {
  validate([a, b]);
  return a.reduce((sum, x, i) => sum + x * b[i], 0);
};

/**
 * Computes the cross product of two 3D vectors. The order matters:
 * `cross(a, b)` points opposite to `cross(b, a)`.
 *
 * @param {number[]} a - First 3D vector.
 * @param {number[]} b - Second 3D vector.
 * @returns {number[]} New 3D vector perpendicular to both inputs.
 * @throws {TypeError} If an input is not a valid vector.
 * @throws {RangeError} If an input is not 3D.
 * @example
 * cross([1, 0, 0], [0, 1, 0]); // [0, 0, 1]
 */
const cross = (a, b) => {
  validate([a, b], 3);

  const [ax, ay, az] = a;
  const [bx, by, bz] = b;

  return [
    ay * bz - az * by,
    az * bx - ax * bz,
    ax * by - ay * bx,
  ];
};

/**
 * Computes the magnitude (Euclidean length) of a vector.
 *
 * @param {number[]} v - Input vector.
 * @returns {number} Length of `v`.
 * @throws {TypeError} If `v` is not a valid vector.
 * @example
 * mag([3, 4]); // 5
 */
const mag = (v) => Math.sqrt(dot(v, v));

/**
 * Normalizes a vector to length 1, keeping its direction.
 *
 * @param {number[]} v - Non-zero vector.
 * @returns {number[]} New unit vector.
 * @throws {TypeError} If `v` is not a valid vector.
 * @throws {RangeError} If `v` has zero magnitude.
 * @example
 * unit([3, 4]); // [0.6, 0.8]
 */
const unit = (v) => {
  const m = mag(v);

  if (m === 0) {
    throw new RangeError("Zero vector has no direction");
  }

  return v.map((x) => x / m);
};

module.exports = {
  add,
  sub,
  scale,
  negate,
  dot,
  cross,
  mag,
  unit,
  dim,
};