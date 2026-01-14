// TypeScript Interfaces

// 1. Basic interface definition
interface Person {
    name: string;
    age: number;
    city: string;
}

// 2. Interface with optional properties
interface Movie {
    title: string;
    year: number;
    rating?: number;        // Optional property
    genre?: string[];       // Optional array
}

// 3. Interface with methods
interface Calculator {
    add(a: number, b: number): number;
    subtract(a: number, b: number): number;
}

// 4. Interface extending another interface
interface Student extends Person {
    studentId: number;
    major: string;
    isActive?: boolean;
}

// Using interfaces

// Creating objects that match interfaces
const person1: Person = {
    name: "Sujit",
    age: 22,
    city: "Kathmandu"
};

const person2: Person = {
    name: "Prayush", 
    age: 21,
    city: "Pokhara"
};

const movie1: Movie = {
    title: "Dune",
    year: 2021,
    rating: 9,
    genre: ["Sci-Fi", "Adventure"]
};

const movie2: Movie = {
    title: "Local",
    year: 2023
    // rating and genre are optional, so we can omit them
};

// Object implementing Calculator interface
const myCalculator: Calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b
};

// Extended interface usage
const student1: Student = {
    name: "Ram",
    age: 20,
    city: "Lalitpur",
    studentId: 12345,
    major: "Computer Science",
    isActive: true
};

// Functions using interfaces as parameter types
function displayPersonInfo(person: Person): string {
    return `${person.name} is ${person.age} years old and lives in ${person.city}`;
}

function reviewMovie(movie: Movie): string {
    const ratingText = movie.rating ? `Rating: ${movie.rating}/10` : "No rating";
    const genreText = movie.genre ? `Genre: ${movie.genre.join(", ")}` : "";
    return `${movie.title} (${movie.year}) - ${ratingText} ${genreText}`;
}

function calculateGrade(student: Student): string {
    const status = student.isActive ? "Active" : "Inactive";
    return `Student ${student.name} (ID: ${student.studentId}) - Major: ${student.major} - Status: ${status}`;
}

// Using the functions
console.log(displayPersonInfo(person1));
console.log(displayPersonInfo(person2));
console.log(reviewMovie(movie1));
console.log(reviewMovie(movie2));
console.log(calculateGrade(student1));

console.log("Addition:", myCalculator.add(10, 5));
console.log("Subtraction:", myCalculator.subtract(10, 5));

// Examples of TypeScript catching errors:
// const badPerson: Person = {
//     name: "John",
//     age: "25",          // Error: Type 'string' is not assignable to type 'number'
//     city: "Kathmandu"
// };

// const incompletePerson: Person = {
//     name: "Jane"        // Error: Property 'age' is missing in type
// };

// displayPersonInfo({name: "Test"});  // Error: Argument missing required properties






// exercise


interface user {
     username:string,
     email:string,
     age?:number,
     favoriteGenres?:string[]

}


interface MovieReview{
     movieTitle:string,
     reviewer:user
     rating:number,
     comment?:string,
}


function createUser(username:string , email:string , age?:number , favoriteGenres?:string[]){
     const user1:user = {
         username,
         email,
         age,
         favoriteGenres
     }
     return user1
}

console.log(createUser('sujit' , 'sujit@gmail.com' , 22 , ['action' , 'darma']))
console.log(createUser('harry' , 'harry@gmail.com'))


function writeReview(movie:string , user:user , rating:number , comment?:string){
     const movieInfo:MovieReview = {
         movieTitle:movie,
         reviewer:user,
         rating,
         comment,

     }

     return movieInfo
}

console.log(writeReview('Dune' , createUser('sujit' , 'sujit@gmail.com' , 22 , ['action' , 'darma']) , 9 , 'nice movie'))
console.log(writeReview('Fight club' , createUser('harry' , 'sujit@gmail.com' , 22 , ['action' , 'darma']) , 9 ))