// three special typescript types - any , unknow , never

// 🔴 any Type - "Turn off TypeScript"
// What it is: Disables all type checking

let anyValue:any = 'hello'
  anyValue = 42
  anyValue = 'sujit'
  anyValue = [1,2,3]

// You can do ANYTHING with 'any' - TypeScript won't help you  
// console.log(anyValue.toUpperCase()) // ✅ No TypeScript error (but might crash!)


// ========================================
// 2. THE 'unknown' TYPE - "Could be anything, but check first"
// ========================================


// 'unknown' can hold any value, like 'any'
let unknowValue:unknown = 'hello'
    unknowValue = 12
    unknowValue = [1,2]


// But you CAN'T use it without checking the type first!

// console.log(unknowValue.toUpperCase())  .// Error

// you must narrow the type with type guards
// type narrowing 
// 👉 Type narrowing in TypeScript means checking a variable’s type (at runtime using conditions like typeof, instanceof, in, etc.) so the compiler can treat it as a more specific type instead of a broad one.



if(typeof unknowValue === 'string' ){
     console.log(unknowValue.toUpperCase())
}

if(typeof unknowValue === 'number'){
     console.log(unknowValue.toString())
}

if(Array.isArray(unknowValue)){
     console.log(unknowValue[0])
}


// ========================================
// 3. THE 'never' TYPE - "This never happens"
// ========================================

// 'never' represents values that never occur
// You can't assign anything to 'never' (except another 'never')

// Example 1: Functions that never return
function  throwError(message:string):never{
      throw new Error(message)

      // This function never returns normally - it always throws
}


 throwError('unexpected error')