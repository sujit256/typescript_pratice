
class Person {
     public name:string
     public  age:number 
     private salary:number

      constructor(name:string , age:number , salary:number){
         this.name = name 
        this.age = age
         this.salary = salary
      }

      display():string{
         return `Name:${this.name},Age:${this.age},Salary = ${this.salary}`;
      }
}



// creating object

const Person1 = new Person('sujit' , 22 , 50000)
console.log(Person1.display())
