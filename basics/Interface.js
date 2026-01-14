// TypeScript Interfaces
// Using interfaces
// Creating objects that match interfaces
var person1 = {
    name: "Sujit",
    age: 22,
    city: "Kathmandu"
};
var person2 = {
    name: "Prayush",
    age: 21,
    city: "Pokhara"
};
var movie1 = {
    title: "Dune",
    year: 2021,
    rating: 9,
    genre: ["Sci-Fi", "Adventure"]
};
var movie2 = {
    title: "Local",
    year: 2023
    // rating and genre are optional, so we can omit them
};
// Object implementing Calculator interface
var myCalculator = {
    add: function (a, b) { return a + b; },
    subtract: function (a, b) { return a - b; }
};
// Extended interface usage
var student1 = {
    name: "Ram",
    age: 20,
    city: "Lalitpur",
    studentId: 12345,
    major: "Computer Science",
    isActive: true
};
// Functions using interfaces as parameter types
function displayPersonInfo(person) {
    return "".concat(person.name, " is ").concat(person.age, " years old and lives in ").concat(person.city);
}
function reviewMovie(movie) {
    var ratingText = movie.rating ? "Rating: ".concat(movie.rating, "/10") : "No rating";
    var genreText = movie.genre ? "Genre: ".concat(movie.genre.join(", ")) : "";
    return "".concat(movie.title, " (").concat(movie.year, ") - ").concat(ratingText, " ").concat(genreText);
}
function calculateGrade(student) {
    var status = student.isActive ? "Active" : "Inactive";
    return "Student ".concat(student.name, " (ID: ").concat(student.studentId, ") - Major: ").concat(student.major, " - Status: ").concat(status);
}
// Using the functions
console.log(displayPersonInfo(person1));
console.log(displayPersonInfo(person2));
console.log(reviewMovie(movie1));
console.log(reviewMovie(movie2));
console.log(calculateGrade(student1));
console.log("Addition:", myCalculator.add(10, 5));
console.log("Subtraction:", myCalculator.subtract(10, 5));
function createUser(username, email, age, favoriteGenres) {
    var user1 = {
        username: username,
        email: email,
        age: age,
        favoriteGenres: favoriteGenres
    };
    return user1;
}
console.log(createUser('sujit', 'sujit@gmail.com', 22, ['action', 'darma']));
console.log(createUser('harry', 'harry@gmail.com'));
function writeReview(movie, user, rating, comment) {
    var movieInfo = {
        movieTitle: movie,
        reviewer: user,
        rating: rating,
        comment: comment,
    };
    return movieInfo;
}
console.log(writeReview('Dune', createUser('sujit', 'sujit@gmail.com', 22, ['action', 'darma']), 9, 'nice movie'));
console.log(writeReview('Fight club', createUser('harry', 'sujit@gmail.com', 22, ['action', 'darma']), 9));
