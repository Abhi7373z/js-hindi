// for each 

//const coding =['java','css','rubby','html','js']
coding.forEach(function(item){
   // console.log(item);
    
})

// also show in arrow function 

coding.forEach((item)=>{
    console.log(item);
    
})

// also know printMe function 

function printMe(item){
    console.log(item);
    
}
coding.forEach(printMe)

// also we have a more peramatter 

coding.forEach((item,index,arr)=>{
    console.log(item,index,arr);
    
})

// also write in this way

const myCoding =[{
    languageName :"javaScript",
    languageFile:"js"
},{
    languageName:"java language",
    languageFile:"java"
},{
    languageName:"html language",
    languageFile:"html"
},{
    languageName:"python",
    languageFile:"py"
}]

myCoding.forEach((item)=>{
    console.log(item.languageFile);
    
})


