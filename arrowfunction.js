function sum(a,b){
    return a + b
}

const sumArrow = (a,b) => {
 return a + b
}

console.log(sum(1,2))
console.log(sumArrow(3,2))

// it is arrow function due to => this symbol
// due to one parameter so need for () bracket for two or more its necesssay
const printName = name => {
    console.log(name)
}

const multiply = (a,b) => a * b

//const multiply = (a,b) => {
    //return a * b
// }

//  both above mean the same 
// the shortcut one is used if we have to print only a single line

console.log(multiply(3,4))


function processData(x, callback) {
  callback(x)
}

// With normal function (verbose)
processData(10, function (variable) {
  console.log(variable)
})

// With arrow function (concise)
processData(10, (variable) => {
  console.log(variable)
})

// Or even shorter on one line
processData(10, (variable) => console.log(variable))

