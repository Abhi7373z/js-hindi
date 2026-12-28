// map() only retun true and flase and other like filter show filteration all given data 

const myArr =[1,2,3,4,5,6,7,8]

const newNum=myArr.map((val)=> val>5)
console.log(newNum);


// chaining method in js , in this method used munltiple opration allow 

const totalnum=myArr.map((num)=>num+10).map((num)=>num*20).filter((num)=>num>300)
console.log(totalnum);
// also write in this way 

//const totalnum=myArr.map((num)=>num+10)
// .map((num)=>num*20)
// .filter((num)=>num>300)
console.log(totalnum);
