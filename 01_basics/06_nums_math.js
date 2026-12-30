const score=400;
console.log(score);
const blance=new Number(400)
console.log(blance);
console.log(blance.toString().length);


// when denote after number value 
console.log(blance.toFixed(2)); //output is 400.00


// jb aapko ek limite mai number ko dene ke liye bola jayue 


const otherNumber=123.89576;
console.log(otherNumber.toPrecision(3));

// jb number ko count kiya jata hai tb 

const hundreds = 1000000;
console.log(hundreds.toLocaleString());

console.log(hundreds.toLocaleString("en-IN"));


//++++++++++++++++++++++++ MATH +++++++++++++++++++++++++++++++++

console.log(Math); /// math is == object [Math] {}

console.log(Math.abs(-5)); // change -ve to +ve

console.log(Math.round(4.2)); //round val put in output like 4

console.log(Math.ceil(4.2)); // ceil means round maximum value put like 5

console.log(Math.floor(4.9)); // floor means round min val put like 4

// jb hm random value chaiye hota hai to o only 0,1 ke bhich mai hi ata hai 

console.log(Math.random());
console.log(Math.random()*10);

// hm  chahe ki random value 0.0088 nhi aaye only 0.1 ke aage aaye toh fir 

console.log((Math.random()*10)+1);

// jb hame koi 2 number like min val and max value diya ho toh fir 

const min =10;
const max = 20;

console.log(Math.floor(Math.random() * (max-min +1 ))+min);








