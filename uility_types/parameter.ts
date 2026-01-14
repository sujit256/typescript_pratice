// Parameters<Type>
// extracts the parameters types of a function 


function login(username:string , password:string){
     console.log(username , password)
}


type loginParams = Parameters<typeof login>
// [string , string]


const creds:loginParams = ['sujit27' , 'sujit subedi']

console.log(creds)
login(creds[0] , creds[0])


// ReturnType<T>

// 👉 Extracts the return type of a function.

function getUser(){
     return {name:'sujit' , age:22}
}

type userType = ReturnType<typeof getUser>



const user2:userType = {
     name:'harry',
     age:25
}

