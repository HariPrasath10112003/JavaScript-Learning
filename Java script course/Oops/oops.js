// 🔹 OOPS na enna?

// OOPS (Object Oriented Programming System) na,
// program-ah objects use panni design pannradhu.

// 👉 Object na:

// Properties (data)

// Methods (functions)

// 🔹 JavaScript-la OOPS eppadi work aagum?

// JavaScript object-based language.
// Later ES6-la class concept introduce panninaanga.
// --------------------------------------------------------------
//Thinks interms of classes and objects
//For example: Account class:
//Data- account no and name
//Methods- Transfer and check balance
//Other than primitive data types, all are objects
let user1 = {
    name:'Ramya',
    age:22,
    login(){
        console.log('You are logged in')
    },
    logout(){
        console.log('You are logged out')
    }
}

let user2 = {
    name:'Vasanth',
    age:24,
    login(){
        console.log('Hi',this.name)// this naa, intha object la iruka name nu solrathu
        console.log('You are logged in')
    },
    logout(){
        console.log('You are logged out')
    }
}

let user3 = {
    name:'John',
    age:21,
    login(){
        console.log('Hi',this.name)
        console.log('You are logged in')
    },
    logout(){
        console.log('You are logged out')
    }
}

user2.login()
user3.login()

//class
//Class is a template of properties 
//   and methods
//pothuvana template
class User{ // base class, parent class, super class,the class name first letter should be capital 
    static numberofUsers = 0; //ithu oru thani object and users add aaga aaga increase aagitae than irukum
   //pothuva enna visiyam lam iruko atha static vechi than declare pana mudiyum 
        constructor(name,age)
    {
        //instance variables
        //constructor eppa call aagum naah ovuru new object create aagumbothum call aagum
        this.name = name;
        this.age = age;   //constructor vechi than antha object la enna values lam iruku nu decide pannuvanga
        User.numberofUsers ++; //for accessing the static variable,the reason for ++ is users add aaga aaga increase aagitae than irukum
    }

    login(){ //these and all nonstatic objects and it can acces by their objects
        console.log('Hi',this.name)
        console.log('You are logged in')
    }//don't need comma like the objects
    logout(){
        console.log('Hi', this.name)
        console.log('You are logged out')
    }
    static displayTotalUsers(){ //static methods , we can call it by only with their class name 
        console.log('Total number of Users is '+ User.numberOfUsers++)
    }
}

let userOne = new User('Vidya',21) //mela iruka parameters ithu denote pannirum 
let userTwo = new User('Ramesh',33)
let userThree = new User('Mano',32)
userOne.login()
userTwo.logout()
userThree.login()
console.log('No.of users',User.numberofUsers)//for showing the output of the static variables
User.displayTotalUsers()//static methods

//ipa summa verum string ah nambalala dot notation vechi athoda length kandu pudika mudiyum
//because primtive data types panna mudiyathu nu illa (wrapper class definition)
//Wrapper class:
// A wrapper class converts primitive data types into objects.

//it can refer to a class that adds functionality to an existing class or primitive type, or a function that
//  calls other functions for convenience. JavaScript's built-in primitive types (like strings, numbers) also
//  have "wrapper objects" that are automatically created to give them object-like methods. 

//normal
let x='hari'
console.log(x.length) //here string is the primitive data type
//now change and give like 
//ipa oru object ah create panni string ah kaata porom
let newstirng = new String('hari')


//inheritance - acquiring properties of
//            - a base class

//derived class, child class, sub class
class Paiduser extends User{ //extends meaning : user class la all objects ithukullaiyum iruka mari
    //pothuva irukurathu um irukum aprm namba extra antha paid users kunu kudukanum intha class kulla kuduthukalam
  
    }


class Paiduser extends User{ 
      constructor(name,age){
        super(name,age); //super class constructor: name and age ah ne initialize panniru nu solrathuku
        this.storage = 100;//ithu mari ae extra add pandrathu naa pannikalam
    }   
message(){
        console.log('You have 100GB free storage')
    }  
     //overriding --base class la irukuratha maathurathu naalum maathikalam
    login(){
        console.log('Thank you for your support')
        return this //for chaining : paidUser1.login().message()
    }
}

let paiduser1 = new Paiduser('dhana', 22)
Paiduser.login() //we can access, because we inherited the user class inside this class 


//method chaining

paidUser1.login().message()

//Prototype: ithuvum oru object than, ithu naala than inheritance ae panna mudiyuthu
//ithu varaikum pathathu ellam ES6 basis la use pannunathu
//ES5 la lam class use pannama than object oriented programming ah use pannunanga

//ES5 starting

function User(name,age){ //constructor la kudukura mari than kudukanum
    this.name = name;
    this.age = age;
} //ipa itha run panni patha prototype kulla irukathu

User.prototype.login = function(){ //prototype la iruka mari kudukanum naa ipadi than kudukanum, apa than derived la use panna mudiyum
    console.log('hi',this.name)
    console.log("You are logged in")
}

let user1 = new User('Abdul',34)
user1.login()


//get and set in java script 
// In JavaScript classes:

// get → used to read a property like a normal variable

// set → used to change/update a property like a normal variable

// They look like functions, but you don’t call them like functions.
// JavaScript treats them like normal properties.

class Person {
    constructor(name) {
        this._name = name;  // underscore means "private-like" variable
    }

    // getter
    get name() {
        return this._name;
    }

    // setter
    set name(newName) {
        this._name = newName;
    }
}

let p = new Person("Hari");

console.log(p.name);   // calls the getter → Hari

p.name = "Arun";       // calls the setter
console.log(p.name);   // → Arun

// | Keyword | Purpose     | Use                       |
// | ------- | ----------- | ------------------------- |
// | `get`   | Read value  | `object.property`         |
// | `set`   | Write value | `object.property = value` |


//modules
// JavaScript modules allow us to split code into multiple files using import and export, with only one default export per file.
 //aprm entha edathula itha use pannaum nu athaiyum sollanum 
 import C,{fillGas as fill,repair} from './car.js' //car ku bathila c nu kudukurom because athula default nu edha kudukuramo atha than athu poi paakum
let car1 = new C()
car1.drive()


// 1️⃣ Object

// English: An object is a collection of related data (properties) and functions (methods).
// Thanglish: Object na related data-um functions-um (methods) serntha oru unit.

// 2️⃣ Class

// English: A class is a blueprint or template used to create objects.
// Thanglish: Class na object create panna use pannra blueprint / design.

// 3️⃣ Function

// English: A function is a reusable block of code that performs a specific task.
// Thanglish: Function na oru specific work panna reusable code block.

// 4️⃣ Method

// English: A method is a function that belongs to an object or class.
// Thanglish: Method na object illa class-kulla irukkura function.

// 5️⃣ Static Method

// English: A static method belongs to the class and can be called without creating an object.
// Thanglish: Static method na object create pannama direct-aa class name use panni call pannradhu.

// 6️⃣ Non-Static Method

// English: A non-static method requires an object to be created before calling it.
// Thanglish: Non-static method na object create pannina apram thaan call panna mudiyum.

// 7️⃣ Constructor

// English: A constructor is a special method that runs automatically when an object is created.
// Thanglish: Constructor na object create aagumbodhu automatic-aa run aagura special method.

// 8️⃣ Wrapper Class

// English: A wrapper class converts primitive data types into objects.
// Thanglish: Wrapper class na primitive data type-ai object-aa convert pannradhu.