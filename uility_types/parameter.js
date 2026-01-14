// Parameters<Type>
// extracts the parameters types of a function 
function login(username, password) {
    console.log(username, password);
}
// [string , string]
var creds = ['sujit27', 'sujit subedi'];
console.log(creds);
login(creds[0], creds[0]);
// ReturnType<T>
// 👉 Extracts the return type of a function.
function getUser() {
    return { name: 'sujit', age: 22 };
}
var user2 = {
    name: 'harry',
    age: 25
};
