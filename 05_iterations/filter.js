// filter map and reduce 


const coding =['java','css','rubby','html','js']// isko new variable ke rup mai dekhe toh 

const value = coding.forEach((item)=>{
    console.log(item);
    return item
    
})
console.log(value);// show undefind  becouse forEatch value never return 


// agar hm filter  ka used karte hai toh actually number ke liye toh fir 

 const arr =[1,2,3,5,6,7,8,9,10] // agar new variable ke rup mai dekhe toh 

const number =arr.filter((num)=> num>6)
console.log(number);

// same but jb hm cope key used karte hai toh retun used krna jaruri ho jaya hai
const mynumber =arr.filter((num)=>{
    return num>6
})
console.log(number);


 // also used forEach value without filter like 

 const newnumber =[]
 arr.forEach((num)=>{
    if(num>4){
        newnumber.push(num)
    }
 })
console.log(newnumber);


