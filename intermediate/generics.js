// STEP 1: The Problem - Without Generics, you need separate functions
// ❌ Bad way: Separate function for each type
function getFirstString(arr) {
    return arr[0];
}
function getFirstNumber(arr) {
    return arr[0];
}
// This is repetitive! Same logic, different types.
// ❌ Bad way: Using 'any' loses type safety
function getFirstAny(arr) {
    return arr[0];
}
// STEP 2: The Generic Solution - One function, all types
// ✅ Good way: Generic function
// <T> means "T is a placeholder for any type"
// When you call this function, T gets replaced with the actual type
function getFirstArray(arr) {
    return arr[0];
}
// Let's see what happens when we use it:
var fruits = ['apple', 'mango'];
var num = [1, 2, 3];
// When you call getFirst(fruits):
// TypeScript sees fruits is string[]
// So it replaces T with string
// The function becomes: getFirst(arr: string[]): string
var firstFruit = getFirstArray(fruits);
console.log(firstFruit);
// you can also be explicit about the type
var firstNum = getFirstArray(num);
console.log(firstNum);
// Generic function that works with two values of the same type
function swap(first, second) {
    return [second, first];
}
var swappedNumbers = swap(10, 20);
var swappedStrings = swap('hi', 'sujit');
console.log(swappedNumbers);
console.log(swappedStrings);
// ❌ This won't work - both parameters must be same type T
// const mixed = swap("hello", 123);  // Error: can't mix string and number
// multiple generic types 
// function with two different generics types
// genercis classes
var Box = /** @class */ (function () {
    function Box(initialContent) {
        this.content = initialContent;
    }
    Box.prototype.get = function () {
        return this.content;
    };
    Box.prototype.set = function (newContent) {
        this.content = newContent;
    };
    return Box;
}());
var Box1 = new Box('hello');
console.log(Box1.get());
Box1.set('hi');
console.log(Box1.get());
