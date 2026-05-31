console.log(1 == "1") // true (converts string "1" to number 1)

console.log(0 == false) // true (0 is "falsy")
console.log("" == false) // true (empty string is "falsy")

console.log(1 === 1) // true (same type and value)
console.log(1 === "1") // false (different types)
console.log(0 === false) // false (different types)
console.log("" === false) // false (different types)

console.log(1 != "1") // false (converts types, then compares)
console.log(1 !== "1") // true (different types, so not equal)

console.log(null == null) // true
console.log(null == undefined) // true (null and undefined are considered equal)

console.log(null === null) // true
console.log(null === undefined) // false (different types)

