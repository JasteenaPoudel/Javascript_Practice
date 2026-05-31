// const a = 1 // Global scope

function func() {
  const b = 2 // Function scope
  console.log(a) // ✅ Can see outer scope
  console.log(b) // ✅ Can see own scope
}

const name = "kyle"

function sayHi() {
  const result = "Hi"
  console.log(result) // Prints "Hi"
}

const result = "Bye"
sayHi() // What does this print?
console.log(result) // What does this print?

function myFunction() {
  // New scope created here
  const x = 5
}

// Global scope
const x = 10
myFunction()

// const a = 1 // Global scope

function func() {
  const b = 2 // Function scope
  // console.log(a) // ✅ Can see outer scope
  console.log(b) // ✅ Can see own scope
}

function func() {
  const b = 2 // Function scope
}

// func()
// console.log(b) // ❌ Error - cannot see inner scope


function myFunction() {
  const x = 3 // New block scope
}

if (true) {
  const x = 1 // New block scope
}

{
  const x = 2 // New block scope

  {
    const y = 2
  }
}



let c = 3 // Global scope

{
  // Outer block scope
  // let a = 1

  {
    // Inner block scope
    let b = 2

    // console.log(a) // 1 - can see outer scope
    console.log(b) // 2 - can see own scope
    console.log(c) // 3 - can see global scope
  }

  // console.log(a) // 1 - can see own scope
  console.log(c) // 3 - can see global scope
  // console.log(b)  // ❌ Error - cannot see inner scope
}

// const result = "Kyle" // Global scope

function sayHi(name) {
  const result = "Hi " + name // Block scope - different variable!
  console.log(result) // "Hi Kyle"
}

sayHi("Kyle")
console.log(result) // "Kyle" - still the global variable
  

// const a = 1 // Global scope
// const name = "Kyle" // Global scope

// function myFunction() {
//   const a = 2 // Block scope

//   console.log(a) // Prints 2
//   console.log(name) // Prints "Kyle"
// }

// myFunction()


// ❌ Avoid this
// const name = "Kyle"

function myFunction() {
  console.log(name)
}

// ✅ Put variables as locally as possible
function myFunction() {
  const name = "Kyle"
  console.log(name)
}

// ❌ Confusing - hard to tell which 'a' is used
// const a = 1

function myFunction() {
  const a = 2
  console.log(a) // Which 'a' is this?
}

// ✅ Clear - use different names
const outerA = 1

function myFunction() {
  const innerA = 2
  console.log(innerA) // Clearly uses inner scope
}


const a = 1

function test() {
  console.log(a)

  const a = 2
}

test()