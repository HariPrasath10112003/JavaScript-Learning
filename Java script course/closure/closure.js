function outer() {
    let count = 0;

    function inner() {
        count++;
        console.log(count);
    }

    return inner;
}

let result = outer();  
result();   // 1
result();   // 2
result();   // 3

// ithula inner function ku ulla count iruku, first time execute pannumbothu 1 nu output varum.
// ipa marupadiyum outer() call pannumbothu yerkaname count value 1 nu irukula atha neyabagam vechikitu
// marupadiyum 2 nu print aagum. so closure na enna na Inner function-ku outer function variables-um scope-um 
// access irukum, even after outer function executes.


//returning functions - higher order function
//lexical scoping - inner scope can access parent scope variables -->

//A closure is the combination of a 
//function bundled together (enclosed) 
//with references to its surrounding state 
//(the lexical environment). 
//In other words, a closure gives you 
//access to an outer function's scope from
//an inner function.
function outer(name){
    let outerVariable = 'Bread'
    function inner(){
        let innerVariable = 'Butter'
        console.log('inner variable',innerVariable)
        console.log('outer variable',outerVariable)
        console.log('a is',a)
        console.log('hello',name)
    }
    return inner
}   

let call1 = outer('Vidya')
call1()

let call2 = outer('John')
call2()
call1()

//another example
function makeAdder(x){
    return function(y){
        return x+y
    }
}

let add5 = makeAdder(5)
console.log(add5(10))

let add100 = makeAdder(100)
console.log(add100(20))
console.log(add100(45))
console.log(add5(22))