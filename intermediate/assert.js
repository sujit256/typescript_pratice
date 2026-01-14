// Type Assertions - Simple Examples
// What is Type Assertion?
// Type assertion is telling TypeScript: "Hey, I know better than you what type this is!"
// ========================================
// 1. THE BASIC CONCEPT
// ========================================
// Without assertion - TypeScript is unsure
var someValue = 'hello';
// console.log(someValue.length);  // ❌ Error: TypeScript doesn't know it's a string
// With assertion - You tell TypeScript what it is
var myString = someValue;
console.log(myString.length); // ✅ Works! You told TypeScript it's a string
// ========================================
//  TWO WAYS TO WRITE ASSERTIONS
// ========================================
var value = 'typesript';
// Method 1: 'as' syntax (preferred)
var method1 = value;
console.log(method1.toUpperCase());
// Method 2: angle bracket syntax (less preferred)
var method2 = value;
console.log(method2.length);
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
var num1 = 12;
var str = num1;
console.log(typeof str); // still 'number'
console.log(str); // still 12
