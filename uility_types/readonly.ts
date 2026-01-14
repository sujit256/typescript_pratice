// Readonly<Type>
// What it does: Readonly makes all properties of a type read-only, meaning you can't modify them after creation (adds readonly to every property).

interface readOnlyUser {
  id: number;
  name: string;
  email: string;
}


type immutableUser  = Readonly<readOnlyUser>


const user:immutableUser  = {
     id:1,
     name:'sujit',
     email:'sujit@gmail.com',

}

// These will cause TypeScript errors:

// user.name = "Jane";           // Error: Cannot assign to 'name' because it is read-only
// user.email = "new@email.com"; // Error: Cannot assign to 'email' because it is read-only
// user.id = 2;                  // Error: Cannot assign to 'id' because it is read-only



console.log(user.name) // reading is fine