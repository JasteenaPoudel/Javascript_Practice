const multiply = (a,b)=>{
     return a * b
}
console.log(multiply(4,5))


const square = a => a * a

console.log(square(10))

const printname = name => name

console.log(printname("Kyle"))

function processNumber(num, callback) {
  callback(num)
}

processNumber(5, (x) => {
    console.log(x * 2)
})


const createUser = (name,age)=>({
  name: name,
  age:age
})

console.log(createUser("SAMMU", 20))

// Exercise 6 — Array Methods with Arrow Functions

// Given:

// const numbers = [1,2,3,4,5]
// Part A

// Use map() to create:

// [2,4,6,8,10]
// Part B

// Use filter() to get:

// [2,4]
// Part C

// Use forEach() to print all numbers.

const numbers = [1,2,3,4,5]

const doubled = numbers.map((num) => {
    return num * 2
})
console.log(doubled)


const evens = numbers.filter((num)=>{
    return num % 2 == 0
})
console.log(evens)

numbers.forEach((num) =>{
    console.log(num)
})
