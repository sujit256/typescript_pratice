// Required<Type>
// What it does: Required is the opposite of Partial - it makes all properties mandatory (removes the ? from optional properties).
function displayRequired(user) {
    console.log(user);
}
console.log(displayRequired({
    id: 1,
    name: 'sujit',
    email: 'sujit@gmail.com',
    phone: '984562475',
    address: 'KTM',
    isVerified: true
}));
