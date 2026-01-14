// Utility Types in TypeScript are predefined helper types that make working with types easier. They take existing types and transform them (like making them optional, required, readonly, etc.).


// Pick<Type, Keys>
// What it does: Pick allows you to create a new type by selecting only specific properties from an existing type.


interface User {
     id:number,
     name:string,
     email:string,
     password:string,
     age:number
}

// Using Pick to create a new type with only specific properties

type PublicUser = Pick<User,'id' | 'email' |'name'>



function displayUser(user:PublicUser){
     console.log(user.id , user.email , user.name)
    //  console.log(user.password)
    // user.password would cause an error - it doesn't exist on PublicUser
}

displayUser({id:1 , email:'sujit@gmail.com' , name:'sujit'})
