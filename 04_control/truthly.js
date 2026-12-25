const userMail ="Abhinash@gmail.com"
if (userMail) {
    console.log("yes got a mail");
    
}else {
    console.log("not get a mail ");
    
}// let not assine a any value but also show the result correct 
// becouse this is function inbild 


//that call truthy and falsy function 

/* falsy value 

false ,0,-0,BigInt ,0n,"",null, undefind ,NaN == all are falsy value 
*/


/*
truthy value 
in string value add call the truthly value like 

'false','0'," ",[],{}. and function (){} also truthly value 
 */

// chek empty function is truthly 


    
const userGmail =[]
if (userGmail.length === 0) {
    console.log("Array is empty");
    
}
 // jb koi object ko {} 

 const emptyObject ={}
 if (Object.keys(emptyObject).length==0) {
    console.log("object s empty");
    
 }


 // Nullish coalescing operator (??) : null , undefind 

 let val1;
 val1=5??10 // output is =5. scince when we have null valse then check and protect the value 

//val1=null ??10. output is 10
// val1 = null ?? 10 ?? 15; after null and undefind value assing first value like 10


 console.log(val1); 

 // terniry operator 

 // condistion ? true: false
 