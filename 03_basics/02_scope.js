//there is defferance between let ,const, var 

//any function give then call {} = scope 
//we see that any text in under function not give globle type output but VAR is show output 
let a =500
if (true) {
    
let a=33
const b=44
//var c =55
// when show inner function show then put clonsle in inner 
console.log("A value is " ,a);


}
console.log(a); 
console.log(b);
console.log(c);


// jb kisi function ke under function ko put krna ho toh 

// onli child is eccesed the parent data and value not parent accesed child data 

function one() {
     const userName="Abhishek"
    function two() {
       const webSite="youtube"
        console.log(userName);
        
    }
    //console.log(webSite);
    two()
    
    
}
one()


// same like if else condistion ke andar if else condistion put kr sakte hai 

if (true) {
    const userName ="ramu"
    if (userName==="ramu") {
        const webSite= "terminal"
        console.log(userName+webSite);
        
    }
    //console.log(webSite);
    
}