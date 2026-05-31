// let a = 1

// function print(){
//     console.log(a)
// }

// a = 2 // change the value before calling the function
// print() // prints : 2 (not 1) 

// a =3 
// print()


function outer(a){
    // This function returns another function
 function inner(b){
    console.log(a) // from outer scopw(outer function)

    console.log(b)// from current scope (inner)
 }
 return inner // return the inner function

}

//ceate a new function by calling oredr
const newFunc = outer(1)

// call the returnes function
newFunc(2)
// output:
//1
//2

function createGreeter(greeting){
  return (name) =>{
    console.log(greeting + " " + name)
  }
}

const sayHello = createGreeter("Hello")
const sayHi = createGreeter("Hy")

sayHello("Kiara")
sayHello("Saraha")