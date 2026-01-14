
const createProfile = (name:string , age:number , city?:string):string => {
     if(city){

         return `Name:${name},Age:${age},city:${city}`
     }
      return  `Name:${name},Age:${age}`
}

console.log(createProfile('sujit' , 22 , 'Kathmandu'))
console.log(createProfile('Prayush' , 21))


function rateMovie(movieName:string , rating:number , recommended:boolean = true){
      return `${movieName}:${rating}/10⭐ ${recommended ? '(Recommended)' : '(Not Recommended)' }`
}

console.log(rateMovie('Dune' , 9))

