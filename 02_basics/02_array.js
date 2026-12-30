const marvel_Hero=["thor","ironman","loki"]
const dc_hero =["flase","superman"]
console.log(marvel_Hero);
marvel_Hero.push((dc_hero))


// concat ka used jb koi new elemant array ko ek new array mai convert / dono array ko jod kr ek new array banata hai

const newHero = marvel_Hero.concat(dc_hero)
console.log(newHero);

 
// used sperate method like [...name , ...name ] same another method

const all_new_hero =[...marvel_Hero,...dc_hero]
console.log(all_new_hero);



const real_another_array=[1,2,3,[4,5,],6,7,[8,9]]
console.log(real_another_array);

console.log(Array.isArray("Abhishek kumar"));
console.log(Array.from("Abhishek kumar"));
console.log(Array.from({name:"Abhisek kumar"}));



