// knowlage for loop and another knowlage 

for (let i = 0; i < 10; i++) {
      const element = i;
    if (i==5) {
       // console.log("5 is best number ");
        
    }
  //console.log(element);
  
    
}

for (let i = 0; i < 5; i++) {
    console.log(`outer loop ,${i} `);
    for (let j = 0; j < 5; j++) {
      // console.log(`inner loop ${j} inner loop value ${i}`);


      // when calcuate muntiplication  
       // console.log(i + "*" + j+ "=" + i*j);
        
    }
    
} 


// when given array and find the index 

const myArray = ["Abhishek","Abhinsh","Aman"]
console.log(myArray.length);  // check the array length 

for (let index = 0; index < myArray.length; index++) {
   const element = myArray[index];
   console.log(element);
   
}

// break and continue statmeant 

for (let index = 0; index < 15; index++) {
   if (index == 6) {
      console.log(`detected  5`);
      break;
   }
   console.log(`value is ${index}`);
   
   
}
for (let index = 0; index < 15; index++) {
   if (index == 6) {
      console.log(`detected  5`);
      continue;
   }
   console.log(`value is ${index}`);
   
   
}