// ✅ This works! Function is called before it's defined
console.log(sum(1, 2)) // 3

// Function defined after it's called
function sum(a, b) {
  return a + b
}

// Main program logic (easy to read)
processUserData()
displayResults()
cleanup()

// Helper functions (implementation details)
function processUserData() {
  console.log("Processing...")
}

function displayResults() {
  console.log("Displaying results...")
}

function cleanup() {
  console.log("Cleaning up...")
}