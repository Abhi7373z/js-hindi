// when we seen jb hm for of loop ka used object ke liye kr rahe the toh iterate ho raha tha 

// then object ke liye hm for In loop ka used karte hai. 
const myObject={
    game1: "bgmi",
    game2:"pubg",
    game3:"freefire"
}
// for (const key in myObject) {
//   // console.log(key);
   
// }

// // 
// //for (const key in myObject) {
//   // console.log(myObject[key]);
   
// }

// // 
for (const key in myObject) {
    console.log(`${key} short is ${myObject[key]}`);   
}


 const programing = ['java','html,','css','c']
 for (const key in programing) {
    console.log(programing[key]);
    
    // when print the result then see out put is show key  but in forof case print result 
    // there is major diffrence between forof and forin
 }
// 

const map= new Map()
map.set('ind',"india")
map.set('us', "united state of america ")


//console.log(map);

for (const key in map) {
    console.log(key); // nothing show in result becouse not map in not iterible 
    
    
}

