const myNum =[1,2,3,4,5,6,7,8]


const myTotal=myNum.reduce(function (acc,currval) {
    console.log(`${acc} and ${currval}`);
   return acc+currval},0)


console.log(myTotal);
 // write in arrow function 



// const myTotal=myNum.reduce( (acc,currval) => acc+currval,0)


 console.log(myTotal);


// shopping card 

const shopping =[
    {
        courseName : "html",
        price:999
    },
    {
        courseName : "javaScript",
        price:1999
    },
    {
        courseName : "py",
        price:2999
    },
]

const newtotal=shopping.reduce((acc,item)=>acc+item.price,0)
console.log(newtotal)

