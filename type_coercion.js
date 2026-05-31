// Use const by default ✅

// If you don't plan to reassign a variable, use const.
// explicit type coeersion

// Use let when the value will change ✅

// If you need to update the variable later, use let.

// const a ="1"
// console.log(typeof a)

// const numberA = parseInt(a)
// console.log(numberA)

let deci_num = 1.8

console.log(parseInt(deci_num))
console.log(parseFloat(deci_num))


const num = 1.363

const stringNum = num.toString()

console.log(stringNum)
console.log(typeof stringNum)
console.log(num)


// const a = 1 // number
// const b = "3" // string

// console.log(a + b) // "13" (not 4)

// console.log(a.toString() + b) // "13"
// console.log(a + parseInt(b)) // 4 (proper addition)

const a = 3 // number
const b = "1" // string

console.log(a - b) // 2 (converts "1" to 1, then 3 - 1)
console.log(a * b) // 3 (converts "1" to 1, then 3 * 1)

// Generally it is best to avoid implicit coercion because it can lead to unexpected results. Instead, use explicit conversion functions like parseInt, parseFloat, or toString when you need to convert types.

