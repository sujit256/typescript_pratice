// Type Assertions - Simple Examples

// What is Type Assertion?
// Type assertion is telling TypeScript: "Hey, I know better than you what type this is!"

// ========================================
// 1. THE BASIC CONCEPT
// ========================================



// Without assertion - TypeScript is unsure

let  someValue:unknown = 'hello'

// console.log(someValue.length);  // ❌ Error: TypeScript doesn't know it's a string


// With assertion - You tell TypeScript what it is
let myString  = someValue as string
console.log(myString.length)  // ✅ Works! You told TypeScript it's a string


// ========================================
//  TWO WAYS TO WRITE ASSERTIONS
// ========================================

let value : unknown = 'typesript'


// Method 1: 'as' syntax (preferred)

let method1 = value as string
console.log(method1.toUpperCase())

// Method 2: angle bracket syntax (less preferred)
let method2 = <string>value
console.log(method2.length)



// ========================================
//  COMMON DOM EXAMPLE
// ========================================

// TypeScript doesn't know what specific element you're getting
// It only knows it's HTMLElement | null
// const element = document.getElementById("my-input");

// But YOU know it's an input element, so you tell TypeScript

// const inputElement = document.getElementById("my-input") as HTMLInputElement

// Now you can use input-specific properties
// inputElement.value = "Hello";  // ✅ Works because TypeScript knows it's an input
// inputElement.focus();          // ✅ Works because TypeScript knows it's an input


// ========================================
// 6. IMPORTANT WARNINGS
// ========================================

console.log("\n=== Important Warnings ===");

// ⚠️ Type assertion doesn't change the actual value!
let num1:unknown = 12
let str = num1 as string
console.log(typeof str) // still 'number'
console.log(str)  // still 12
  

