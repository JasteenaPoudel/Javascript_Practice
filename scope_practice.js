const city = "kathmandu"

function showcity(){
    console.log(city)
}
   
showcity()

// uestions
// What will print?
//  it wold print the city value

// Why can the function access city?
// it can accesss bcz it is declared globally

function test(){
    const age = 20
    console.log(age)
}
test()
// console.log(age)

//  questions
// What prints first?
// What happens in second console.log(age)?
// Why?

// the block of code insde the function is printed at first
// in the seconde console.log it would throw an error as age is declared inside the function and we are trying to access that age variable from outside to inside of the function

{
     const score = 100
     console.log(score)
}


// console.log(score)

// Questions
// What prints inside block?
// inside the vlock the value of score would be printed

// What happens outside block?
// outside block canot access the inside block variable

//  exercise 4 nested scoope

const country = "Nepal"
function outer(){
    const district = "kathmandu"

    function inner(){
        const area = "Baneshwor"

        console.log(country)
        console.log(district)
        console.log(area)
    }
    inner()
}
outer()
//  which variables can inner( ) access
// its own variables, variables from outer functions and global functions

const name = "Global"

function printName(){
    const name = "Local"
    console.log(name)
}

printName()
console.log(name)

// Questions
// What prints first?
// What prints second?
// Why are they different?

//  first printed is local
//  second printed is global
//  they are different bcz outside the function wecannot access the variable that is defined inside the function

function myFunction() {
  const message = "Hello"
}

// console.log(message)

// Questions
// Does this work?
// What error occurs?
// Why?

// no it doesnot work
// reference error occurs which state message is not defined
// due to same reason as earlier that i have provided ein that

// let a = 1
function first (){
    let b = 2

    function second (){
        let c =3 

        // console.log(a)
        console.log(b)
        console.log(c)
    }
    second()
}

first()

// Questions

// What are all outputs line by line?

// a => b=> c

const x = 10

function test(){
    const x = 20
    console.log(x)
}

test()

// Questions
// Which x is used?
// Why?

// the x which is defined inside the function is used


let number = 5

if (true) {
  let number = 10
  console.log(number)
}

console.log(number)

// Questions
// What prints inside block?
// What prints outside block?
// Why?

// inside the block 10 is print
// 20 prints outside the block

// let a = "A"

{
  let b = "B"

  {
    let c = "C"

    console.log(a)
    console.log(b)
    console.log(c)
  }
}

// Questions

// Explain why all 3 variables are accessible.

// the scope covers all the insid scoopes so its accessible

// Exercise 11 — Create Your Own Scope

// Requirements:

// Create global variable school
// Create function student
// Inside function create variable name
// Print both variables

const school = "Tillotama Secondary School"

function student(){
    const name = "Bishaka"
    console.log("Name :", name)
    console.log("School:", school)
}

student()

// Exercise 12 — Nested Function Practice

// Requirements:

// Global variable game
// Outer function variable player
// Inner function variable score
// Inner function prints all 3

const global_variable_game = "Chess"

function player(){
    const player = "Rakesh"

    function score(){
        const score = 4
        console.log("Game: ",global_variable_game)
        console.log("Player Name: ",player)
        console.log("Score of the  Player: ",score)
    }
    score()
}
player()

// Exercise 13 — Block Scope Practice

// Requirements:

// Create variable inside if
// Try printing outside
// Observe the error

if(true){
    const message = "Hello"
    console.log(message) // ✅ Works

}
console.log(message) // ❌ Error

//  it creates reference error : message is not defones

// Exercise 14 — Shadowing Practice

// Requirements:

// Global variable color = "red"
// Function variable color = "blue"
// Print both separately

const color = "red" // Global variable

function showColors() {
    const color = "blue" // Function variable (shadows global variable)

    console.log(color) // blue
}

showColors()

console.log(color) // red

const a = 1

function test() {
  console.log(a)

  const a = 2
}

test()