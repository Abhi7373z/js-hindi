const user={
    userName : "Abhinash",
    price :999,
    welcomeToPage :function() {
        console.log(`${this.userName} ,welocme `);
        console.log(this); // jb iske andar this put karet hai toh context deta like name inner and globle both include price 

        
        
    }
}
user.welcomeToPage()

// let see after this function used in globle function 
user.userName="Abhishek"
user.welcomeToPage() // aese toh koi data bhi change ho sakti agar koi loging krta hai toh uske new same se show hoga
// user.this() // show this function only in inner function 


 // agar bahar / outer layer / globle function mai thsi ko console karete hai in node 
 //toh {}= empity dekhne ko milta hia agr same function ko windo mai karte hai toh bahut sari value dekhne ko milti hai 


 console.log(this);
 

 // agar hm kisi function ko console karte hai toh bahut sari value aati hai all are include 


 function modak(){
  //  console.log(this);
    
 }
 modak() // only function ke andar hi kam krte ahi agr hm object ke karte hai toh undefind value show karta hai 

//++++++++++++++++++++++++++++++ Arrow ++++++++++++++++++++++++++++++ function 

 // Arrow function ke liye function ko remove kr ke => put kr dete hai 

 /*
 normal function defind karne ke liye ye kete hai 
 function (){
 }

 but in arrow ki ke andar ()=>{
    }. aese karte hai and also variable mai bhi store kr sakte hai
 */

    const addTwo =(num1,num2)=>{
        return num1+num2
    }

    //const addTwo =(num1,num2)=>(num1+num2). also write this functio to sort 

    console.log(addTwo(34,34));
    // object ko return krne ke liye () krna hi padega otherwise value undefind show hogi 
const newNumber=(num1,num2)=>({userName:"ranu"})
console.log(newNumber(23,23));

// value lane ke liye () ka used karte hai 
