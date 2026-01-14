// STEP 1: The Problem - Without Generics, you need separate functions

// ❌ Bad way: Separate function for each type

function getFirstString(arr:string[]):string {
     return arr[0]
}

function getFirstNumber(arr:number[]):number {
     return arr[0]
}

// This is repetitive! Same logic, different types.

// ❌ Bad way: Using 'any' loses type safety

function getFirstAny(arr:any[]):any{
     return arr[0]
}

// STEP 2: The Generic Solution - One function, all types

// ✅ Good way: Generic function
// <T> means "T is a placeholder for any type"
// When you call this function, T gets replaced with the actual type

function getFirstArray<T>(arr:T[]):T{
     return arr[0]
}

// Let's see what happens when we use it:


const fruits = ['apple' , 'mango']
const num = [1,2,3]

// When you call getFirst(fruits):
// TypeScript sees fruits is string[]
// So it replaces T with string
// The function becomes: getFirst(arr: string[]): string

const firstFruit = getFirstArray(fruits)
console.log(firstFruit)

// you can also be explicit about the type
const firstNum = getFirstArray<number>(num)
console.log(firstNum)

// Generic function that works with two values of the same type

function swap<T>(first:T , second:T):[T , T]{
     return [second , first]
}

const swappedNumbers = swap(10,20)
const swappedStrings = swap('hi' , 'sujit');
console.log(swappedNumbers)
console.log(swappedStrings)



// ❌ This won't work - both parameters must be same type T
// const mixed = swap("hello", 123);  // Error: can't mix string and number


// multiple generic types 



// function with two different generics types
function pair<T,U>(a:T , b:U):[T , U]{
     return [a , b]
}
console.log(pair('hi' , 1))
console.log(pair(true , 'hello'))



// genercis classes

class Box<T>{
     private content:T

     constructor(initialContent:T){
         this.content = initialContent
     }

     get():T{
        return this.content
     }

     set(newContent:T):void {
         this.content = newContent
     }
}

const Box1 = new Box<string>('hello')
console.log(Box1.get())

Box1.set('hi')

console.log(Box1.get())


   


