/*
'Chennai': population = 4646732
           literacyRate = 90.20
           language = 'Tamil'
'Bengaluru':population = 8443675
            literacyRate = 88.71
            language = 'Kannada'
'Mumbai':population = 12442373
        literacyRate = 89.73
        language = 'Marathi'
'Delhi': population = 16787941
         literacyRate = 86.20
         language = 'Hindi'
The Indian city of Bengaluru has a population of 8443675. Language spoken is Kannada and literacy rate is 88.71%.
*/

const button = document.querySelector('button')
let resultdiv = document.createElement('div')// create the div inside js
resultdiv.id = 'result' //create the id for that div
document.getElementById('wrapper').appendChild(resultdiv) //newly created div is added to the main wrapper div as a child.
//or create the div inside the wrapper in html page , it is simple 

//event listener--Event listeners in JavaScript allow web pages to respond to user actions like clicks, key presses, and mouse movements. 
// They use the addEventListener method to attach a function that runs when an event occurs, making the webpage dynamic and interactive.
button.addEventListener('click',displayStats)
function displayStats(){
    
    const input = document.getElementById("input")
    const city = input.options[input.selectedIndex].value
    let population = 0, literacyRate = 0, language =''
    switch(city){
        case 'Bengaluru':
            population = 8443675
            literacyRate = 88.71
            language = 'Kannada'
            break
        case 'Chennai':
            population = 4646732
            literacyRate = 90.20
            language = 'Tamil'
            break
        case 'Mumbai':
            population = 12442373
            literacyRate = 89.73
            language = 'Marathi'
            break
        case 'Delhi':
            population = 16787941
            literacyRate = 86.20
            language = 'Hindi'
            break

    }
    let text = `The Indian city of ${city} has a population of ${population}. Language spoken is ${language} and literacy rate is ${literacyRate}%.`
    console.log(text)
    
    document.getElementById('result').innerHTML = text

}