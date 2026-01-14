// Partial<Type>
// What it does: Partial makes all properties of a type optional (adds ? to every property).
function display(user) {
    console.log(user);
}
// All of these work because everything is optional:
console.log(display({}));
// console.log(display({id:1}))
// console.log(display({name:'sujit'}))
// console.log(display({age:22 , name:'sujit'}))
