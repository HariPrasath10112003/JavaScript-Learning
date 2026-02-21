// // syn means one step mudinjathuku aprm than adutha step ah paakum
// // but async na one step mudiyarathuku munnadaiye adutha step ah execute panna veikurathu
// // syntax:
// setTimeout(function() { delay}, param1, param2)

// setTimeout(function() {
//     console.log("Hello after 2 seconds");
// }, 2000);


// console.log('Hello..')//f1
// function sync(){
//     console.log('step 1')//f3
//     console.log('step 2')//f4
//     console.log('step 3')//f5
// }
// sync()//f2
// let a = 100
// let b=20
// let c=a+b

// setTimeout(()=>console.log('step1'),4000)//f6
// setTimeout(()=>console.log('step2'),2000)//f7
// setTimeout(()=>console.log('step3'),1000)//f8

// console.log('bye')//f9

// setInterval(()=>console.log("Hi.."),2000) //meaning is every 2 secs, it get executed

//Promises
// 🔑 One-line Interview Answers
// 🔹 Promise

// English: Promise is used to handle asynchronous operations and their success or failure.
// Thanglish: Promise na asynchronous work-oda success illa failure-ai handle panna use pannradhu.
//The Promise object represents the
// eventual completion (or failure)
// of an asynchronous operation )

const takkalBook = new Promise(resolve, reject)
{
    let bookingsuccess = true
    if(bookingsuccess)
        resolve(850)
    else 
        reject()
}

takkalBook.then(success) //then : meaning is it call the function resolve
.catch(failure)//catch: it call the function reject 

function success(){
    console.log('Thanks for booking')
}

function failure(){
    console.log('Okay I will arrange the bus')
}

tatkalBook().then((amt)=>console.log(`Thanks buddy! I have trasferred Rs.${amt}`)) //this amt word take the resolve(850)
.catch(()=>console.log("Thanks for trying! I will book a bus"))

//now one function returning the promise function , both give th same result 
function tatkalBook(){
    return new Promise((resolve,reject) => {
        let bookingSuccess = false
        if (bookingSuccess)
            resolve(850)
        else   
            reject() 
    })
}

tatkalBook().then((amt)=>console.log(`Thanks buddy! I have trasferred Rs.${amt}`))
.catch(()=>console.log("Thanks for trying! I will book a bus"))

//another example
function tossCoin(){
    return new Promise((resolve,reject)=>{
        //0-head(success) 1 -tail(failure)
        const rand = Math.floor(Math.random()*2)
        if(rand==0)
            resolve()
        else
            reject()
    })
}

tossCoin()
.then(()=>console.log("Congrats!Its head!You won"))
.catch(()=>console.log("Sorry!You lost!Its"))

//another example for the static methods in promise 

let reachA = new Promise((resolve,reject)=>{
    const reached = true
    if(reached)
        setTimeout(resolve,3000,"Vidya reached") //3000 vanthu setTimeout oda parameter, "" ithu resolve oda parameter
    else
        reject("Vidya not reached")
})

let reachB = new Promise((resolve,reject)=>{
    const reached = true
    if(reached)
        setTimeout(resolve,1000,"Ramya reached")
    else
        reject("Ramya not reached")
})

let reachC = new Promise((resolve,reject)=>{
    const reached = true
    if(reached)
        setTimeout(resolve,2000,"Latha reached")
    else
        reject("Latha not reached")
})

//ithu ellathaiyum otuka call pannanum na athuku sila static methods kuduthurukanga
//Promise.all() - Fullfills when all of the promises fulfill; rejects when any one of the promises rejects
Promise.all([reachA,reachB,reachC])
.then((message)=>console.log(message))
.catch((message)=>console.log(message))

//Promise.allSettled() - fullfills when all promises settled
Promise.allSettled([reachA,reachB,reachC])
.then((message)=>console.log(message))
.catch((message)=>console.log(message))

//Promise.any() -  Fullfills when any one  of the promises fulfill; rejects when all of the promises rejects
Promise.any([reachA,reachB,reachC])
.then((message)=>console.log(message))
.catch((message)=>console.log(message))

