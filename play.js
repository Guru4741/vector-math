const { add, sub, scale, negate, dot, cross, mag, unit } = require('./index');

const a = [1, 2, 3];
const b = [4, 5, 6];

console.log(add(a, b));
console.log(sub(a, b));
console.log(scale(2, a));
console.log(negate(a));
console.log(dot(a, b));
console.log(cross(a, b));
console.log(mag(a));
console.log(unit(a));