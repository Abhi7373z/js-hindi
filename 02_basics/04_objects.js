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

// console.log(regularUser.userFullName);

//  const obj1 = {1:"a",2:"b"}
//  const obj2 = {3:"c",4:"d"}
// const obj3 =(obj1 , obj2)


// // jb dono object ko combine krna pade 

// const obj3=Object.assign({},obj1,obj2)

// console.log(obj3);

// // another method is {... name , ... name }

// const obj3 ={...obj1,...obj2}
// console.log(obj3);



/// when we have muntipul data show then 
 
// usko hm ek aaray ke andar consider krte hai 


const user = [
    {
        id :134,
        email: 'Abhishek@ipec.com'

    },
    {
        id :234,
        email :"Abhinashkumar@gmail.com"
    }

]
user[1].email
console.log(tinderUser);

console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));

// than calcute all the value and user and all object in array store ;


