
interface EmailNotification {
     type:"email",
     recipient:string,
     subject:string,
     body:string
}

interface SMSNotification {
     type :"sms",
     phoneNumber:number,
     message:string
}

interface PushNotification {
     type:'push',
     deviceId:string,
     title:string,
     body:string
}

// creating uniion with type aliases
type  notification = EmailNotification | SMSNotification | PushNotification

// creating functions

function sendNotification(notification:notification):string  {
    if(notification.type === 'email') {
         return `Email sent to ${notification.recipient}`
    }   
    else if(notification.type === 'sms'){
         return `sms sent to ${notification.phoneNumber} with this message:${notification.message}`
    }
    else if(notification.type === 'push'){
         return `deviceId:${notification.deviceId} , Title:${notification.title}`
    }
    else {
         return 'no notification'
    }
}

console.log(sendNotification({
     type:'email',
     recipient:'Sujit',
     subject:'this is great',
     body:'this is great email'
}))

console.log(sendNotification({
     type:"sms",
     phoneNumber:984656466,
     message:'this is great product'

}))


function validate(id:string | number) : boolean {
     if(typeof id === 'string'){
         return true
     }
     else if(typeof id === 'number') {
         return  true
     }
     else{
         return false
     }
}


console.log(validate(25))
console.log(validate('r22'))



// union with array 

let arr:(string | number)[] = []

 arr.push('one')
 arr.push(2)
//  arr.push(true)  // error



type status = 'pending' | 'delivered' | 'complete'

let result:status = 'pending'

    result = 'delivered'


// difference in any and union

let a:any
  a = 'sujit'
  a = 25
  a = true  // anything works (unsafe)


  let b:string | number

   b = 'sujit'
   b = 25 
//    b = true // error
