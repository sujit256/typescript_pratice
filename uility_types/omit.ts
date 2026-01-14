// Omit<Type, Keys>
// What it does: Omit is the opposite of Pick - it creates a new type by removing specific properties from an existing type.

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  age: number;
}

type safeUser = Omit<User, 'password' | 'id'>


function display(user:safeUser){
     console.log(user.age , user.email , user.name)
    //  console.log(user.id) // id does not exits
}
 display({
     age:22,
     email:'j@gmail.com',
     name:'john'
 })