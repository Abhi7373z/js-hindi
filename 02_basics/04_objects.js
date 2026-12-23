// objects 

const tinderUser ={}
tinderUser.id ="abhi113"
tinderUser.email="Abhi@gmail.com"
tinderUser.name = "Abhishel"
tinderUser.isLoggedIn = false
console.log(tinderUser);


//jb hamre pass object andar object diya ho and accese krna pade 

const regularUser ={
    email: "Abhinash@gmail.com",
    fullName:{
        userFullName:{
            firstName:"Abhishek kumar",
            lastName:"singh"
        }
    }
}
//console.log(regularUser);

/// koi only one object hi dekhna ho tb

console.log(regularUser.userFullName);

 const obj1 = {1:"a",2:"b"}
 const obj2 = {3:"c",4:"d"}
const obj3 =(obj1 , obj2)


// jb dono object ko combine krna pade 

const obj3=Object.assign({},obj1,obj2)

console.log(obj3);

// another method is {... name , ... name }

const obj3 ={...obj1,...obj2}
console.log(obj3);

