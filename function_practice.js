// Exercise 1 — Simple Function

// Create a function:

// sayHello()

// When called, print:

// Hello World

function sayHello(){
    console.log("Hello World")

}

sayHello()



// Exercise 2 — Function with Parameter

// Create:

// greet(name)

// Example:

// greet("Kiara")

// Output:

// Hello Kiara

function greeting(name){
    console.log("Hello" +" " +  name)
}

greeting("Piyu")


// Exercise 3 — Addition Function

// Create:

// add(a, b)

// Print the sum.

// Example:

// add(2, 5)

// Output:

// 7

function add(a, b){
    console.log(a + b)
}


add(2, 8)


// Exercise 4 — Return Function

// Create:

// multiply(a, b)

// RETURN the multiplication result.

// Then store result in variable and print it.

// Expected:

// 20

 function multiply(a, b){
    multi = a * b
    console.log(multi)
 }

 multiply ( 6 , 8)


//  Exercise 5 — Even or Odd

// Create:

// checkEven(number)

// If number is even:

// Even

// Else:

// Odd

// Example:

// checkEven(4)
// checkEven(7)

function checkEven(numbers){
    if (numbers % 2 == 0){
        console.log("even")
    }
    else{
        console.log("odd")
    }
}
checkEven(4)
checkEven(7)

// PART 2 — RETURN PRACTICE

// Exercise 6 — Largest Number

// Create:

// largest(a, b)

// Return larger number.

// Example:

// largest(10, 5)

// Output:

// 10

function largest(a, b){
    if (a>b){
        console.log(a)
    }
    else{
        console.log(b)
    }
}

largest(10, 5)

// Exercise 7 — Character Counter

// Create:

// countCharacters(word)

// Example:

// countCharacters("hello")

// Output:

// 5

// Hint:

// .length

function countCharacters(word){
    console.log(word.length)
}
countCharacters("KiaraKhanna")


// PART 3 — CALLBACK EXERCISES
// Exercise 8 — Simple Callback

// Create:

// run(callback)

// Inside function:

// callback()

// Then create another function:

// sayHi()

// that prints:

// Hi

// Call:

// run(sayHi)

// Expected output:

// Hi

function run(callback){
    callback()
    
}

function sayHi(){
    console.log("Hi")
}

run(sayHi)

// Exercise 9 — Greeting Callback

// Create:

// greet(name, callback)

// Print:

// Hello Kiara

// Then callback prints:

// Welcome!

// Expected output:

// Hello Kiara
// Welcome!

function greet(nameof, callbacking){
    console.log("Hello " + nameof)
    callbacking()
}

function welcome(){
    console.log("Welcome!")
}

greet("kyala", welcome)


// Exercise 10 — Math Callback

// Create:

// calculate(a, b, callback)

// Then create:

// add
// subtract
// multiply

// Use callback to run different operations.

// Example:

// calculate(2, 3, add)
// calculate(5, 2, subtract)
// calculate(4, 3, multiply)

function calculate(a, b, callback) {
    callback(a, b)
}

function add(a, b) {
    console.log(a + b)
}

function subtract(a, b) {
    console.log(a - b)
}

function multiply(a, b) {
    console.log(a * b)
}

calculate(2, 3, add)
calculate(5, 2, subtract)
calculate(4, 3, multiply)

// PART 4 — THINKING EXERCISES

// These improve understanding.

// Exercise 11

// Predict output:

function test(x){
    console.log(x)
}

test("Hello")

// Exercise 12

// Predict output:

function hello(){
    return "Hi"
}

console.log(hello())

// Exercise 13

// Predict output:

function greet(name){
    return "Hello " + name
}

let result = greet("Kiara")

console.log(result)

function run(x){
    console.log("before")

    x()

    console.log("after")
}

function sayHi(){
    console.log("Hi")
}

run(sayHi)



