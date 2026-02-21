//in other programming languages classes are write in separate file but in java script, we can write in same file

class Car{
    drive(){
        console.log("Driving")
    }
}

function fillGas(){
    console.log('Filling Gas')
}

 function repair(){
    console.log('Repairing')
}


 export default Car
 export {fillGas,repair} //ipadi kudukura naala vera files la use pannika mudiyum
 //aprm entha edathula itha use pannaum nu athaiyum sollanum 
 import Car from './car.js' //entha file la use pannanumo anga kudukanum
 <script type="module" src="oops.js"></script> // itha html page la kudukanum
 export default Car
 export {fillGas,repair}
//  (or)
//  export default class Car{ //oru file kulla oru time than export default kuduka mudiyum , aana ethana time venalum export kuduthukalam
//     drive(){
//         console.log("Driving")
//     }
// }

//  export function fillGas(){
//     console.log('Filling Gas')
// }

//  export function repair(){
//     console.log('Repairing')
// }

