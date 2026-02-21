//map 
// map() is a built-in array function.
//map() is an array method that creates a new array by applying a function to each 
// element of the original array.
// 👉 It does NOT change the original array.
// 👉 It returns a new array.
// 🧠 Thanglish Explanation

// “map” na ஒவ்வொரு item-um எடுத்துக்கிட்டு

// அதுக்கு oru function apply pannum

// அப்புறம் புது array create pannum

// Original array unchanged இருக்கும்.

//syntax:   
let newArray = oldArray.map(function(item) {
    return someValue;
});

//example:
let numbers = [1, 2, 3, 4];

let doubled = numbers.map(function(n) {
    return n * 2;
});

console.log(doubled);

//extracting specific values from the array
let people = [
    { name: "Hari", age: 22 },
    { name: "Arun", age: 25 },
    { name: "Kavi", age: 20 }
];

let ages = people.map(person => person.age);

console.log(ages);

//another example: convert the usd to inr
let priceUSD = [20,35,13]
priceINR = priceUSD.map(convert)

function convert(val){
    return val*83
}

console.log(priceINR)

const input = [ //array of objects
            {name:'John',age:15},
            {name:'Radha',age:45},
            {name:'Kaushik',age:12},
            {name:'Anu',age:21},
            {name:'Divya',age:26}
              ]

const ages = input.map( x => x.age) //x denotes the values inside the array
console.log(ages)

//filter
//filter() is an array method that creates a new array containing only the elements that pass a condition.
//syntax:
let newArray = oldArray.filter(function(item) {
    return condition;
});

//example:
let numbers = [5, -3, 8, -1, 10];

let positive = numbers.filter(function(n) {
    return n > 0;
});

console.log(positive);

// 👍 Quick Example to Remember

// map → transforms

// filter → selects

//reduce()
// reduce() is an array method that reduces the entire array into a single value.
//syntax:
array.reduce(function(accumulator, currentValue) {
    return updatedValue;
}, initialValue);
//accumulator(initial value): 
// 👉 “Collect pannitu pogum value.”
// 👉 ஒவ்வொரு step-லயும் update ஆகும் value.
// 👉 Final-ஆ return ஆகுற value.
//current value: array la irunthu index by index ah edukura value.

//example:
let nums = [5, 10, 15];

let total = nums.reduce(function(accumulator, currentValue) {
    return accumulator + currentValue;
}, 0);
//final answer is 30

//example: 
//question is ovuru letter um ethana time iruku nu kandu puduchi kaatanum
//result = {a:1,b:1,c:2,d:2...}
arr2d = [
    ["a", "b", "c"],
    ["c", "d", "f"],
    ["d", "f", "g"],
  ];

console.log(arr2d.flat()) //ithu use pannumbothu ovuru element um line ah kaatum array la (single array la kaatum)
let count = arr2d.flat().reduce(
    (accumulator,currVal) => {
        if(accumulator[currVal])
            accumulator[currVal]++
        else
            accumulator[currVal] = 1
        return accumulator
    }
    ,{});

console.log(count)