var Person = /** @class */ (function () {
    function Person(name, age, salary) {
        this.name = name;
        this.age = age;
        this.salary = salary;
    }
    Person.prototype.display = function () {
        return "Name:".concat(this.name, ",Age:").concat(this.age, ",Salary = ").concat(this.salary);
    };
    return Person;
}());
// creating object
var Person1 = new Person('sujit', 22, 50000);
console.log(Person1.display());
