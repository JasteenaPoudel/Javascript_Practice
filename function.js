// function printName() {
//     console.log("Kyle")
//     console.log("cook")
// }
// printName()
// printName()

function myName(myName){
    console.log(myName)
}

myName("kyle")
myName("cook")

function sum(a, b){
    console.log(a + b)
}
sum(2, 3)
sum(8, 3)

function addititon(a, b){
    console.log(a + b)
}

let my_number = 1

addititon(my_number, 5)

function returning_Sum(a, b){
    const addednumbers = a + b
    return addednumbers
    // console.log("Kiara")
    //  yo console wla linew execute nai hunna bcz return garne bitikai tyo function ko kaam bhainxa

}
console.log(returning_Sum)
let my_num = 3
console.log(returning_Sum(my_num, 10))




// now functionas as an arguements

function printName(name){
    console.log(name)
}

function callFunction(x) {
    // let x = printName
  console.log("before")
  x("Kyle") // Call the function that was passed in
  console.log("after")
}

callFunction(printName)

function greet(){
    console.log("Hello")
}

function runFunction(x){
    x()
}

runFunction(greet)

console.log(typeof printName)


//  callback functions

function sumCallback(a, b, callback) {
  let sum = a + b
  callback(sum) // Invoke the callback with the result
}

function handleSum(sum) {
  console.log(sum)
}

sumCallback(1, 2, handleSum) // Prints: 3


// function greet(nameof, callingback){
//     console.log("Hello " + nameof)

//     callingback()
// }

// function afterGreeting(){
//     console.log("Nice to meet you")
// }

// greet("Kiara", afterGreeting)


function greeting (name, namecallback){
    console.log("Hy" + name)

    namecallback()
}

function aftercalling(){
    console.log("Nice to see u again!")
}

greeting("kiala", aftercalling)

function domath(a, b , operation){
    return operation(a,b)
}

function add(x,y){
    return x + y
}

function subtract(x,y){
    return x - y
}

function multiply(x,y){
    return x * y
}

console.log(domath(5,3, add))
console.log(domath(5,8, subtract))
console.log(domath(6,5, multiply))

// Practice Exercise
// Try creating a function that:

// Takes three parameters: a firstName, a lastName, and a callback function
// Creates a fullName variable by combining the first and last names
// Passes the fullName to the callback function (which prepends "Hello " to it)
// Prints out the return of the callback function

function printGreeting(firstName, lastName, callback) {
  const fullName = firstName + " " + lastName
  console.log(callback(fullName))
}

function getGreeting(name) {
  return "Hello " + name
}

printGreeting("Kyle", "Cook", getGreeting) // "Hello Kyle Cook"