//Promise.race() - settles when any of the promises settles, In other words fullfills when any one of the promises fulfills,
//rejects when any one of the promises rejects

Promise.race([reachA,reachB,reachC])
.then((message)=>console.log(message))
.catch((message)=>console.log(message))

// | Method                   | Thanglish meaning                            | Output based on timing          |
// | ------------------------ | -------------------------------------------- | ------------------------------- |
// | **Promise.all()**        | *Mupporum success aana apram dhaan.*         | After 3 sec (Vidya last)        |
// | **Promise.allSettled()** | *Success / fail… ellarum mudinchalum.*       | After 3 sec (last one finishes) |
// | **Promise.any()**        | *Yaaravadhu oruthan success aagumbodane.*    | After 1 sec (Ramya)             |
// | **Promise.race()**       | *Success or fail… first-aa yaaru mudichalo.* | After 1 sec (Ramya)             |

// 1️⃣ Promise.all()

// Meaning:
// 👉 “Mupporum reach aana apram dhaan result kudukum.”
// 👉 If any one fails, whole thing reject aagidum.

// 2️⃣ Promise.allSettled()

// Meaning:
// 👉 “Mupporum mukkiyam illa… reach aanaalum parava illa, fail aanaalum parava illa…mudinju irukanum.”

// This gives result for each promise, whether success or failure.


// 3️⃣ Promise.any()

// Meaning:
// 👉 “Yaaravadhu oruthan reach aagumbodane sollu.”
// 👉 At least one resolve aagumbodane finish.
// 👉 But all fail aana reject aagum.

// 4️⃣ Promise.race()

// Meaning:
// 👉 “Yaaru mudinjudhu-nu first-aa sollu.”
// 👉 But careful: fastest fulfill or reject — anything will finish the race.

//Error handling
//Exception Handling

try{ //entha error lam varathuku vaipu iruko athalam try kulla kudukanum
    num = prompt("Enter a number")
    if(num==='')
        throw 'Cannot be empty'
    if(isNaN(num))
        throw "Enter a valid Number"
    console.log(num**2)
}
catch(error){
    console.log(error)
}
//try block-la irukura code error throw pannina, program normal-ah crash aagidum
// 👉 catch block irukaama irundha, JavaScript program stop aagidum.
// 👉 Appo namma rest of the code run aagathu.

// catch block oda job:
// ✔ Error vandhaa, program stop aagama
// ✔ Andha error-a smooth-ah handle panna
// ✔ User-kitta friendly-ah message kudukka

finally{ //error irunthalum illainalum ithukulla irukurathu print aagum
    console.log('bye')
}

//Async await:
// 🔹 async/await

// English: async/await makes asynchronous code easier to read and write.
// Thanglish: async/await asynchronous code-ai simple-aa synchronous madhiri write panna help pannum.
//async function - always return a promise
async function fn1(){
    return 'hello'
}

console.log(fn1()) //this is normal

fn1().then((msg)=>console.log('success '+msg)) 
//inga async promise ah result ah kaatum la athukulla resolve irukum la athukulla paramater pass pandra mari itha vechi result ah kaatum


// 🔑 One-line Interview Answer

// English:
// Promise success aaginaa,
// adhu apram enna panna num-nu sollradhu .then()
// .then() is used to handle the resolved value of a Promise.

// Thanglish:

// .then() na Promise success aagumbodhu
// adhu return pannra value-ai handle panna use pannradhu.

// ⭐ Short Memory Trick

// resolve → .then()
// reject → .catch()

// ✅ .then()

// English:
// .then() is used to handle the resolved value of a Promise using callback functions.

// Thanglish:
// .then() na Promise success aagumbodhu
// callback function use panni result handle pannradhu.

// ✅ await

// English:
// await pauses the execution until the Promise is resolved and returns the result.

