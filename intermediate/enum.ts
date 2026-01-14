// enums and literal types

// create enum

// string enum
enum MovieGenre {
     Action = 'actiion',
     Comedy = 'comedy',
     Drama = 'darma',
     Horror = 'horror'
}

enum SubscriptionTier {
     Free = 'free',
     Basic = 'basic',
     Premium = 'premium'
}


// numeric enum but custom 

enum VideoQuality {
     SD  = 480 ,
     HD = 720,
     FullHD = 1080 ,
     UltraHD = 2160
}


// create literal types

type MovieRating = "G" | "PG" | "PG-13" | "R" | "NC-17"

type WatchStatus = 'not-started' | 'watching' | 'completed' | 'dropped'

type  DeviceType = "mobile" | "tablet" | "desktop" | "tv"


// create interfaces

interface Movie {
     id:number,
     title:string,
     genre:MovieGenre,
     rating : MovieRating,
     duration:number
}


interface User {
     id:number,
     name:string,
     subscription:SubscriptionTier,
     preferredQuality:VideoQuality
}


// create funtions

function canWatchQality(UserTier:SubscriptionTier , quality:VideoQuality) : boolean {
      switch(UserTier){
          case SubscriptionTier.Free:
              return quality <= VideoQuality.SD  
          case SubscriptionTier.Basic : 
             return quality <= VideoQuality.HD 
          case SubscriptionTier.Premium : 
             return quality <= VideoQuality.FullHD
         default:
             return quality <= VideoQuality.UltraHD    
            }
}


console.log(canWatchQality(SubscriptionTier.Free , VideoQuality.SD))

const M:Movie = {
      id:1,
      title:'Dune',
      genre:MovieGenre.Drama,
      rating:'PG',
      duration:120
     
      
}

console.log(M)