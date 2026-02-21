// for, while, do-while

for(let i=1;i<=5;i++){
  console.log('hello')
}

//print 1 to 5
let i
for(i=1;i<=5;i++){
  console.log(i)
}

console.log('outside loop ', i)

//print 10 to 1
for(i=10;i>=1;i--)
  console.log(i)

console.log('while loop')
i=0 //where should be start
while(i>=1){ //what should be end
  console.log(i)
  i--; //in center what should be done
}

console.log('outside loop ', i)

console.log('do while loop')
i=0
do{
  console.log(i)
  i--;
}while(i>=1)

//break in js
while(true){
//    let num=Number(prompt('enter a number'))    
   if (!isNaN(num))
    break;
}

console.log('continue demo')
//continue - skips the current iteration
for(i=1;i<=10;i++){
  if(i%3==0)
    continue
  console.log(i)
} 
//for...of
let arr = ['apple','orange','grapes','mango']
for(let fruit of arr) //create the varibale , here fruit is the variable, fruit access each one of the values inside that array
  console.log(fruit)

//for...in - to access the values inside the object 
let a ={
    name: 'hari',
    region: 'cbe'
} 
// for (let obj in a)
//     console.log('a')
// //to print the values inside that object
for (let obj in a)
    // console.log('a')
console.log(a[obj])