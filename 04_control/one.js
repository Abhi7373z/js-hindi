// control flow =>

    // if condistion ..... 

if (2=="2") {
    console.log("execute");
    
}

// if else condistion 

const value =500
if(value == 200){
    console.log("not correct ");
    
}else {
    console.log("correct");
    
}

// when we have muntipal if and else condistion 

const blance =1000
if (blance<200) {
    console.log("less then 200");
}else if (blance<500) {
    console.log("less then 500");
    
}else if (blance<750) {
    console.log("less then 750");
    
}else{
    console.log("grather then 1200");
    
}


// End operation and OR operater 

const userLoggedIn =true
const debitCard = true
const loggedInFromGoogle =false 
const loggedInFromGamil =true

if (userLoggedIn && debitCard) {
    console.log("user login ");

}else {
    console.log(" do not login");
    
}
if (loggedInFromGamil || loggedInFromGoogle) {
    console.log("accese");
    
}else {
    console.log("not accese");
    
} 

// all are remamber 