const result = parseInt("hello")

//  NaN mean that cannot be converted into number even yhough we are trying to convert
console.log(result) // NaN
console.log(typeof result) // "number"

// const a = parseInt("hello")

// console.log(NaN == NaN) // false
// console.log(a == NaN) // false

const a = parseInt("hello") // NaN
const b = 5 // number

console.log(isNaN(a)) // true (a is NaN)
console.log(isNaN(b)) // false (b is a valid number)