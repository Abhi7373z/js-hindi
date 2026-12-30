// for of loop 

// ['','','']
// [{},{},{}]


// when we have an Array 

const arr =[1,2,3,4,5,6,7,8]
for (const value of arr) {
    console.log(value);
    
}





// MAP == provide a unique value in output 

const map= new Map()
map.set('ind',"india")
map.set('us', "united state of america ")


console.log(map);

// when we applyed for of in object then see 


const myObject = {
    game1 :"bgmi",
    game2 :"freefire",
    game3 :"cod"
}
for (const[ key,value] of myObject) {
    console.log(key,myObject);
    
}
 

// then see object is not iterable 



