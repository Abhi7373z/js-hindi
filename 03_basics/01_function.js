function sayMyName (){
    console.log("a");
    console.log("b");
    console.log("h");
    console.log("i");
}
    // sayMyName() /// normal function 

    function addTwoNumber (number1,number2){
console.log(number1+number2);

    }
    addTwoNumber(2,3) // output is 5 

    addTwoNumber(2,"3")// output is 23 becouse jb koi ek string hota hai toh compiler all ko string hi samajh leta hai 


//another method when used return and we know that in javascript after result no execute 


    function addTwoNumber(number1,number2){
        let result = number1+number2

     // also used in return ; number1+ number2

        return result
        
    }
    const result =addTwoNumber(3,4)
    console.log(result);
    
    

function loginUserMessage(userName){
    return `${userName} justlogin`

}
console.log(loginUserMessage("Abhishek"));


// also used if else condistion like 

// see after compile show undefined 

function loginUserMessage(userName){
    if(!userName){
        console.log("please enter your username ");
        return

    }
    return `${userName}justlogin`
}
    
    console.log(loginUserMessage());


// [...] = call rest opration 
    

// jb kisi object ko function mai push / put karna ho toh 

const user  ={
    userName  :"Abhinash",
    price:399
}
function handleObject(anyObject) {
    console.log(`userName is :${anyObject.userName} price is: ${anyObject.price}`);
    
}
handleObject(user)

// also weite in simple like all object in function 

handleObject({
    userName:"Abhi",
    price:999
})
    
// same any array put in function like 
const myArray =[1,2,3,4,5,6,7]
function foundSecondValue(myNewArray) {
    return myNewArray[2]
    
}
console.log(foundSecondValue(myArray));
