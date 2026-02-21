 let item = {
  name:'phone',
  price:25000,
  quantity:1,
  categories:['electronics','phones'], //array inside object
  dimensions:{ //objects inside object 
    length:7,
    breadth:3.5,
    height:.5
  }
}
console.log(item)
console.log(item.name)
console.log(item.categories[0]) //get the index
console.log(item.dimensions.length) //get the length

//accessing object
//dot notation
console.log(item.price)
item.price = 26000 //change the value
console.log(item.price) 

//adding new property
item.returnable = true
console.log(item)

//square bracket notation
console.log(item['price']) //it is not preferable, dot notation is preferable.
item['returnable'] = false //change the value 

//introduce the variable to the property inside the object.
let key = 'price'
item[key] = 27500 //change the value of the price
item.key = 28000 //doesn't work
console.log(item)

//introduce the methods to the object 
 let item = {
  name: "phone", 
  quantity:1,
  price:25000,
  buy: function(){ //everything inside the object is said to be methods
    console.log('item added to cart')
  },
  addToList(){ //add anohter function,it is preferable
    console.log('item added to list')
  }
}

  //to call it 
  item.buy() //it is inside the object so it is not called as function, it is said to be method
  item.addToList()