// Utility Types in TypeScript are predefined helper types that make working with types easier. They take existing types and transform them (like making them optional, required, readonly, etc.).
function displayUser(user) {
    console.log(user.id, user.email, user.name);
    //  console.log(user.password)
    // user.password would cause an error - it doesn't exist on PublicUser
}
displayUser({ id: 1, email: 'sujit@gmail.com', name: 'sujit' });
