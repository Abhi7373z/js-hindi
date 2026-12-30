// OBJECTS //
const mySym = Symbol("key")

const jsUser = {
    name: "Abhishek",
    myFullname : "Abhishek kumar",
    [mySym] : "key1", // normal show undefind  but when we used [mySum] then react like a Symbol / string 
    age: 23,
    location: "Bihar",
    email: "Abhishek@gmail.com",
    isLoggedIn: false
   // lastLoginDays =["monday","tuesday"]
};

// console.log(jsUser);

// console.log(jsUser.name);
// console.log(jsUser.age);
// console.log(jsUser.location);
// console.log(jsUser.email);
// console.log(jsUser.isLoggedIn);


// console.log(typeof jsUser[mySym]);


// freezze tb used krte jb hame koi data ko freeze krna hota hai taki o deta update n ho 

// jsUser.email="Abhishek@ipec.com"
// Object.freeze(jsUser)
// jsUser.email ="Abhiske@abc.com"
// console.log(jsUser);

jsUser.greeting = function(){
    console.log("hello word ");
    
}
console.log(jsUser.greeting);


