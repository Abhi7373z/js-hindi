// imediately invoked function experssion (IIFE) 

// jb globle scope mai poluction baad jata hai toh remove karne ke liye hm IIFE ka used krte hai 

//like ()()
(
function modak(){
    console.log(`DC CONNECTED`);
    
}());
// ERRIR SHOW BECOUSE IN IIFE FUNCTION USED THEN MOST IMPORTANT TO END THE LINE SHOE USED ;
(
function modak(name){
    console.log(`DC CONNECTED ${name}`);
    
})("vikesh");

((name)=>{
    console.log(`DC CONNECTED ${name}`);
    
})("Abhishek")