// Thanglish:
// await na Promise complete aagura vara wait pannitu
// direct-aa result return pannradhu madhiri work pannum.
//async await --then use pannama iruka than itha use pandrom
let reachA = new Promise((resolve,reject)=>{
    const reached = true
    if(reached)
        setTimeout(resolve,3000,"Vidya reached")
    else
        reject("Vidya not reached")
})

async function asyncstatus(){
        console.log('hi..')
        res = await reachA  //await function is always must use only inside the await function
        console.log(res)
        console.log('bye')
}

asyncstatus()
//result
//hi..
//Vidya reached
//bye

//ipa itula false kuduthom na, vidya not reached nu error than varum , so try catch use pannikita error varathu 
let reachA = new Promise((resolve,reject)=>{
    const reached = false
    if(reached)
        setTimeout(resolve,3000,"Vidya reached")
    else
        reject("Vidya not reached")
})

async function asyncstatus(){
    try{
        console.log('hi..')
        res = await reachA  //await function is always must use only inside the await function
        console.log(res)
        console.log('bye')
    }
    catch(err){
        console.log(err)
    }
}

//result
// hi
// vidya not reached


//Json 
let json1 = "Hello"
let json2 = 3
let json3 = true
let json4 = [4,5,6,7]
let json5 = {
    "Stock":"TCS", //in json format the key also must give in double quotes
    "Price":3500 //but integer and all give normally
}

//array of objects kooda pannikalam
let json6 = `[{
    "Stock":"TCS",
    "Price":3500
},{
    "Stock":"HUL",
    "Price":2500
},{
    "Stock":"SBI",
    "Price":550
}]`//back tik kuduthuruka naala ithu string ah than irukum atha object mari kaaturathuku

let parsed = JSON.parse(json6)
console.log(parsed[1].Price) //parsed - to show it as a object 

console.log(JSON.stringify(parsed)) //stringfy- to show it as a string
console.log(json6)

console.log(parsed)

//fetch API - fetch naave eppaiyumae oru promise ah return pannum
//👉 Browser la irunthu server kitta data kekura method dhaan fetch().
// (Like: “Server anna, konjam data anuppunga!”)
console.log(fetch('https://dog.ceo/api/breeds/image/random'))

fetch('https://official-joke-api.appspot.com/jokes/programming/random')
                                   //Server kitta inga iruka URL la irundhu data vaanga solrathu.
                                  // 👉 fetch() Promise return pannum.

.then((res)=>res.json())
                                 //When server sends the response, adhu raw data ah irukum.
                                // res.json() na atha JSON object-a convert pannum.This also returns a Promise.
.then((msg)=>console.log(msg[0].setup,msg[0].punchline)) //msg la promise result oda data la irukum
                               //msg is an array with 1 joke object. Example:    
                               [ //example code
                               {
                                setup: "Why do programmers prefer dark mode?",
                                punchline: "Because light attracts bugs!"
                               }
                                ]
//msg[0].setup → First part of joke
//msg[0].punchline → Punch line   
.catch((err)=>console.log(err))
// Internet connection illa, URL wrong, server down…
// Ithu maari error vandha catch() kulla varum.

//another example:
fetch('https://api-thirukkural.vercel.app/api?num=25')
.then(res => {
    if(res.ok)
        console.log('success')
    else
        console.log('Failed')
    return res.json()
})
.then(msg => console.log(msg.line1,msg.line2,msg.tam_exp) )
.catch(err=>console.log(err))

//json placeholder API - for practicing the API
//  https://jsonplaceholder.typicode.com/ --summa fake ah create aagum, just practice pandrathuku intha api create pannirukanga

//get - inga just get pannirukom avlo than
fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => console.log(json))
//post - namba ethavuthu api ku post pandrathu naalum pannikalam
//ithuku aprm get,delete lam use panlam
fetch('https://jsonplaceholder.typicode.com/todos',{ 
    //post pandrathuku /1 lam eduthutu {}intha brackets kulla method, headers lam kuduthutu than
    //  body kulla post panna vendiya content ah kudukanum
    method:'POST',
    headers:{'content-type':'application/json'},
    body:JSON.stringify({
        userId:22,
        id:456,
        title:'test',
        completed:false
    })
})
